# Improvement Register

| ID | Description | Severity | Priority | Status | Recommended solution | Verification criteria |
|---|---|---|---|---|---|---|
| IMP-001 | Repository has only a minimal README; no application foundation. | High | P0 | In progress | Establish architecture and project docs. | Required docs exist and reflect repository reality. |
| IMP-002 | No frontend or backend application exists. | High | P2 | Open | Scaffold Next.js and FastAPI after runtime versions are agreed. | Both install, run, lint, test, and build in CI. |
| IMP-003 | No auth, migrations, or RLS policies exist. | Critical | P3 | Open | Design ownership, migrations, and RLS after data requirements are approved. | Automated cross-user isolation tests pass. |
| IMP-004 | No provider-independent AI integration exists. | High | P4 | Open | Add provider contract, adapters, normalized errors, timeouts, and bounded retries. | Provider contract tests pass. |
| IMP-005 | Ten initial languages need measurable quality validation. | High | P5 | Open | Build registry, evaluation corpus, and quality gates. | Per-language suite meets agreed thresholds. |
| IMP-006 | No automated CI checks exist. | High | P2 | Open | Add GitHub Actions for lint, type checks, tests, and build. | Required PR checks pass. |
| IMP-007 | No Render configuration exists. | Medium | P2 | Open | Add render.yaml once real service commands and health endpoints exist. | Blueprint validates; staging health checks pass. |
| IMP-008 | Product behavior, retention, and commercial model are unspecified. | High | P1 | Blocked | Gather and approve product requirements. | product_spec.md contains approved requirements. |

## Audit notes — 2026-12-18
- Public repository; default branch `main`.
- Root contained only `README.md`.
- No application files, migrations, workflows, or Render Blueprint were present.
- Foundation work is isolated on `chore/project-foundation`.
