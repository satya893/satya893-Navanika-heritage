
## 2024-07-07 - Promise.all for Concurrent Firestore Queries
**Learning:** Sequential `await getDocs` calls in `fetchAdminData` and `fetchGiftCards` caused unnecessary waterfall network delays on the admin dashboard.
**Action:** Use `Promise.all` to fetch independent datasets concurrently from Firestore, halving/reducing network latency for fetching independent collections.
