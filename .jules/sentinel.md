
## 2024-06-26 - Authorization Bypass in Admin Endpoints
**Vulnerability:** The `/api/admin/notify` endpoint lacked explicit authorization checks, allowing any authenticated user to trigger admin actions, including broadcasting notifications to all users.
**Learning:** `middleware.ts` only provided authentication for API routes, not role-based authorization. Admin endpoints must verify authorization explicitly inside the route handler by decoding the auth token and checking the user's email against `NEXT_PUBLIC_ADMIN_EMAILS`, avoiding privilege escalation vulnerabilities.
**Prevention:** Always verify both authentication and role-based authorization inside sensitive route handlers, extracting the token and checking privileges explicitly rather than relying solely on middleware.
