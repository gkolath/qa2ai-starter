// Fault hunt: runs your whole test suite once on the working shop, then once per deliberate fault.
// A fault counts as caught when at least one of your tests fails while it is switched on.
// Usage: npm run hunt            (all faults)
//        npm run hunt -- total   (only the faults you name)
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');

const FAULTS = {
  title: 'The main heading shows placeholder text',
  search: 'Search no longer filters the product list',
  wrongitem: 'Add to cart adds the product next to the one you clicked',
  count: 'The cart count in the header never updates',
  error: 'A failed product load shows no error message',
  stock: 'Stock never loads, so every product says "Checking stock"',
  total: 'The cart total ignores quantities',
  coupon: 'An expired coupon is accepted',
  empty: 'Empty cart asks for confirmation, then keeps the items',
  express: 'Express delivery is not added to the checkout total',
  gift: 'Gift wrap is not added to the checkout total',
  terms: 'An order goes through without agreeing to the terms',
  thanks: 'The order confirmation says "Thank you, undefined"',
  login: 'Sign-in accepts any password for a known email',
  nav: 'The Sign in link goes back to the home page',
  cartnav: 'The Cart link goes back to the home page',
  api: 'The products API returns a negative price',
};

const wanted = process.argv.slice(2);
const list = wanted.length ? wanted : Object.keys(FAULTS);
const unknown = list.filter(f => !(f in FAULTS));
if (unknown.length) {
  console.error('Unknown fault: ' + unknown.join(', ') + '. Choose from: ' + Object.keys(FAULTS).join(', '));
  process.exit(2);
}

let port = 4300;
// Each run gets its own port, so Playwright starts a fresh shop with the right fault instead of reusing one.
const run = bug => spawnSync('npx', ['playwright', 'test', '--reporter=dot'], {
  env: { ...process.env, BUG: bug || '', PORT: String(port++) },
  encoding: 'utf8',
  shell: process.platform === 'win32',
});

console.log('Checking that your tests pass on the working shop...');
const base = run(null);
if (base.status !== 0) {
  console.error('Your tests fail on the working shop, so the hunt cannot judge them. Fix that first:\n');
  console.error((base.stdout || '') + (base.stderr || ''));
  process.exit(1);
}

const rows = [];
for (const bug of list) {
  process.stdout.write(`Fault "${bug}"... `);
  const caught = run(bug).status !== 0;
  console.log(caught ? 'caught' : 'missed');
  rows.push({ bug, caught });
}

const caught = rows.filter(r => r.caught).length;
const report = [
  '# Fault hunt report',
  '',
  `Your suite caught **${caught} of ${rows.length}** deliberate faults.`,
  '',
  '| Fault | What breaks | Result |',
  '| --- | --- | --- |',
  ...rows.map(r => `| ${r.bug} | ${FAULTS[r.bug]} | ${r.caught ? 'Caught' : '**Missed**'} |`),
  '',
  'Run one fault on its own with: `BUG=<fault> npx playwright test` (Windows PowerShell: `$env:BUG="<fault>"; npx playwright test`).',
  '',
].join('\n');
fs.writeFileSync('fault-hunt-report.md', report);
console.log(`\nCaught ${caught} of ${rows.length}. Full table saved to fault-hunt-report.md`);
