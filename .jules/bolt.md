## 2024-07-08 - Payload Size Reduction for Search API
**Learning:** Returning unbounded search results from the API without applying the requested limit parameter results in bloated network payloads, slowing down client rendering and wasting bandwidth, especially for partial matches like autocomplete dropdowns.
**Action:** Always apply explicit limit logic in API routes on the server side before returning payloads, especially when query parameters indicate limits (e.g. `limit=5`).
