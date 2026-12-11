// The rules a reviewer would otherwise repeat: small files, colours only in
// the theme, no choice buried in JSX.
import { readFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';

const MAX = { '.jsx': 45, '.js': 60, '.ts': 90, '.astro': 130 };
const COLOUR = /#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(/i;
const HAS_COLOURS = ['src/styles/theme.css', 'src/data/socialCard.ts'];
const problems = [];

const isCode = (line) => line.trim() && !/^\s*(\/\/|\/?\*)/.test(line);
const files = readdirSync('src', { recursive: true }).map((name) => join('src', name))
  .filter((name) => /\.(jsx?|ts|astro|css)$/.test(name) && !name.startsWith('src/data/'));

for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  const code = lines.filter(isCode);
  const max = MAX[extname(file)];

  if (max && code.length > max) problems.push(`${file}: ${code.length} lines of code, at most ${max}. Split it.`);
  if (!HAS_COLOURS.includes(file) && extname(file) !== '.ts')
    lines.forEach((line, i) => COLOUR.test(line.replace(/href="#[^"]*"/g, '')) && isCode(line)
      && problems.push(`${file}:${i + 1}: a colour belongs in src/styles/theme.css.`));
}

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`check-source: ${files.length} files ok`);
