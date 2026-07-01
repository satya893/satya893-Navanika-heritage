## 2024-07-01 - Sequential Network Requests

**Learning:** Sequential network requests to independent Firestore collections cause N+1 network delay, significantly slowing down the total load time of the dashboard components.
**Action:** Always batch independent asynchronous fetch operations (like multiple `getDocs` calls) using `Promise.all()` to run them concurrently and reduce total waiting time.
