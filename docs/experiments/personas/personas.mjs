// Handles personas stored as one file each (see FORMAT.md).
//
//   node personas.mjs check  <persona.md>...            counts, body lengths, index links
//   node personas.mjs expand <persona.md> <out_dir>     writes the memory/ layout for a run
//   node personas.mjs pack   <memory_dir> <persona.md>  bundles a memory/ folder into one file
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const EXPECTED_MEMORIES = 60;
const fileMarkerPattern = /^<!-- file: (\S+\.md) -->\n/m;
const frontmatterPattern =
  /^---\nname: ([a-z0-9-]+)\ndescription: .+\nmetadata:\n  type: (user|project|feedback|reference)\n---\n\n([\s\S]+)$/;
// Proper nouns and numbers: digits, Latin words, and quoted names.
const concreteFactPattern =
  /\d+(?:[.,:]\d+)*|[A-Za-z][A-Za-z0-9.+#_-]*|「[^」]+」|『[^』]+』/g;

const readText = (path) => readFileSync(path, "utf8").replace(/\r/g, "");

const splitPersona = (personaPath) => {
  const parts = readText(personaPath).split(
    new RegExp(fileMarkerPattern.source, "gm"),
  );
  const files = new Map();
  for (let i = 1; i < parts.length; i += 2) {
    if (files.has(parts[i])) throw new Error(`Duplicate file: ${parts[i]}`);
    files.set(parts[i], parts[i + 1].replace(/^\n+|\n+$/g, "") + "\n");
  }
  return files;
};

const pack = (memoryDir, personaPath) => {
  const names = readdirSync(memoryDir)
    .filter((name) => name.endsWith(".md"))
    .sort((a, b) =>
      a === "MEMORY.md" ? -1 : b === "MEMORY.md" ? 1 : a.localeCompare(b),
    );
  const chunks = names.map(
    (name) => `<!-- file: ${name} -->\n${readText(join(memoryDir, name)).trim()}\n`,
  );
  writeFileSync(personaPath, chunks.join("\n"));
};

const expand = (personaPath, outDir) => {
  mkdirSync(outDir, { recursive: true });
  for (const [name, body] of splitPersona(personaPath)) {
    writeFileSync(join(outDir, name), body);
  }
};

const findProblems = (personaPath) => {
  const files = splitPersona(personaPath);
  const index = files.get("MEMORY.md");
  if (!index) return ["MEMORY.md がない"];
  files.delete("MEMORY.md");

  const problems = [];
  if (files.size !== EXPECTED_MEMORIES)
    problems.push(`メモリーが ${files.size} 件(期待 ${EXPECTED_MEMORIES})`);

  const indexLines = index.trimEnd().split("\n");
  if (indexLines.length !== files.size)
    problems.push(`MEMORY.md が ${indexLines.length} 行、メモリーは ${files.size} 件`);
  const indexed = new Set();
  for (const line of indexLines) {
    const target = line.match(/\]\(([^)]+)\)/)?.[1];
    if (!target || !files.has(target))
      problems.push(`MEMORY.md の行がファイルを指していない: ${line}`);
    indexed.add(target);
  }

  for (const [name, text] of files) {
    if (!indexed.has(name)) problems.push(`${name}: MEMORY.md に載っていない`);
    const match = text.match(frontmatterPattern);
    if (!match) {
      problems.push(`${name}: frontmatter の形が違う`);
      continue;
    }
    if (`${match[1]}.md` !== name) problems.push(`${name}: name がファイル名と違う`);
    const bodyLines = match[3].trimEnd().split("\n").length;
    if (bodyLines < 3 || bodyLines > 6)
      problems.push(`${name}: 本文が ${bodyLines} 行`);
    const facts = new Set(match[3].match(concreteFactPattern) ?? []);
    if (facts.size < 2) problems.push(`${name}: 固有名詞か数字が ${facts.size} 個`);
  }
  return problems;
};

const [command, ...args] = process.argv.slice(2);
if (command === "check" && args.length) {
  let failed = false;
  for (const personaPath of args) {
    const problems = findProblems(personaPath);
    failed ||= problems.length > 0;
    console.log(
      problems.length
        ? `${personaPath}:\n${problems.map((p) => `  ${p}`).join("\n")}`
        : `${personaPath}: OK`,
    );
  }
  process.exitCode = failed ? 1 : 0;
} else if (command === "expand" && args.length === 2) {
  expand(args[0], args[1]);
} else if (command === "pack" && args.length === 2) {
  pack(args[0], args[1]);
} else {
  console.error(
    "Usage: node personas.mjs check <persona.md>... | expand <persona.md> <out_dir> | pack <memory_dir> <persona.md>",
  );
  process.exitCode = 2;
}
