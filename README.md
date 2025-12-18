# n8n_vscode_test — Beginner Learning Sandbox

Welcome! This is a tiny repository set up to help beginners learn how to work with Node.js projects and GitHub. It includes a minimal scaffold so you can: run code, run tests, and make a simple pull request.

## What you'll learn (short version)
- How to install and run a Node.js project locally
- How to run tests with `npm test`
- How to make a small code change, run tests, and open a PR

## Prerequisites
- A computer with Node.js installed (use LTS 18+). Download: https://nodejs.org/
- Git installed and a GitHub account
- Basic terminal familiarity (you can use PowerShell on Windows)

## Quick start (commands)
Open a terminal in this repository folder and run:

```bash
# Install dependencies (after files are created)
npm ci

# Run the tiny program
npm run dev

# Run tests
npm test

# Run lint (style checks)
npm run lint
```

## How this project is organized
- `src/` — source code (tiny example function)
- `test/` — unit tests (Jest)
- `package.json` — defines scripts and dependencies
- `.github/workflows/ci.yml` — CI workflow that runs tests and lint on PRs

## Step-by-step learning exercise (easy, follow along)
1. Run `npm ci` to install dev dependencies (this installs jest and eslint).
2. Run `npm test` to ensure the test passes. You should see one passing test.
3. Edit `src/index.js` and change the text returned by the function (see the exercise below).
4. Run `npm test` again to see your change reflected (tests may fail if you change behavior — that's okay; updating tests is part of learning).
5. Commit your change on a new branch, push it, and open a pull request. If you want, ask me to review the PR and I can guide what to fix next.

### Exercise: Change the greeting
- Open `src/index.js` and change the default greeting from `Hello` to another word (e.g., `Hi` or `Hey`).
- Run `npm test`. Update the test in `test/greet.test.js` to match your new expected text.
- Commit, push, and open a PR.

## Troubleshooting tips
- If `npm test` fails with a missing dependency, run `npm ci` again.
- If Node says a command is not found, ensure Node.js is installed and on your PATH.

---
If you'd like, I can guide you step-by-step in your terminal while you try these commands. Say "Guide me" and we'll proceed together. ✅