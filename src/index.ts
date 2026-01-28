#!/usr/bin/env node
const c = { cyan: '\x1b[36m', reset: '\x1b[0m', magenta: '\x1b[35m', dim: '\x1b[2m', green: '\x1b[32m' };

const now = () => new Date();
const iso = () => now().toISOString();
const unix = () => Math.floor(Date.now() / 1000);
const ms = () => Date.now();

function format(date: Date, fmt: string): string {
  const pad = (n: number) => n.toString().padStart(2, '0');
  return fmt
    .replace('YYYY', date.getFullYear().toString())
    .replace('MM', pad(date.getMonth() + 1))
    .replace('DD', pad(date.getDate()))
    .replace('HH', pad(date.getHours()))
    .replace('mm', pad(date.getMinutes()))
    .replace('ss', pad(date.getSeconds()));
}

function relative(ts: number): string {
  const diff = Date.now() - ts;
  const secs = Math.floor(diff / 1000);
  if (secs < 60) return `${secs}s ago`;
  if (secs < 3600) return `${Math.floor(secs / 60)}m ago`;
  if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
  return `${Math.floor(secs / 86400)}d ago`;
}

const args = process.argv.slice(2);
if (args.includes('--version')) { console.log('sky-time v1.0.0'); process.exit(0); }
if (args.includes('--help') || args.length === 0) {
  console.log(`\n${c.magenta}⏰ sky-time${c.reset}\n\nUsage:\n  sky-time now       Current time (ISO)\n  sky-time unix      Unix timestamp\n  sky-time ms        Milliseconds\n  sky-time fmt "YYYY-MM-DD"\n  sky-time ago <ts>  Relative time\n`);
  process.exit(0);
}

switch (args[0]) {
  case 'now': console.log(iso()); break;
  case 'unix': console.log(unix()); break;
  case 'ms': console.log(ms()); break;
  case 'fmt': console.log(format(now(), args[1] || 'YYYY-MM-DD HH:mm:ss')); break;
  case 'ago': console.log(relative(parseInt(args[1]) * (args[1].length < 13 ? 1000 : 1))); break;
  default: console.log(iso());
}
