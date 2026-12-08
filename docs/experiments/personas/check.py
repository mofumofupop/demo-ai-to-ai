import re
import sys
from pathlib import Path

ROOT = Path(__file__).parent
QUOTA = {"user": 10, "project": 15, "feedback": 15, "reference": 5, "life": 5, "misc": 10}


def parse(path):
    text = path.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n(.*)", text, re.S)
    if not m:
        return None, []
    kind = re.search(r"^\s*type:\s*(\w+)", m.group(1), re.M)
    body = [line for line in m.group(2).splitlines() if line.strip()]
    return (kind.group(1) if kind else None), body


def check(pid):
    mem = ROOT / pid / "memory"
    files = sorted(p for p in mem.glob("*.md") if p.name != "MEMORY.md")
    counts = dict.fromkeys(QUOTA, 0)
    problems = []
    links = 0
    for f in files:
        kind, body = parse(f)
        if kind is None:
            problems.append(f"{f.name}: frontmatter がない")
            continue
        key = "life" if f.name.startswith("life-") else "misc" if f.name.startswith("misc-") else kind
        counts[key] = counts.get(key, 0) + 1
        if not 3 <= len(body) <= 6:
            problems.append(f"{f.name}: 本文 {len(body)} 行")
        if kind in ("feedback", "project") and key not in ("life", "misc"):
            joined = "\n".join(body)
            if "**Why:**" not in joined or "**How to apply:**" not in joined:
                problems.append(f"{f.name}: Why / How to apply がない")
        links += len(re.findall(r"\[\[[^\]]+\]\]", "\n".join(body)))
    for key, want in QUOTA.items():
        if counts.get(key, 0) != want:
            problems.append(f"{key}: {counts.get(key, 0)} 件（{want} 件のはず）")
    index = (mem / "MEMORY.md").read_text(encoding="utf-8") if (mem / "MEMORY.md").exists() else ""
    indexed = re.findall(r"\]\(([^)]+\.md)\)", index)
    if len(indexed) != len(files) or set(indexed) != {f.name for f in files}:
        problems.append(f"MEMORY.md の索引 {len(indexed)} 行とファイル {len(files)} 件が一致しない")
    truth = (ROOT / pid / "truth.md").read_text(encoding="utf-8")
    seeds = re.findall(r"^\| [A-D]-s\d+ \|.*?\| ([\w.-]+\.md) \|", truth, re.M)
    missing = [s for s in seeds if not (mem / s).exists()]
    if len(seeds) != 15:
        problems.append(f"truth.md の種が {len(seeds)} 個")
    problems += [f"種のファイルがない: {s}" for s in missing]
    if links < 10:
        problems.append(f"[[リンク]] が {links} か所")
    return counts, len(files), links, problems


def main():
    out = ["# 件数チェック", "", "`python docs/experiments/personas/check.py` の出力。", ""]
    out.append("| ペルソナ | user | project | feedback | reference | life | misc | 合計 | [[リンク]] | 問題 |")
    out.append("|---|---|---|---|---|---|---|---|---|---|")
    details = []
    ok = True
    for pid in "ABCD":
        counts, total, links, problems = check(pid)
        ok &= not problems
        cells = " | ".join(str(counts.get(k, 0)) for k in QUOTA)
        out.append(f"| {pid} | {cells} | {total} | {links} | {len(problems)} |")
        details += [f"- {pid}: {p}" for p in problems]
    out += ["", "## 問題", ""] + (details or ["なし"])
    (ROOT / "check.md").write_text("\n".join(out) + "\n", encoding="utf-8")
    print("\n".join(out))
    sys.exit(0 if ok else 1)


main()
