## 2025-02-24 - Missing Authorization on Admin Endpoints
**Vulnerability:** The `/api/admin/notify` endpoint lacked explicit authorization checks, trusting the authentication handled by `middleware.ts`. This allowed any authenticated user to potentially send admin notifications and broadcasts.
**Learning:** In Next.js with this project's setup, `middleware.ts` only verifies authentication (token validity). Authorization (role checking, e.g., 'admin' via `NEXT_PUBLIC_ADMIN_EMAILS`) must be explicitly handled inside the specific API route handlers.
**Prevention:** Always verify authorization explicitly inside the route handler by decoding the auth token and checking the user's role/email against the expected admin credentials, as `middleware.ts` only provides authentication.
