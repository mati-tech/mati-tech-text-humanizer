# Improvement Register

| ID | Description | Severity | Priority | Status | Recommended solution | Verification criteria |
|---|---|---|---|---|---|---|
| IMP-001 | Repository has only a minimal README; no application foundation. | High | P0 | In progress | Establish architecture and project docs. | Required docs exist and reflect repository reality. |
| IMP-002 | No frontend or backend application exists. | High | P2 | In progress | Starter Next.js and FastAPI applications have been scaffolded; run local checks and fix any failures. | Both install, run, lint, test, and build in CI. |
| IMP-003 | No auth, migrations, or RLS policies exist. | Critical | P3 | Open | Design ownership, migrations, and RLS after data requirements are approved. | Automated cross-user isolation tests pass. |
| IMP-004 | No provider-independent AI integration exists. | High | P4 | Open | Add provider contract, adapters, normalized errors, timeouts, and bounded retries. | Provider contract tests pass. |
| IMP-005 | Ten initial languages need measurable quality validation. | High | P5 | Open | Build registry, evaluation corpus, and quality gates. | Per-language suite meets agreed thresholds. |
| IMP-006 | No automated CI checks exist. | High | P2 | In progress | GitHub Actions workflow added for web lint/typecheck/build and API lint/tests; verify on GitHub Actions. | Required PR checks pass. |
| IMP-007 | No Render configuration exists. | Medium | P2 | In progress | Initial render.yaml added for web and API; validate Blueprint and staging health checks before deployment. | Blueprint validates; staging health checks pass. |
| IMP-008 | Product behavior, retention, and commercial model are unspecified. | High | P1 | Blocked | Gather and approve product requirements. | product_spec.md contains approved requirements. |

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
