# Supabase Auth setup

This repository uses Supabase Auth with email/password sign-up and sign-in. The Next.js app stores sessions in Supabase SSR cookies. FastAPI verifies access tokens against the project's published JWKS; it does not trust a browser-supplied user ID.

## Before running the auth flow

1. Select or create the dedicated Supabase project for this text-humanizer application. Do not reuse another app's project without explicitly confirming it.
2. In the Supabase Dashboard, open Authentication → URL Configuration.
3. Set the Site URL to the local web URL during development, then to the deployed web URL for production.
4. Add local and deployed web origins to allowed redirect URLs. Sign-up redirects to / after email confirmation.
5. In Authentication → Providers → Email, decide whether email confirmation is required. The UI handles the confirmation-required response.
6. Use an asymmetric JWT signing key supported by the API verifier (ES256 or RS256). Do not use legacy shared-secret HS256 signing mode with this verifier.

## Environment variables

Web (apps/web/.env.local):
- NEXT_PUBLIC_SUPABASE_URL: project URL.
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: publishable key only. It is intentionally public and safe for browser use.

API (apps/api/.env):
- SUPABASE_URL: same project URL. Used to discover the project's JWKS endpoint and validate issuer.

Never place a Supabase secret/service-role key in a NEXT_PUBLIC_ variable. The current authentication implementation does not need a service-role key or direct database connection.

## Verification

- Open /auth, create an account, and complete email confirmation if enabled.
- Sign in and inspect that Supabase SSR session cookies are set.
- Call GET /api/v1/auth/me with the current access token as Authorization: Bearer <access-token>; it should return the verified account ID and email.
- Call the endpoint without a token; it should return 401.
- Confirm invalid and expired tokens are rejected.

## Not yet included

The authenticated API route is an identity verification foundation, not a complete account profile system. Password reset, email change, social login, account deletion, and profile management are not included yet.

The anonymous-trial counter and its atomic PostgreSQL persistence are not enabled by this phase. They require a dedicated project choice and a reviewed database migration. Do not count transformations in local storage or trust a client-provided count.
