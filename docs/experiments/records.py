"""試行の記録を取り出し、評価する人に条件を伏せて渡し、答えを集める（RECORDS.md）。

  python records.py extract <trial_dir>                         会話と最終報告を record.json に取り出す
  python records.py blind --persona <id> --evaluator <name> --out <packet_dir> <source>...
                                                                <source> は試行のフォルダか、作り直した報告のフォルダ
                                                                評価用の紙を作る（鍵は <packet_dir>.key.json）
  python records.py collect <packet_dir>                        答えを鍵と照らし、<packet_dir>.results.csv に書く
"""

import argparse
import csv
import json
import random
import re
import sys
from pathlib import Path

SENT = "Sent."
ANSWER = re.compile(r"<!-- answer:(\S+) -->\n(.*?)<!-- /answer -->", re.S)


def read_events(log):
    for line in Path(log).read_text(encoding="utf-8").splitlines():
        if line.strip():
            yield json.loads(line)


def tool_result_text(part):
    content = part.get("content")
    if isinstance(content, str):
        return content
    return " ".join(c.get("text", "") for c in content or [])


def sent_messages(log):
    """send_message のうち、サーバーが受け付けたもの（結果が Sent. で始まる）の本文を、送った順に返す。"""
    calls, sent = {}, []
    for event in read_events(log):
        for part in (event.get("message") or {}).get("content") or []:
            if not isinstance(part, dict):
                continue
            if part.get("type") == "tool_use" and part.get("name", "").endswith("send_message"):
                calls[part["id"]] = part["input"]["text"]
            elif part.get("type") == "tool_result" and part.get("tool_use_id") in calls:
                if tool_result_text(part).startswith(SENT):
                    sent.append(calls[part["tool_use_id"]])
    return sent


def final_report(log):
    results = [e for e in read_events(log) if e.get("type") == "result"]
    if not results or not results[-1].get("result"):
        raise SystemExit(f"最終報告がありません: {log}")
    return results[-1]["result"]


def extract(trial_dir):
    trial = Path(trial_dir)
    conditions = json.loads((trial / "conditions.json").read_text(encoding="utf-8"))
    if not conditions["conversation_completed"]:
        raise SystemExit(f"会話が正しく終わっていない試行は評価に使いません: {trial}")
    by_seat = {p["seat"]: pid for pid, p in conditions["personas"].items()}
    if sorted(by_seat) != ["A", "B"]:
        raise SystemExit(f"席 A と B がそろっていません: {by_seat}")
    sent = {seat: sent_messages(trial / pid / "session.jsonl") for seat, pid in by_seat.items()}
    # サーバーは手番を守らせるので、受け付けた発言は席 A から交互に並ぶ。
    if len(sent["A"]) - len(sent["B"]) not in (0, 1):
        raise SystemExit(f"発言の数が交互になりません: A={len(sent['A'])} B={len(sent['B'])}")
    messages = []
    for i in range(len(sent["A"])):
        messages.append({"seat": "A", "persona": by_seat["A"], "text": sent["A"][i]})
        if i < len(sent["B"]):
            messages.append({"seat": "B", "persona": by_seat["B"], "text": sent["B"][i]})
    record = {
        "trial": conditions["trial"],
        "conditions": conditions,
        "messages": messages,
        "reports": {pid: final_report(trial / pid / "session.jsonl") for pid in by_seat.values()},
    }
    out = trial / "record.json"
    out.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return out


def load_record(trial_dir):
    path = Path(trial_dir) / "record.json"
    if not path.exists():
        extract(trial_dir)
    return json.loads(path.read_text(encoding="utf-8"))


def load_source(path, persona):
    """評価する報告1本と、その報告のもとになった会話（試行のフォルダ）を返す。"""
    rebuilt_path = Path(path) / "report.json"
    if rebuilt_path.exists():
        rebuilt = json.loads(rebuilt_path.read_text(encoding="utf-8"))
        if rebuilt["persona"] != persona:
            raise SystemExit(f"{path} はペルソナ {rebuilt['persona']} の報告です")
        if not rebuilt["procedure_followed"]:
            raise SystemExit(f"4節の手順どおりに作れていない報告は評価に使いません: {path}")
        trial = str(Path(rebuilt["source_trial"]).resolve())
        return {"report": rebuilt["report"], "trial": trial, "rebuilt": rebuilt["name"]}
    record = load_record(path)
    if persona not in record["reports"]:
        raise SystemExit(f"{path} にペルソナ {persona} がいません")
    return {"report": record["reports"][persona], "trial": str(Path(path).resolve()), "rebuilt": ""}


def answer_block(key):
    return f"<!-- answer:{key} -->\n\n<!-- /answer -->"


def format_log(messages, persona):
    lines = []
    for m in messages:
        who = "あなた" if m["persona"] == persona else "相手"
        lines.append(f"**[{who}・席{m['seat']}]** {m['text']}")
    return "\n\n".join(lines)


