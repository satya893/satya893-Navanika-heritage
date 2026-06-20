## 2025-02-12 - Memoizing derived cart state
**Learning:** Duplicate `.reduce()` computations on the cart array during React renders can add up if not centrally memoized, especially across navigation and global layouts.
**Action:** When working with context-provided data arrays (like shopping carts), prefer memoizing derived scalar values (like counts or totals) inside the Context Provider itself using `useMemo` rather than computing them independently in consumer components. Add defensive nullish checks (`??`) to guard against uninitialized state values.
