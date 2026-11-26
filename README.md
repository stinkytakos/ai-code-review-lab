# AI Code Review Lab

Hands-on lab for **COMP 4976: AI-driven code review in CI/CD**. You will fork this repository, turn on automated checks in GitHub Actions, add two AI reviewers (a Gemini GitHub Action and the CodeRabbit app), open a pull request with planted problems, and tune the reviewers.

**Start here: [LAB_GUIDE.pdf](LAB_GUIDE.pdf)** (source: [LAB_GUIDE.md](LAB_GUIDE.md)).

Everything runs in the browser. You need a GitHub account and a free Google AI Studio API key.

## What's in the repo
| Path | Purpose |
|---|---|
| `src/` | Small Express app: order lookup and totals |
| `test/` | Unit tests (`node:test`) and a Playwright smoke test |
| `.github/workflows/pr-checks.yml` | The automated gates that run on every pull request |
| `lab/` | Files you use during the lab |
| `AGENTS.md` | Project conventions that AI reviewers read |

Branch `lab-feature` contains the change you will open a pull request for. Copy all branches when you fork.

## Run locally (optional)
```bash
npm ci
npm test
npx playwright install chromium && npx playwright test
npm start
```
