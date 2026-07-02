## 2024-07-02 - Search API Payload Reduction
**Learning:** In Next.js API routes that perform in-memory filtering (e.g., text/price matching after fetching from Firestore), limit parameters must be applied using `.slice(0, limit)` on the final result array to effectively reduce the response payload size.
**Action:** When adding query limits to endpoints with in-memory filtering, always apply `.slice(0, limit)` as the very last step before returning the response, and only apply it when explicitly provided to avoid unintended truncation of results.
