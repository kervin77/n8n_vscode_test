---
name: Propose Node.js scaffold & beginner learning plan
about: Propose minimal Node.js scaffold (README, package.json, simple src/test, CI) and get maintainer approval before making large changes.
---

**Summary**

This proposal suggests adding a minimal Node.js / JavaScript scaffold to this repository to make it easier for beginners to contribute and learn. Current repo state: only an empty `n8n_test` file.

**Assumptions**

- Runtime: Node.js (LTS, e.g., 18+)
- Test framework: Jest
- Linter: ESLint (recommended) with a minimal config
- CI: GitHub Actions to run `npm ci`, `npm test`, and `npm run lint`

**Planned small changes (one PR, small & reversible)**

1. Add `README.md` tailored for beginners with step-by-step exercises.
2. Add `package.json` with scripts: `dev`, `test`, `lint`.
3. Add a minimal `src/index.js` and a simple unit test under `test/`.
4. Add `.github/workflows/ci.yml` to run tests and lint on PRs.

**Why**

- Makes it trivial for newcomers to run tests, make a code change, and open a PR.
- Keeps the repo small and focused while enabling learning and CI verification.

**Request**

If this plan looks good, please reply with any preferences (e.g., TypeScript instead of JavaScript; different test framework; preferred node version or linter rules). If approved, I will open a small PR implementing the above and include tests + a clear PR description of assumptions.

**If you prefer not to add a scaffold** please state reason (e.g., repo is intentionally empty or used for a different workflow) so I can adjust the proposal.