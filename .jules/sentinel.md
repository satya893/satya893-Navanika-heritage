## 2024-06-29 - Missing Authorization on Admin Endpoint
**Vulnerability:** The `/api/admin/notify` endpoint lacked explicit authorization checks inside the route handler, allowing any authenticated user (or unauthenticated if middleware didn't catch it correctly) to send broadcast messages or admin alerts.
**Learning:** Next.js middleware only handles authentication checks; it does not reliably prevent privilege escalation if the route handler itself doesn't verify the user's role/permissions against the database or environment variables.
**Prevention:** Always verify authorization (e.g., checking `NEXT_PUBLIC_ADMIN_EMAILS` or a Firestore `role` field) explicitly inside admin or sensitive API route handlers after decoding the token, employing a fail-closed pattern.
