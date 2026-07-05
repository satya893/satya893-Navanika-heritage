## 2024-05-30 - [Optimize Admin Dashboard Data Fetching]
**Learning:** Sequential, independent database queries (`getDocs`) in admin dashboards create unnecessary network bottlenecks, especially when fetching multiple collections (orders, products, users, gift cards, coupons) on mount.
**Action:** Always use `Promise.all()` to batch independent `getDocs` calls when fetching multiple datasets on component initialization to significantly reduce load times.
