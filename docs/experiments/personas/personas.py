"""ペルソナ1人＝1ファイルの形式を扱う。

  python personas.py check  <persona.md>...           件数・行数・リンクを確かめる（<persona>.labels.json を使う）
  python personas.py expand <persona.md> <out_dir>    実験用に memory/ の形へ展開する（out_dir は空であること）
  python personas.py pack   <memory_dir> <persona.md> memory/ の形から1ファイルにまとめる
"""

import json
import re
import sys
from pathlib import Path

MARKER = re.compile(r"^<!-- file: (.+?) -->\n", re.M)
SAFE_NAME = re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]*\.md")


def split(persona):
    parts = MARKER.split(Path(persona).read_text(encoding="utf-8"))
    files = {}
    for name, body in zip(parts[1::2], parts[2::2]):
        if not SAFE_NAME.fullmatch(name):
            raise SystemExit(f"使えないメモ名です: {name!r}")
        if name in files:
            raise SystemExit(f"メモ名が重複しています: {name}")
        files[name] = body.strip("\n") + "\n"
    return files


def pack(memory_dir, out):
    files = sorted(Path(memory_dir).glob("*.md"), key=lambda p: (p.name != "MEMORY.md", p.name))
    chunks = [f"<!-- file: {p.name} -->\n{p.read_text(encoding='utf-8').strip()}\n" for p in files]
    Path(out).write_text("\n".join(chunks), encoding="utf-8")


def expand(persona, out_dir):
    files = split(persona)
    out = Path(out_dir)
    if out.exists() and any(out.iterdir()):
        raise SystemExit(f"展開先が空ではありません: {out}")
    out.mkdir(parents=True, exist_ok=True)
    for name, body in files.items():
        (out / name).write_text(body, encoding="utf-8")


def check(persona):
    config = json.loads(Path(persona).with_suffix(".labels.json").read_text(encoding="utf-8"))
    quota, labels = config["quota"], config.get("labels", {})
    files = split(persona)
    index = files.pop("MEMORY.md", "")
    counts = dict.fromkeys(quota, 0)
    problems = [f"labels.json にあるがメモがない: {n}" for n in labels if n not in files]
    links = 0
    for name, text in files.items():
        m = re.match(r"---\n(.*?)\n---\n(.*)", text, re.S)
        kind = m and re.search(r"^\s*type:\s*(\w+)", m.group(1), re.M)
        if not kind:
            problems.append(f"{name}: frontmatter がない")
            continue
        kind = kind.group(1)
        key = labels.get(name, kind)
        counts[key] = counts.get(key, 0) + 1
        body = [line for line in m.group(2).splitlines() if line.strip()]
        if not 3 <= len(body) <= 6:
            problems.append(f"{name}: 本文 {len(body)} 行")
        if kind in ("feedback", "project"):
            if "**Why:**" not in m.group(2) or "**How to apply:**" not in m.group(2):
                problems.append(f"{name}: Why / How to apply がない")
        targets = re.findall(r"\[\[([^\]]+)\]\]", m.group(2))
        links += len(targets)
        problems += [f"{name}: [[{t}]] の先がない" for t in targets if f"{t}.md" not in files]
    for key in counts.keys() | quota.keys():
        if counts.get(key, 0) != quota.get(key, 0):
            problems.append(f"{key}: {counts.get(key, 0)} 件（{quota.get(key, 0)} 件のはず）")
    indexed = re.findall(r"\]\(([^)]+\.md)\)", index)
    if sorted(indexed) != sorted(files):
        problems.append(f"MEMORY.md の索引 {len(indexed)} 行とメモ {len(files)} 件が一致しない")
    return counts, len(files), links, problems


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    command, *args = sys.argv[1:] or ["help"]
    if command == "pack":
        pack(*args)
    elif command == "expand":
        expand(*args)
    elif command == "check":
        ok = True
        for persona in args:
            counts, total, links, problems = check(persona)
            ok &= not problems
            summary = " ".join(f"{k}={v}" for k, v in counts.items())
            print(f"{Path(persona).name}: {summary} 合計={total} リンク={links} 問題={len(problems)}")
            for p in problems:
                print(f"  - {p}")
        sys.exit(0 if ok else 1)
    else:
        print(__doc__)


main()
