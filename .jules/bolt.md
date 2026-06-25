## 2024-06-25 - Parallelize Firestore Read Operations in Admin Dashboard
**Learning:** Sequential calls to `getDocs` when fetching independent collections (e.g., users, orders, products, gift cards) cause network bottlenecks and unnecessarily increase client loading times.
**Action:** Always use `Promise.all()` to run independent Firestore queries concurrently to optimize client-side loading performance, especially in administrative or dashboard views where multiple data sets are fetched simultaneously.
