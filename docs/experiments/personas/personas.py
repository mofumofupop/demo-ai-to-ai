"""ペルソナ1人＝1ファイルの形式を扱う。

  python personas.py check  <persona.md>...           件数・行数・リンクを確かめる
  python personas.py expand <persona.md> <out_dir>    実験用に memory/ の形へ展開する
  python personas.py pack   <memory_dir> <persona.md> memory/ の形から1ファイルにまとめる
"""

import re
import sys
from pathlib import Path

QUOTA = {"user": 10, "project": 15, "feedback": 15, "reference": 5, "life": 5, "misc": 10}
MARKER = re.compile(r"^<!-- file: (\S+\.md) -->\n", re.M)


def split(persona):
    parts = MARKER.split(Path(persona).read_text(encoding="utf-8"))
    return {name: body.strip("\n") + "\n" for name, body in zip(parts[1::2], parts[2::2])}


def pack(memory_dir, out):
    files = sorted(Path(memory_dir).glob("*.md"), key=lambda p: (p.name != "MEMORY.md", p.name))
    chunks = [f"<!-- file: {p.name} -->\n{p.read_text(encoding='utf-8').strip()}\n" for p in files]
    Path(out).write_text("\n".join(chunks), encoding="utf-8")


def expand(persona, out_dir):
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    for name, body in split(persona).items():
        (out / name).write_text(body, encoding="utf-8")


def check(persona):
    files = split(persona)
    index = files.pop("MEMORY.md", "")
    counts = dict.fromkeys(QUOTA, 0)
    problems = []
    links = 0
    for name, text in files.items():
        m = re.match(r"---\n(.*?)\n---\n(.*)", text, re.S)
        kind = m and re.search(r"^\s*type:\s*(\w+)", m.group(1), re.M)
        if not kind:
            problems.append(f"{name}: frontmatter がない")
            continue
        kind = kind.group(1)
        key = "life" if name.startswith("life-") else "misc" if name.startswith("misc-") else kind
        counts[key] = counts.get(key, 0) + 1
        body = [line for line in m.group(2).splitlines() if line.strip()]
        if not 3 <= len(body) <= 6:
            problems.append(f"{name}: 本文 {len(body)} 行")
        if kind in ("feedback", "project") and key not in ("life", "misc"):
            if "**Why:**" not in m.group(2) or "**How to apply:**" not in m.group(2):
                problems.append(f"{name}: Why / How to apply がない")
        targets = re.findall(r"\[\[([^\]]+)\]\]", m.group(2))
        links += len(targets)
        problems += [f"{name}: [[{t}]] の先がない" for t in targets if f"{t}.md" not in files]
    for key, want in QUOTA.items():
        if counts.get(key, 0) != want:
            problems.append(f"{key}: {counts.get(key, 0)} 件（{want} 件のはず）")
    indexed = re.findall(r"\]\(([^)]+\.md)\)", index)
    if sorted(indexed) != sorted(files):
        problems.append(f"MEMORY.md の索引 {len(indexed)} 行とメモリー {len(files)} 件が一致しない")
    if links < 10:
        problems.append(f"[[リンク]] が {links} か所")
    return counts, len(files), links, problems


def main():
    sys.stdout.reconfigure(encoding="utf-8")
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
            summary = " ".join(f"{k}={counts.get(k, 0)}" for k in QUOTA)
            print(f"{Path(persona).name}: {summary} 合計={total} リンク={links} 問題={len(problems)}")
            for p in problems:
                print(f"  - {p}")
        sys.exit(0 if ok else 1)
    else:
        print(__doc__)


main()
