Title: Add Node.js learning scaffold (README, package.json, example, tests, CI)

What I changed:
- Added a beginner-friendly `README.md` with step-by-step exercises
- Added `package.json` with `dev`, `test`, `lint` scripts and devDeps (jest, eslint)
- Added `src/index.js` (greet), `src/cli.js` (simple CLI), and `test/greet.test.js`
- Added `.eslintrc.json`, `.gitignore` and `.github/workflows/ci.yml`

Why:
- Make it easier for beginners to run the project, learn testing, and open a PR.

How to test locally:
1. Run `npm install`
2. Run `npm run dev` and optionally `npm run dev -- Alice`
3. Run `npm test` (should pass)

Notes & Assumptions:
- Assumed Node.js (LTS 18+) and JavaScript (not TypeScript).
- If maintainers prefer a different test or linter setup, I can change it in a follow-up PR.

Request:
- Please review the small scaffold and confirm it’s acceptable to keep this as the learning starting point. If preferred, I can revise to TypeScript or a different test framework.
