# Improvement Register

| ID | Description | Severity | Priority | Status | Recommended solution | Verification criteria |
|---|---|---|---|---|---|---|
| IMP-001 | Repository has only a minimal README; no application foundation. | High | P0 | Completed | Establish architecture and project docs. | Required docs exist and reflect repository reality. |
| IMP-002 | No frontend or backend application exists. | High | P2 | Completed | Starter Next.js and FastAPI applications have been scaffolded; run local checks and fix any failures. | Both install, run, lint, test, and build in CI. |
| IMP-003 | No auth, migrations, or RLS policies exist. | Critical | P3 | In progress | Supabase email/password UI, SSR session handling, and API JWT verification are implemented in code. Add the reviewed trial migration and RLS after the dedicated project is identified. | Live sign-up/sign-in, API token verification, trial concurrency, and cross-user isolation tests pass. |
| IMP-004 | No provider-independent AI integration exists. | High | P4 | Open | Add provider contract, adapters, normalized errors, timeouts, and bounded retries. | Provider contract tests pass. |
| IMP-005 | Ten initial languages need measurable quality validation. | High | P5 | Open | Build registry, evaluation corpus, and quality gates. | Per-language suite meets agreed thresholds. |
| IMP-006 | No automated CI checks exist. | High | P2 | Completed | GitHub Actions workflow added for web lint/typecheck/build and API lint/tests; verify on GitHub Actions. | Required PR checks pass. |
| IMP-007 | No Render configuration exists. | Medium | P2 | In progress | Initial render.yaml added for web and API; validate Blueprint and staging health checks before deployment. | Blueprint validates; staging health checks pass. |
| IMP-008 | Product behavior, retention, and commercial model are unspecified. | High | P1 | Partially resolved | Anonymous trial rule approved (2–3 attempts, configurable; proposed default 3). Remaining quotas, retention, pricing, and features require user decisions. | product_spec.md contains approved requirements and open decisions. |
| IMP-009 | Anonymous trial can be bypassed if counted only in the browser. | High | P3 | Open | Use server-side, tamper-resistant trial identity and atomic successful-attempt accounting with privacy-conscious abuse controls. | Browser edits and concurrent requests cannot exceed the configured allowance. |

## Audit notes — 2026-12-18
- Public repository; default branch `main`.
- Root contained only `README.md`.
- No application files, migrations, workflows, or Render Blueprint were present.
- Foundation work is isolated on `chore/project-foundation`.

## Foundation implementation update — 2026-12-18
- Added Next.js App Router starter page and configuration.
- Added FastAPI app, versioned health endpoint, and pytest health test.
- Added GitHub Actions workflow and Render Blueprint.
- Added local setup, lint, typecheck, test, and build instructions.
- Execution status: files verified on GitHub; automated checks and Render validation have not yet run.

## Product decision update — 2026-12-18
- Approved anonymous trial: 2–3 successful transformations, then registration/sign-in is required.
- Proposed default is 3, configurable server-side; final launch value remains open.
- Failed/provider-error transformations should not consume an attempt (proposed behavior).
- P3 implementation must protect the count server-side, handle concurrency, and avoid retaining user text for trial accounting.


## P3 implementation update — 2026-12-18
- Added Supabase SSR client helpers and Next.js middleware session refresh.
- Added email/password sign-up and sign-in page.
- Added FastAPI Supabase JWKS JWT verification and GET /api/v1/auth/me.
- Added API tests for missing credentials and missing Supabase configuration.
- Added AUTH_SETUP.md with required project configuration and verification steps.
- No Supabase database was modified: the connected account has multiple projects and the user has not identified which one belongs to this application.
- Persistent, atomic anonymous trial accounting is still open; do not claim the 2–3-attempt policy is enforced yet.
- Code has been written to GitHub but no local build, pytest, remote CI, or live Supabase auth test has been run.


## Merge and verification update — 2026-12-18

- PR #1 is merged into `main`: https://github.com/mati-tech/mati-tech-text-humanizer/pull/1
- Merge commit: `7e41b0ff13309c2f04b7d82786e7e502da28af3e`.
- Verified GitHub Actions results: web lint passed, TypeScript typecheck passed, Next.js production build passed, API Ruff passed, and Pytest passed.
- IMP-001 (initial documentation/repository foundation), IMP-002 (web/API scaffold), and IMP-006 (CI workflow) are completed for the initial foundation scope.
- IMP-003 remains in progress: initial auth code is merged, but live Supabase setup, database migrations/RLS, and persistent anonymous trial accounting are not complete or verified.
- IMP-007 remains in progress: `render.yaml` exists, but Blueprint validation and deployment have not been performed.
- IMP-009 remains open: the approved 2–3 successful anonymous transformations rule is not yet enforced by a persistent, atomic server-side counter.
- No Supabase project was modified; no production deployment was performed.
