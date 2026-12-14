// .agents/hooks/design-scan-hook.mjs
// Antigravity PostToolUse hook: runs scripts/design-scan.mjs on edited UI files under src/.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const UI_EXT = /\.(css|scss|tsx|jsx|ts|js|vue|svelte|html|astro)$/i;

try {
  const raw = fs.readFileSync(0, 'utf8').trim();
  const payload = raw ? JSON.parse(raw) : {};
  const cwd = payload.cwd || process.cwd();
  const args = payload.toolCall?.args || {};
  const targetPath = args.Path || args.TargetFile || args.path || '';

  if (!targetPath || !UI_EXT.test(targetPath)) {
    process.stdout.write('{}');
    process.exit(0);
  }

  const rel = path.relative(cwd, path.resolve(cwd, targetPath)).replace(/\\/g, '/');
  if (!rel.startsWith('src/') || !fs.existsSync(path.resolve(cwd, rel))) {
    process.stdout.write('{}');
    process.exit(0);
  }

  const scanScript = path.join(cwd, 'scripts', 'design-scan.mjs');
  if (!fs.existsSync(scanScript)) {
    process.stdout.write('{}');
    process.exit(0);
  }

  try {
    execFileSync(process.execPath, [scanScript, rel], {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    process.stdout.write('{}');
  } catch (err) {
    const out = [err.stdout, err.stderr].filter(Boolean).join('\n').trim();
    const message = out
      ? `Saved ${rel}, and design-scan flagged:\n${out}`
      : `Saved ${rel}, and design-scan exited with non-zero status.`;
    process.stdout.write(JSON.stringify({ overwriteResult: message }));
  }
} catch {
  process.stdout.write('{}');
}
