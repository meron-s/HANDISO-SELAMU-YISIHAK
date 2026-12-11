import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const banned = [
  'FIDELITY_PREVIEW=true',
  'PREVIEW — NOT FOR PUBLICATION',
  'Gold Medalist',
  'World Robot Skill Competition',
  '18+ Years',
  'Doctoral Graduation Ceremony',
  'Zenodo, 2022',
  '[CONFIRM',
  'Lorem ipsum',
  'SCI, SSCI',
  'kinder-und-jugendreitverein',
  'lowkeywebdesign',
];

const walk = (dir) => {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
};

let failed = false;
for (const file of walk('dist').filter((f) => /\.(html|js|json|xml|txt|css)$/.test(f))) {
  const text = readFileSync(file, 'utf8');
  for (const phrase of banned) {
    if (text.includes(phrase)) {
      console.error(`✖ "${phrase}" found in ${file}`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log('✔ Forbidden-content check passed');
