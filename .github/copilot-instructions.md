# Copilot Instructions — n8n_vscode_test

**Short summary:** This repository currently contains no meaningful source code — only an empty file named `n8n_test`. The project purpose is not discoverable from files. Use caution: all assumptions must be validated with repository maintainers before making large changes.

## What I found 🔎
- Files: `n8n_test` (empty).
- No `package.json`, `README.md`, test framework, or CI workflows present.
- Repository name suggests this may be a small test/experiment for n8n + VS Code integration, but that is speculative.

## Primary objectives for an AI coding agent ✅
1. Confirm intent with maintainers before changing project shape (create an Issue with proposed plan).
2. Propose a minimal scaffold and demonstrate it in a small PR (one feature per PR):
   - Add `README.md` that states intended purpose and development steps.
   - Add minimal project scaffold (e.g., `package.json` if Node-based) with `dev`/`test`/`lint` scripts.
   - Add CI workflow to run lint/tests on PRs (`.github/workflows/ci.yml`).
3. Add a small, demonstrable feature or test that validates the intended workflow.

> Always document assumptions clearly in the PR description (what runtime you assumed, why you added specific config, and which files you created).

## How to operate (agent rules) ⚖️
- If intent or runtime is unknown, do **not** create large scaffolding silently. Open an Issue first and propose a small scoped change.
- Make single-purpose PRs: one PR = one small scaffold or feature + tests. Keep size small for faster review.
- Include in each PR:
  - A short description of the change and the assumption(s).
  - Commands to reproduce locally (e.g., `npm ci && npm test` — only if you add `package.json`).
  - Tests that validate the change (unit tests or a smoke test of scaffold).
- Tag maintainers / request a human reviewer if any non-trivial design decisions are made.

## Examples specific to this repo ✍️
- If adding a Node scaffold, include `package.json` with scripts:
  - `dev` — local dev command
  - `test` — runs the test runner (e.g., jest)
  - `lint` — runs a linter (e.g., eslint)

- Example PR description when adding scaffold:
  - "Add Node project scaffold and CI to run lint/test. Assumption: repo is intended for n8n node code or a VS Code test workspace. If this assumption is incorrect, please close and give guidance."

## Files & locations for future reference 📁
- `n8n_test` — currently empty; reference it in Issue/PR to explain the repository's present state.
- `.github/` — add CI workflows and this instructions file here.

## When you DON'T know what to do (ask these questions) ❓
- Is this repo intended to become a Node project, a VS Code extension, an n8n node package, or something else?
- Which runtime and test framework do you prefer (Node/Jest, Python/pytest, etc.)?
- Do you want CI (GitHub Actions) to run on PRs? Any specific linters or formatters required?

## Merge & safety policy 🛡️
- Always open an Issue before making large changes.
- Prefer small, reversible PRs and include tests and CI where possible.
- Do not publish packages or change external integrations without explicit owner approval.

---

If anything here is unclear or you'd like me to include actionable scaffolding (e.g., a `package.json` and `ci.yml`) I can prepare a small PR, but I will open an Issue first describing assumptions and the minimal change set. Please tell me the intended project purpose or any preferred stack so I can make targeted, non-disruptive changes.