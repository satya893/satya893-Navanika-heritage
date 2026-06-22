
## 2025-02-12 - Premature Memoization in Small Arrays
**Learning:** In React applications, using `useMemo` to memoize the reduction of a very small array (like a shopping cart, which typically has < 10 items) introduces overhead that outweighs the cost of the raw `.reduce()` computation. It represents a premature micro-optimization that violates the principle of measurable impact.
**Action:** Do not use `useMemo` for derived states calculated from consistently small arrays or trivial computations unless profiling indicates a genuine bottleneck. Ensure optimizations target high-impact operations like database queries, network requests, or large list rendering.
