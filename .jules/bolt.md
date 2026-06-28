## 2024-06-28 - Missing Search Pagination/Limits
**Learning:** In-memory filtering and lack of default query limits can cause API response payload sizes to scale infinitely with inventory growth, unnecessarily fetching and sending data the client only intends to slice (e.g. `data.slice(0, 5)` for suggestions).
**Action:** Always parse a limit parameter when doing unbounded queries and slice the response payload on the server-side to minimize network bottleneck and client-side processing, specifically `.slice(0, limit)` on final arrays to match client expectations without breaking changes.
