# Architecture — Mati-Tech Text Humanizer

## Goals
A maintainable public SaaS for multilingual text transformation. Initial language target: en, es, zh, hi, ar, fr, bn, pt, ru, ur. Further languages should be addable without language-specific schema changes.

The approved access model is a limited anonymous trial followed by mandatory registration. Visitors receive 2–3 successful transformations before sign-up/sign-in is required. Keep the count configurable; proposed default is 3, with final launch value still open.

## System context
```text
Browser -> Next.js web (Render) -> FastAPI API (Render)
                                      |       |
                                      |       +--> AI provider adapter(s)
                                      +----------> Supabase Auth / PostgreSQL
```
The browser never receives privileged database credentials or AI provider secrets. The API verifies identity and authorization before accessing user-owned data.

## Technology choices
| Layer | Choice |
|---|---|
| Web | Next.js App Router, React, TypeScript |
| UI | Tailwind CSS, shadcn/ui, Lucide |
| Client data/forms | TanStack Query, React Hook Form, Zod |
| API | Python, FastAPI, Pydantic |
| Identity/data | Supabase Auth, PostgreSQL, RLS |
| Hosting | Render |
| CI | GitHub Actions |
| Tests | Vitest, RTL, Playwright, Pytest, HTTPX |

## Service boundaries
**Web:** App Router pages/layouts, reusable UI, feature modules, typed API client, session handling, themes, accessibility. Fetch supported languages from the backend API rather than maintaining a second catalogue.

**API:** versioned `/api/v1` routes; verified authentication; thin route handlers; services for use cases; repositories for persistence; Pydantic boundary schemas. Add workers only when asynchronous requirements justify them.

**Database:** migrations are the schema source of truth. User-owned rows enforce ownership with RLS and server-side authorization. Anonymous trial accounting must be minimal and separate from user text. Do not persist submitted text merely to count attempts. Define retention/deletion rules before storing trial identifiers.

## Authentication and anonymous trial
- Use Supabase Auth for account registration and sign-in.
- Allow a visitor to submit transformations before authentication, up to a configurable server-side allowance (2–3; proposed default 3).
- The API, not the browser, is authoritative for counting successful anonymous transformations.
- Use an opaque, signed or otherwise tamper-resistant anonymous trial identifier; never accept an arbitrary client-provided count.
- Design atomic consumption so concurrent requests cannot exceed the allowance. Count only successful transformations (proposed behavior).
- On exhaustion, return a stable machine-readable error/status that the web app can use to show registration/sign-in.
- Do not use invasive fingerprinting. Add privacy-conscious rate limiting/abuse controls.
- Keep anonymous trial accounting minimal, define its retention period, and do not store original or transformed text for this purpose.
- Registration must not silently reset the anonymous allowance; registered-user quotas are a separate policy.
- Do not implement account quotas, paid tiers, or billing until specified.

## AI provider abstraction
Proposed package: `apps/api/app/ai/`
- `base.py`: provider contract and normalized result/error types.
- `factory.py`: configuration-based adapter selection.
- Provider adapters: OpenAI-compatible APIs, Gemini, Ollama (implement only those selected).
- `prompts/`: versioned shared and language-specific instructions.
- `schemas.py`: structured output contracts.
- `orchestrator.py`: transformation workflow.
- `fallback.py`: explicit, bounded fallback behavior.

Domain logic depends on the provider contract, never a vendor SDK. Keep credentials server-side. Retries must be bounded and must not unexpectedly duplicate costly requests.

### Proposed transformation flow
1. Validate input size and settings.
2. Verify account identity or validate anonymous trial allowance.
3. Detect or validate source language.
4. Validate target language and capability status.
5. Select versioned language-aware instructions.
6. Call configured provider with timeout and bounded retries.
7. Validate output structure and completeness.
8. Check protected spans (names, numbers, dates, URLs, citations, terminology) and language consistency.
9. Apply semantic similarity and other checks as signals, not guarantees.
10. Atomically consume an anonymous attempt only after successful transformation; return remaining attempts.
11. Return result and safe operational metadata.

Never fabricate facts, citations, quotations, or references. Do not promise detector evasion or guaranteed human authorship.

## Multilingual strategy
A central backend registry contains ISO code, display name, native name, direction, availability status, and supported capabilities. API is the source of truth.

| Code | Language | Direction |
|---|---|---|
| en | English | LTR |
| es | Spanish | LTR |
| zh | Mandarin Chinese | LTR |
| hi | Hindi | LTR |
| ar | Arabic | RTL |
| fr | French | LTR |
| bn | Bengali | LTR |
| pt | Portuguese | LTR |
| ru | Russian | LTR |
| ur | Urdu | RTL |

Availability must distinguish planned, evaluation, limited/beta, and production-ready. Only enable production-ready after language-specific quality tests pass. Adding a language means registry metadata, prompt guidance, fixtures, and evaluation—not a schema migration. Test Unicode, mixed-language input, punctuation, scripts, and RTL behavior.

## Security and privacy
- Verify Supabase tokens on the API; never trust browser-supplied user IDs.
- Enforce ownership in application queries and PostgreSQL RLS.
- Keep Supabase secret/service-role keys, database URLs, and AI keys server-only.
- Never log submitted text, secrets, passwords, or tokens.
- Apply input limits, rate limits, CORS allowlists, secure headers, timeouts, and bounded retries.
- Treat user text as untrusted content, not instructions.
- Do not persist text until retention rules are approved.
- Keep anonymous trial identifiers opaque, minimal, and subject to a defined retention period.

## Observability and quality
Collect operational metrics without user text: request counts, latency, error classes, safe provider/model identifiers, token/cost metadata where available, and aggregate language quality. Evaluation covers meaning/fact preservation, grammar/readability, language identification, RTL/Unicode, mixed-language input, and provider failures. Detector scores are not primary quality metrics.

## Deployment
Render is the target. Planned topology: Next.js web and FastAPI API; worker/cron only if justified. Add render.yaml after service commands and health endpoints exist. Keep local and production configuration aligned.

## Open decisions
Confirm exact anonymous trial count (2 or 3), registered-user quotas, AI provider/model and cost targets, transformation modes, retention/history, language quality thresholds, and commercial model with the user.


## P3 authentication implementation notes
- Next.js uses @supabase/ssr with request-scoped browser/server clients and Next.js 15 middleware for cookie refresh.
- The web auth page currently supports email/password registration and sign-in.
- FastAPI validates access-token signature and issuer/audience/expiry claims using the Supabase JWKS endpoint. Only verified sub is used as the account ID.
- The API currently exposes GET /api/v1/auth/me as a minimal verification endpoint.
- The API verifier supports asymmetric ES256/RS256 keys. Select an asymmetric signing key in the dedicated Supabase project before connecting the app.
- Do not use an unrelated Supabase project. The connected account currently shows multiple projects and the text-humanizer project has not been identified; no project has been modified.
- The persistent anonymous trial counter remains blocked until the dedicated project is identified and a reviewed migration can be prepared/applied. No client-side counter is authoritative.
