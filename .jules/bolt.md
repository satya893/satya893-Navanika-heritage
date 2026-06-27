## 2026-06-27 - Batched Firestore Queries via Promise.all
**Learning:** Sequential `await getDocs` calls during page loads (especially in admin dashboards fetching multiple unrelated collections like users, orders, and products) cause significant network bottlenecks by creating an unnecessary "waterfall" effect.
**Action:** Always wrap independent data fetching operations in `Promise.all()` to execute them concurrently, reducing overall load time.
