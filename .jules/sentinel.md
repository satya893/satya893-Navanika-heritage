## 2024-06-20 - Unauthenticated Admin Endpoint
**Vulnerability:** The `/api/admin/notify/route.ts` endpoint allowed any user to trigger broadcast and targeted notifications because it lacked authentication and authorization checks.
**Learning:** Next.js route handlers (`route.ts`) are completely exposed unless explicitly protected by `middleware.ts` or by manual token validation inside the handler. `middleware.ts` only authenticates; it does not authorize.
**Prevention:** Always extract and decode the authentication token in sensitive API routes, and explicitly check the user's decoded properties (like `email` against an allowlist) to authorize the action before processing the request.
