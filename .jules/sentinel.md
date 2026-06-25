
## 2025-02-18 - Missing Admin Authorization on API Endpoint
**Vulnerability:** The `/api/admin/notify` endpoint lacked an explicit server-side authorization check, relying solely on `middleware.ts` for authentication. This allowed any authenticated user to send broadcasts or alerts.
**Learning:** `middleware.ts` in Next.js is primarily used for authentication (verifying identity) but does not inherently provide authorization (verifying permissions), especially for specific admin routes unless explicitly configured.
**Prevention:** Always verify authorization explicitly inside the route handler by decoding the auth token and checking the user's email against `NEXT_PUBLIC_ADMIN_EMAILS` (or equivalent) for admin-only endpoints.
