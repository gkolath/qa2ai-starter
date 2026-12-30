# QA2AI starter repository

A real Playwright project you run on your own computer. It comes with the Rainy Day Shop, the same practice shop you use in the Playwright school course, plus 17 faults you can switch on to see whether your tests notice.

This repository goes with the free 7-day #ManualTesterToAutomationEngineer challenge and the Automation Engineer Blueprint.

## Set it up (about 10 minutes)

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npx playwright install chromium
npx playwright test
```

You should see `1 passed` and `4 skipped`. The skipped ones are your challenge tests.

## What's inside

| Path | What it is |
| --- | --- |
| `shop.js`, `server.js` | The Rainy Day Shop. Playwright starts it for you on http://localhost:4173 |
| `tests/example.spec.js` | A working test to copy from |
| `tests/challenge.spec.js` | One test for each coding day of the 7-day challenge. Change `test.fixme` to `test`, then write it |
| `pages/ShopPage.js` | A page object, so tests say what a customer does and not how the page is built |
| `scripts/fault-hunt.js` | The fault hunt: scores your suite against 17 deliberate faults |
| `.github/workflows/playwright.yml` | Runs your tests on GitHub every time you push |

## Open the shop yourself

```bash
npm run shop
```

Then open http://localhost:4173. Sign in works with `asha@example.com` and the password `monsoon`. The coupon `RAIN10` takes 10% off.

## The fault hunt

Green tests prove very little on their own. A good test fails when the thing it protects breaks. The fault hunt checks exactly that:

```bash
npm run hunt
```

It runs your whole suite on the working shop first, then once for each fault. It writes `fault-hunt-report.md` with every fault you caught and every one you missed. To try a single fault:

```bash
BUG=total npx playwright test
```

On Windows PowerShell: `$env:BUG="total"; npx playwright test`

## Use an AI mentor without letting it do the work

Paste a failing test, the error and the matching prompt from the Blueprint prompt library into ChatGPT, Claude or Gemini. Ask for a hint, not a rewrite. You learn by making the fix yourself.

## Put it on GitHub

1. Create an empty repository on GitHub.
2. Run:

```bash
git init
git add .
git commit -m "My Playwright starter"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

3. Open the Actions tab. Your tests now run on every push. Share the green tick in your challenge post.
