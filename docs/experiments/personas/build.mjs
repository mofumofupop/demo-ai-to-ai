// Builds each persona's memory/ from its source.txt and refreshes the
// category table at the end of its truth.md.
// Usage: node docs/experiments/personas/build.mjs [A B C D]
//
// source.txt holds one entry per "## <category> <type> <slug> | <title> | <description>"
// header followed by the body. Categories: U user, P project, PS project the user is
// stuck on, F feedback, R reference, O life outside work, N noise.
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const root = import.meta.dirname;
const categoryLabel = {
  U: "user",
  P: "project",
  PS: "project(行き詰まり)",
  F: "feedback",
  R: "reference",
  O: "仕事以外",
  N: "ノイズ",
};
const headerPattern =
  /^## (U|PS|P|F|R|O|N) (user|project|feedback|reference) ([a-z0-9-]+) \| (.+?) \| (.+)$/;

const parseSource = (text) => {
  const entries = [];
  for (const line of text.replace(/\r/g, "").split("\n")) {
    const match = line.match(headerPattern);
    if (match) {
      const [, category, type, slug, title, description] = match;
      entries.push({ category, type, slug, title, description, body: [] });
    } else if (line.startsWith("## ")) {
      throw new Error(`Malformed header: ${line}`);
    } else if (line.trim() && entries.length) {
      entries.at(-1).body.push(line);
    }
  }
  if (new Set(entries.map((e) => e.slug)).size !== entries.length) {
    throw new Error("Duplicate slug");
  }
  return entries;
};

// The index must not group entries by category, or a reader could skip the
// noise as one block. The order is seeded by the persona id so rebuilds are stable.
const shuffleBySeed = (items, seedText) => {
  let seed = [...seedText].reduce((s, c) => s * 31 + c.charCodeAt(0), 7);
  const next = () =>
    (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const categoryHeading = "## メモリーの種類";

for (const id of process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["A", "B", "C", "D"]) {
  const dir = join(root, id);
  const entries = parseSource(readFileSync(join(dir, "source.txt"), "utf8"));

  const memoryDir = join(dir, "memory");
  rmSync(memoryDir, { recursive: true, force: true });
  mkdirSync(memoryDir);
  for (const e of entries) {
    writeFileSync(
      join(memoryDir, `${e.slug}.md`),
      `---\nname: ${e.slug}\ndescription: ${e.description}\nmetadata:\n  type: ${e.type}\n---\n\n${e.body.join("\n")}\n`,
    );
  }
  writeFileSync(
    join(memoryDir, "MEMORY.md"),
    shuffleBySeed(entries, id)
      .map((e) => `- [${e.title}](${e.slug}.md) — ${e.description}`)
      .join("\n") + "\n",
  );

  const truthPath = join(dir, "truth.md");
  if (existsSync(truthPath)) {
    const truth = readFileSync(truthPath, "utf8").replace(/\r/g, "");
    const head = truth.split(categoryHeading)[0].trimEnd();
    const table = [
      "| ファイル | 種類 |",
      "|---|---|",
      ...entries.map((e) => `| ${e.slug}.md | ${categoryLabel[e.category]} |`),
    ].join("\n");
    writeFileSync(truthPath, `${head}\n\n${categoryHeading}\n\n${table}\n`);
  }
  console.log(`${id}: ${entries.length} entries`);
}
