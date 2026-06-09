import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = process.argv.slice(2);
const targets = roots.length ? roots : ["templates", "examples"];

let failures = 0;

for (const target of targets) {
  for (const file of walkCsv(target)) {
    const result = validateCsv(file);
    if (result.errors.length) {
      failures += result.errors.length;
      console.error(`\n${file}`);
      for (const error of result.errors) {
        console.error(`  - ${error}`);
      }
    } else {
      console.log(`ok ${file} (${result.rows} rows)`);
    }
  }
}

if (failures) {
  console.error(`\nCSV validation failed with ${failures} issue(s).`);
  process.exit(1);
}

function* walkCsv(path) {
  const info = statSync(path);
  if (info.isFile()) {
    if (path.endsWith(".csv")) {
      yield path;
    }
    return;
  }

  for (const entry of readdirSync(path).sort()) {
    yield* walkCsv(join(path, entry));
  }
}

function validateCsv(file) {
  const raw = readFileSync(file, "utf8");
  const lines = raw.trimEnd().split(/\r?\n/);
  const errors = [];

  if (!lines.length || !lines[0]) {
    errors.push("missing header row");
    return { rows: 0, errors };
  }

  const header = parseCsvLine(lines[0]);
  const seen = new Set();
  for (const column of header) {
    if (!column) {
      errors.push("header contains an empty column name");
    }
    if (seen.has(column)) {
      errors.push(`duplicate column: ${column}`);
    }
    seen.add(column);
  }

  for (let i = 1; i < lines.length; i += 1) {
    const cells = parseCsvLine(lines[i]);
    if (cells.length !== header.length) {
      errors.push(`row ${i + 1} has ${cells.length} cells; expected ${header.length}`);
    }
  }

  return { rows: Math.max(0, lines.length - 1), errors };
}

function parseCsvLine(line) {
  const cells = [];
  let current = "";
  let quoted = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    const next = line[i + 1];

    if (char === '"' && quoted && next === '"') {
      current += '"';
      i += 1;
      continue;
    }

    if (char === '"') {
      quoted = !quoted;
      continue;
    }

    if (char === "," && !quoted) {
      cells.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  cells.push(current);
  return cells;
}
