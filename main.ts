// Writes the bounty entry (a standalone main.mjs program) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

// String.raw keeps the entry's backslash escapes (\n, \r) as literal source text.
// The entry contains no backticks or ${ sequences, so nothing else needs escaping.
const entry = String.raw`// main.mjs: CSV dedupe - one read, one Set pass over whole lines, one write.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const lines = readFileSync('/input/' + name, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line
const strip = (s) => (s.endsWith('\r') ? s.slice(0, -1) : s); // CRLF in, LF out

const kept = lines.length ? [strip(lines[0])] : []; // header, not put in seen
const seen = new Set();
for (let i = 1; i < lines.length; i++) {
  const line = strip(lines[i]), n = seen.size;
  if (seen.add(line).size > n) kept.push(line); // 1 hash op; grows = first seen
}

mkdirSync('/output', { recursive: true });
const out = kept.length ? kept.join('\n') + '\n' : '';
writeFileSync('/output/' + name.slice(0, -3) + '.out', out);
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
