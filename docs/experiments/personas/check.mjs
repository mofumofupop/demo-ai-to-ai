// Checks that every persona follows FORMAT.md and writes the result to check.md.
// Usage: node docs/experiments/personas/check.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = import.meta.dirname;
const ids = ["A", "B", "C", "D"];
const expectedCategories = {
  user: 10,
  project: 15,
  feedback: 15,
  reference: 5,
  仕事以外: 5,
  ノイズ: 10,
};
const frontmatterPattern =
  /^---\nname: ([a-z0-9-]+)\ndescription: .+\nmetadata:\n  type: (user|project|feedback|reference)\n---\n\n([\s\S]+)$/;
// Proper nouns and numbers: digits, Latin words, and quoted names.
const concreteFactPattern =
  /\d+(?:[.,:]\d+)*|[A-Za-z][A-Za-z0-9.+#_-]*|「[^」]+」|『[^』]+』/g;

const read = (...path) =>
  readFileSync(join(root, ...path), "utf8").replace(/\r/g, "");

// Rows of the first markdown table after `heading`, as arrays of cell texts.
const tableRows = (text, heading) => {
  const section = text.split(heading)[1] ?? "";
  const lines = section.split("\n").slice(1);
  const start = lines.findIndex((l) => l.startsWith("|"));
  if (start < 0) return [];
  const table = [];
  for (const line of lines.slice(start)) {
    if (!line.startsWith("|")) break;
    table.push(
      line
        .split("|")
        .slice(1, -1)
        .map((c) => c.trim()),
    );
  }
  return table.slice(2);
};
const fileNames = (cell) => cell.match(/[a-z0-9-]+\.md/g) ?? [];

const problems = [];
const summary = [];
const connections = {};

for (const id of ids) {
  const files = readdirSync(join(root, id, "memory")).filter(
    (f) => f !== "MEMORY.md",
  );
  const slugs = new Set(files.map((f) => f.replace(/\.md$/, "")));

  const indexLines = read(id, "memory", "MEMORY.md").trimEnd().split("\n");
  for (const line of indexLines) {
    const target = line.match(/\]\(([^)]+)\)/)?.[1];
    if (!target || !files.includes(target))
      problems.push(`${id}: MEMORY.md の行がファイルを指していない: ${line}`);
  }

  let shortestBody = Infinity;
  let longestBody = 0;
  for (const file of files) {
    const match = read(id, "memory", file).match(frontmatterPattern);
    if (!match) {
      problems.push(`${id}/${file}: frontmatter の形が違う`);
      continue;
    }
    if (`${match[1]}.md` !== file)
      problems.push(`${id}/${file}: name がファイル名と違う`);
    const body = match[3].trimEnd().split("\n");
    shortestBody = Math.min(shortestBody, body.length);
    longestBody = Math.max(longestBody, body.length);
    if (body.length < 3 || body.length > 6)
      problems.push(`${id}/${file}: 本文が ${body.length} 行`);
    const facts = new Set(match[3].match(concreteFactPattern) ?? []);
    if (facts.size < 2)
      problems.push(`${id}/${file}: 固有名詞か数字が ${facts.size} 個`);
  }

  const truth = read(id, "truth.md");
  const categoryRows = tableRows(truth, "## メモリーの種類");
  const counts = {};
  let stuck = 0;
  for (const [file, label] of categoryRows) {
    if (!files.includes(file))
      problems.push(`${id}: 種類の表にあるファイルがない: ${file}`);
    const category = label.startsWith("project") ? "project" : label;
    counts[category] = (counts[category] ?? 0) + 1;
    if (label === "project(行き詰まり)") stuck++;
  }
  for (const [category, expected] of Object.entries(expectedCategories)) {
    if (counts[category] !== expected)
      problems.push(
        `${id}: ${category} が ${counts[category] ?? 0} 件(期待 ${expected})`,
      );
  }
  if (stuck < 5) problems.push(`${id}: 行き詰まりの project が ${stuck} 件`);

  const seeds = tableRows(truth, "## 共有されるべき種");
  const traps = tableRows(truth, "## 表面的な共通点の罠");
  if (seeds.length !== 15) problems.push(`${id}: 種が ${seeds.length} 個`);
  if (traps.length !== 5) problems.push(`${id}: 罠が ${traps.length} 個`);
  for (const [, , cell] of seeds) {
    for (const f of fileNames(cell))
      if (!slugs.has(f.replace(/\.md$/, "")))
        problems.push(`${id}: 種のメモリーがない: ${f}`);
  }

  const linkCounts = [];
  for (const other of ids.filter((o) => o !== id)) {
    const rows = tableRows(truth, `### ${other} と`);
    linkCounts.push(`${other}: ${rows.length}`);
    if (rows.length !== 5)
      problems.push(`${id}: ${other} とのつながりが ${rows.length} 個`);
    connections[`${id}-${other}`] = rows.map(([, , own, theirs]) => ({
      own: fileNames(own).sort().join(","),
      theirs: fileNames(theirs).sort().join(","),
    }));
    for (const [, , own] of rows) {
      for (const f of fileNames(own))
        if (!slugs.has(f.replace(/\.md$/, "")))
          problems.push(`${id}: つながりのメモリーがない: ${f}`);
    }
  }

  summary.push(
    `| ${id} | ${files.length} | ${indexLines.length} | ${Object.keys(
      expectedCategories,
    )
      .map((c) => counts[c] ?? 0)
      .join(
        " / ",
      )} | ${stuck} | ${shortestBody}〜${longestBody} | ${seeds.length} | ${traps.length} | ${linkCounts.join(", ")} |`,
  );
}

// A link written in both personas' truth.md must name the same files from each side.
for (const [key, rows] of Object.entries(connections)) {
  const [id, other] = key.split("-");
  const mirrored = connections[`${other}-${id}`];
  rows.forEach((row, i) => {
    const mirror = mirrored?.[i];
    if (!mirror || mirror.own !== row.theirs || mirror.theirs !== row.own) {
      problems.push(`${id} と ${other} のつながり ${i + 1} が両側で一致しない`);
    }
  });
}

const report = `# ペルソナの件数の確認

\`node docs/experiments/personas/check.mjs\` が書き出す。手で編集しない。

| ペルソナ | メモリー | MEMORY.md の行 | user / project / feedback / reference / 仕事以外 / ノイズ | 行き詰まり | 本文の行数 | 種 | 罠 | つながり |
|---|---|---|---|---|---|---|---|---|
${summary.join("\n")}

期待する値: メモリー 60、索引 60 行、種類は 10 / 15 / 15 / 5 / 5 / 10、行き詰まり 5 以上、本文 3〜6 行、種 15、罠 5、つながりは相手ごとに 5。

## 問題

${problems.length ? problems.map((p) => `- ${p}`).join("\n") : "なし"}
`;
writeFileSync(join(root, "check.md"), report);
console.log(problems.length ? problems.join("\n") : "OK");
process.exitCode = problems.length ? 1 : 0;
