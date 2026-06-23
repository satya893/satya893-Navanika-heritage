
## 2024-06-23 - Search Filtering Performance
**Learning:** In routes that mix database-level queries with in-memory filtering (like full-text search and complex price ranges on `/api/search`), applying explicit array slice limits (`.slice(0, limit)`) *after* the in-memory filter reduces network payload bloat substantially without breaking the filter logic. Attempting to use `productsQuery.limit()` in Firestore beforehand causes broken/incorrect results because the subset sent to memory may not match the required filters.
**Action:** Always verify if a dataset undergoes in-memory post-processing before applying pagination/limits. If so, limit the finalized array before `NextResponse.json` serialization, rather than purely in the database query.
