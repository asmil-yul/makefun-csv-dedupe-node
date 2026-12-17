import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const text = readFileSync("/input/" + name, "utf8");
  const seen = new Set(), kept = [];
  // One pass, one Set lookup per row: size grows only for a new row.
  // The header is row one, so it seeds the set and prints once.
  for (let start = 0; start < text.length;) {
    let end = text.indexOf("\n", start);
    if (end < 0) end = text.length;
    const row = text.slice(start, end), size = seen.size;
    seen.add(row);
    if (seen.size > size) kept.push(row);
    start = end + 1;
  }
  writeFileSync("/output/" + name.slice(0, -3) + ".out",
    kept.length ? kept.join("\n") + "\n" : "");
}
