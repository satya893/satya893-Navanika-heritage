
## 2024-06-19 - Memoize Global Context Derived State
**Learning:** In React applications utilizing a global Context provider (`AppContext`), derived state like `cartCount` that requires iterating over an array (e.g., `cart.reduce`) can cause redundant calculations on every render across multiple components (like `GlobalLayout` and `MobileBottomNav`) if not memoized within the context.
**Action:** When a global context holds a collection, compute and expose derived values (e.g., counts, totals) directly from the context provider using `useMemo` to prevent unnecessary recalculations in consumer components.
