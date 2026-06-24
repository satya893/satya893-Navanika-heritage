## 2024-06-24 - Firestore Query Parallelization
**Learning:** Sequential `await` calls for independent Firestore queries (e.g., `getDocs` for products, orders, users) create a network waterfall effect, significantly slowing down page load times (especially in the admin dashboard).
**Action:** Always batch independent Firestore queries using `Promise.all` to reduce total network loading time to the duration of the longest query, rather than the sum of all queries.
