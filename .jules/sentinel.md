## 2026-06-28 - Missing Authorization in Admin API Route

**Vulnerability:** Privilege Escalation/Missing Authorization in `/api/admin/notify/route.ts`
**Learning:** The route relies entirely on `middleware.ts` for protection. However, `middleware.ts` only verifies that a valid token exists (Authentication), not that the token belongs to an admin (Authorization). Any authenticated user could potentially make requests to this endpoint. Admin routes must explicitly verify authorization inside the route handler by checking the user's decoded token email against allowed admin emails (e.g., `NEXT_PUBLIC_ADMIN_EMAILS`).
**Prevention:** Always verify authorization explicitly within admin API routes by decoding the token and checking roles/emails, rather than trusting middleware authentication alone. Use a fail-closed security pattern.