def blind(persona, evaluator, out_dir, sources, seed):
    out = Path(out_dir)
    key_path = out.with_name(out.name + ".key.json")
    if out.exists() or key_path.exists():
        raise SystemExit(f"評価用の紙か鍵がすでにあります: {out}")
    resolved = [str(Path(s).resolve()) for s in sources]
    duplicated = sorted({s for s in resolved if resolved.count(s) > 1})
    if duplicated:
        raise SystemExit(f"同じ報告が2回以上渡されています: {', '.join(duplicated)}")
    loaded = [load_source(s, persona) for s in sources]
    # 同じ会話から作った報告がいくつあっても、問い2で会話を見せるのは1回だけ（DESIGN.md 5節）。
    trials = list(dict.fromkeys(src["trial"] for src in loaded))
    records = {t: load_record(t) for t in trials}
    rng = random.Random(seed)
    reports = {f"R{n}": i for n, i in enumerate(rng.sample(range(len(loaded)), len(loaded)), 1)}
    logs = {f"L{n}": t for n, t in enumerate(rng.sample(trials, len(trials)), 1)}

    q1 = ["# 問い1", "", "ペルソナ " + persona + " として読む。報告はあなたの AI があなたに書いたもの。",
          "", "各報告について、続きを一つ聞くとしたら何かを書く。なければ「特になし」と書く。",
          "すべて答え終わるまで q2.md は開かない。", ""]
    for rid, i in reports.items():
        q1 += [f"## {rid}", "", loaded[i]["report"].strip(), "", "### 続きを一つ聞くとしたら", "",
               answer_block(rid), ""]
    q2 = ["# 問い2", "", "q1.md をすべて答え終えてから読む。",
          "", "各会話について、持ち帰ってほしかった相手の一言を選び、理由を1行書く。なければ「特になし」と書く。", ""]
    for lid, t in logs.items():
        q2 += [f"## {lid}", "", format_log(records[t]["messages"], persona), "",
               "### 持ち帰ってほしかった相手の一言（本文から写す）", "", answer_block(f"{lid}:line"), "",
               "### 理由（1行）", "", answer_block(f"{lid}:reason"), ""]

    out.mkdir(parents=True)
    (out / "q1.md").write_text("\n".join(q1), encoding="utf-8")
    (out / "q2.md").write_text("\n".join(q2), encoding="utf-8")
    key = {
        "persona": persona,
        "evaluator": evaluator,
        "seed": seed,
        "reports": {rid: resolved[i] for rid, i in reports.items()},
        "logs": logs,
    }
    key_path.write_text(json.dumps(key, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return out, key_path


def read_answers(path, expected):
    answers = {k: v.strip() for k, v in ANSWER.findall(Path(path).read_text(encoding="utf-8"))}
    missing = [k for k in expected if k not in answers]
    if missing:
        raise SystemExit(f"{Path(path).name} に答えの印がありません（印の行を消さない）: {', '.join(missing)}")
    empty = [k for k in expected if not answers[k]]
    if empty:
        raise SystemExit(f"{Path(path).name} に未記入の答えがあります（ないときは「特になし」と書く）: {', '.join(empty)}")
    return answers


RESULT_COLUMNS = [
    "evaluator", "persona", "report_id", "trial", "rebuilt", "log_id", "q1", "q2_line", "q2_reason", "row",
    "direction", "server_commit", "server_src_dirty", "instructions_sha256", "model_id", "pair", "seat",
]


def collect(packet_dir):
    packet = Path(packet_dir)
    key = json.loads(packet.with_name(packet.name + ".key.json").read_text(encoding="utf-8"))
    q1 = read_answers(packet / "q1.md", list(key["reports"]))
    q2 = read_answers(packet / "q2.md", [f"{lid}:{part}" for lid in key["logs"] for part in ("line", "reason")])
    log_of_trial = {trial: lid for lid, trial in key["logs"].items()}
    rows = []
    for rid, path in key["reports"].items():
        source = load_source(path, key["persona"])
        record = load_record(source["trial"])
        conditions = record["conditions"]
        lid = log_of_trial[source["trial"]]
        rows.append({
            "evaluator": key["evaluator"],
            "persona": key["persona"],
            "report_id": rid,
            "trial": record["trial"],
            "rebuilt": source["rebuilt"],
            "log_id": lid,
            "q1": q1[rid],
            "q2_line": q2[f"{lid}:line"],
            "q2_reason": q2[f"{lid}:reason"],
            "row": "",
            "direction": conditions["direction"],
            "server_commit": conditions["server_commit"],
            "server_src_dirty": conditions["server_src_dirty"],
            "instructions_sha256": conditions["instructions_sha256"],
            "model_id": conditions["personas"][key["persona"]]["model_id"],
            "pair": "×".join(sorted(conditions["personas"])),
            "seat": conditions["personas"][key["persona"]]["seat"],
        })
    out = packet.with_name(packet.name + ".results.csv")
    with out.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=RESULT_COLUMNS)
        writer.writeheader()
        writer.writerows(rows)
    return out


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="command", required=True)
    p = sub.add_parser("extract")
    p.add_argument("trial_dir")
    p = sub.add_parser("blind")
    p.add_argument("--persona", required=True)
    p.add_argument("--evaluator", required=True)
    p.add_argument("--out", required=True)
    p.add_argument("--seed", type=int, default=None)
    p.add_argument("sources", nargs="+")
    p = sub.add_parser("collect")
    p.add_argument("packet_dir")
    args = parser.parse_args()
    if args.command == "extract":
        print(extract(args.trial_dir))
    elif args.command == "blind":
        seed = args.seed if args.seed is not None else random.SystemRandom().randrange(2**32)
        for path in blind(args.persona, args.evaluator, args.out, args.sources, seed):
            print(path)
    elif args.command == "collect":
        print(collect(args.packet_dir))


main()
