# Project guide for reviewers and agents

Small Express app that looks up orders and calculates totals. Used for a COMP 4976 lab on AI code review.

## Conventions
- Node 24, ES modules, no TypeScript.
- Money is stored and calculated in **cents** (integers). Convert to dollars only in the UI.
- Database access goes through `src/db.js` and always uses **parameterized queries** (`?` placeholders).
- Validate every query parameter in `src/server.js` and return `400` with a JSON `{ error }` for bad input.
- No secrets in code. Read them from environment variables.
- Pure logic lives in `src/pricing.js` and must have unit tests in `test/pricing.test.js`.

## Checks
- `npm test` (unit), `npx playwright test` (UI smoke), `npm run lint`.
