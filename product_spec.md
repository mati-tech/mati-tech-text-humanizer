# Product Specification

## Status: initial access rule approved; remaining product requirements open

The user approved a limited anonymous trial followed by registration. Visitors may complete 2–3 humanization attempts without creating an account; after the trial is exhausted, registration is required to continue. Implement the limit as configuration, with a proposed default of 3 successful transformations. The exact launch value (2 or 3) remains configurable and should be confirmed before launch.

## Confirmed direction
- Product category: public multilingual AI text transformation SaaS.
- Initial language target: English (en), Spanish (es), Mandarin Chinese (zh), Hindi (hi), Arabic (ar), French (fr), Bengali (bn), Portuguese (pt), Russian (ru), and Urdu (ur).
- More languages may be added as customer demand develops.
- Public visitors can try the service without registration for 2–3 successful transformations; registration is required after the anonymous allowance is exhausted.
- Proposed initial anonymous allowance: 3 successful transformations, controlled by server-side configuration (final value remains configurable).
- Registered users can continue using the service subject to future approved account quotas/limits.
- Preserve meaning and important factual details.
- No promise of AI-detector evasion or guaranteed human authorship.
- Technical stack: Next.js, FastAPI, Supabase, Render, GitHub Actions.

## Anonymous trial behavior
- Enforce trial usage on the server; never trust a client-side counter as authoritative.
- Do not require registration before the visitor has used the configured trial allowance.
- When the allowance is exhausted, return a clear registration-required response and guide the visitor to sign up/sign in.
- Define and test how anonymous identity is represented and how abuse is limited before production.
- Do not use invasive fingerprinting. Prefer privacy-conscious controls and rate limits.
- Do not persist submitted text merely to count trial usage. Store only the minimum trial accounting data needed, with an explicit retention policy.
- Prevent race conditions and concurrent requests from granting extra trial attempts.
- Decide whether failed/provider-error requests consume an attempt; proposed behavior: only successful transformations count.
- On successful registration, do not silently reset the trial allowance to create extra free usage. The account's post-registration quota is a separate, configurable policy.

## Not yet approved
- Exact anonymous trial count at launch (2 or 3; proposed default 3).
- Registered-user quota and fair-use limits.
- Transformation modes, tones, and controls.
- Input/output limits and file formats.
- History and saved versions.
- Text retention, deletion, and privacy controls beyond the minimum trial accounting above.
- Pricing, subscriptions, and payments.
- Admin tools, analytics, teams, or organizations.
- Which languages pass quality evaluation for launch.
- Per-language acceptance thresholds.

## User journeys
1. Visitor opens the public site and can use the humanizer without registering.
2. Each successful anonymous transformation consumes one trial attempt.
3. After the configured 2–3 attempts are used, further transformations require registration/sign-in.
4. Registered-user usage limits and paid plans remain to be specified.

## Acceptance criteria
- Trial allowance is configurable on the server.
- Anonymous usage cannot be increased by editing browser storage or request payloads.
- Concurrent requests cannot exceed the allowance.
- Failed transformations do not consume an attempt (proposed rule).
- Exhausted visitors receive a clear registration-required response.
- Automated tests cover first use, remaining attempts, exhaustion, concurrency, and registration transition.
- Do not represent a feature as complete until its criteria and tests pass.


## Authentication implementation status
- Supabase email/password sign-up and sign-in UI has been added on the development branch.
- Supabase SSR cookie clients and session refresh middleware are included.
- FastAPI exposes GET /api/v1/auth/me, which verifies Supabase JWT signatures and standard claims using the project's JWKS.
- Authentication requires a dedicated Supabase project URL and an asymmetric signing key (ES256 or RS256) for the API verifier.
- The anonymous-trial database counter is not implemented yet. It must be atomic, server-enforced, privacy-conscious, and count only successful transformations.
- The exact launch trial count remains configurable; proposed default is 3.
