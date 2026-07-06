## 2024-05-24 - Firestore Sequential Queries Network Waterfall
**Learning:** Sequential `getDocs` calls in `src/app/admin/page.tsx` (`fetchAdminData` and `fetchGiftCards`) caused a network waterfall where each request waited for the previous one to complete, severely slowing down dashboard load time.
**Action:** Use `Promise.all()` to fire independent Firestore `getDocs` queries concurrently.
