
## 2024-06-24 - Missing Authorization on Admin API Endpoint
**Vulnerability:** The `/api/admin/notify` endpoint was missing explicit role-based authorization checks, leading to a potential privilege escalation vulnerability where any authenticated user could send broadcast or targeted notifications.
**Learning:** `middleware.ts` only provides basic authentication (ensuring a token exists and is valid) but does not verify roles or admin privileges. Relying solely on `middleware.ts` for admin endpoints leaves them vulnerable to abuse by standard authenticated users.
**Prevention:** Admin endpoints must explicitly verify authorization inside the route handler by decoding the auth token and checking the user's email against `NEXT_PUBLIC_ADMIN_EMAILS` (or equivalent) to ensure strict role-based access control.
