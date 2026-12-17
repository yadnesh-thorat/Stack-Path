export interface InterviewTopic {
  id: number;
  category: string;
  title: string;
  summary: string;
  bullets: string[];
  devTip?: string;
}

export const INTERVIEW_TOPICS: InterviewTopic[] = [
  {
    "category": "Confusing Concepts (REST, GraphQL & More)",
    "title": "REST vs RESTful API \u2014 What's the difference?",
    "summary": "**REST** (Representational State Transfer) is the architectural style / set of 6 constraints (Stateless, Client-Server, Cacheable, Uniform Interface, Layered System, Code on Demand). **RESTful** is an API/web service that actually *follows* those REST constraints (using resource nouns like `/users/42` and HTTP verbs `GET`, `POST`, `PUT`, `DELETE`).",
    "bullets": [
      "Analogy: REST is the rulebook; a RESTful API is a player following the rulebook.",
      "RESTful URLs use nouns (`/api/orders/10`), NOT verbs (`/api/getOrderById`).",
      "Stateless: every request carries its own auth token (JWT) and doesn't rely on server RAM session."
    ],
    "devTip": "In interviews, mention HTTP status codes (`200`, `201 Created`, `400`, `401`, `404`, `500`) and idempotency (`GET`, `PUT`, `DELETE` are idempotent; `POST` is not).",
    "id": 1
  },
  {
    "category": "Confusing Concepts (REST, GraphQL & More)",
    "title": "REST vs GraphQL vs gRPC",
    "summary": "**REST** uses multiple endpoints (`/users`, `/orders`) returning fixed JSON shapes. **GraphQL** uses a single `/graphql` endpoint where the frontend asks for *exact* fields it needs (solving over-fetching & under-fetching). **gRPC** uses binary Protocol Buffers over HTTP/2 for ultra-fast microservice-to-microservice calls.",
    "bullets": [
      "REST: Best for public APIs, simple caching (HTTP GET), and standard CRUD apps.",
      "GraphQL: Best for complex UIs/mobile apps needing nested data in 1 round-trip.",
      "gRPC: Best for internal backend-to-backend low-latency communication."
    ],
    "devTip": "GraphQL trades HTTP caching simplicity for flexible client queries (watch out for N+1 resolver queries\u2014use DataLoader!).",
    "id": 2
  },
  {
    "category": "Confusing Concepts (REST, GraphQL & More)",
    "title": "Cookies vs Session vs JWT (Token Auth)",
    "summary": "**Session**: Server stores user state in RAM/Redis and sends a `session_id` inside an `HttpOnly` cookie (stateful, easy to revoke). **JWT**: Server signs a self-contained JSON token (`header.payload.signature`) with a secret key\u2014no DB lookup needed to verify, but harder to revoke before expiry.",
    "bullets": [
      "Store tokens in `HttpOnly; Secure; SameSite=Lax` cookies to prevent XSS theft.",
      "Never put sensitive secrets (passwords) inside a JWT payload\u2014it is Base64-encoded, NOT encrypted!"
    ],
    "devTip": "Use short-lived Access Tokens (15 min) + Refresh Tokens stored securely for production auth.",
    "id": 3
  },
  {
    "category": "Computer Networks & Networking (Dev POV)",
    "title": "TCP vs UDP \u2014 Why HTTP uses TCP and Video/Gaming uses UDP",
    "summary": "**TCP** is connection-oriented and reliable: it guarantees ordered delivery, retransmits lost packets, and uses a 3-way handshake (`SYN -> SYN-ACK -> ACK`). **UDP** is connectionless and fast: it fires packets without waiting for acknowledgments\u2014ideal for live video, voice calls, DNS, and multiplayer games where speed > 100% packet recovery.",
    "bullets": [
      "TCP: HTTP/HTTPS, PostgreSQL, SSH, Email (zero missing data allowed).",
      "UDP: Zoom/WebRTC video, DNS lookups, online gaming, HTTP/3 (QUIC)."
    ],
    "devTip": "Every new TCP connection costs 1 round-trip (3-way handshake) + TLS handshake\u2014that's why HTTP Keep-Alive and DB connection pooling matter!",
    "id": 4
  },
  {
    "category": "Computer Networks & Networking (Dev POV)",
    "title": "HTTP/1.1 vs HTTP/2 vs HTTP/3",
    "summary": "**HTTP/1.1** handles one request per TCP connection at a time (head-of-line blocking). **HTTP/2** adds multiplexing (many parallel requests over 1 TCP connection) + header compression. **HTTP/3** runs over QUIC (UDP) to eliminate TCP head-of-line blocking and speed up mobile handoffs.",
    "bullets": [
      "HTTP/2 multiplexing is why bundling everything into 1 giant JS file is less critical than in HTTP/1.1.",
      "HTTP/3 shines on lossy mobile/Wi-Fi networks."
    ],
    "devTip": "Browsers and CDNs (Cloudflare, Vercel) negotiate HTTP/2 and HTTP/3 automatically over HTTPS.",
    "id": 5
  },
  {
    "category": "Computer Networks & Networking (Dev POV)",
    "title": "HTTPS & TLS Handshake (How Encryption Works)",
    "summary": "HTTPS = HTTP + TLS encryption. During the TLS handshake, the server proves its identity with an SSL certificate, both sides use **asymmetric encryption** (public/private key) to agree on a shared session key, and then switch to fast **symmetric encryption** (AES) for all data.",
    "bullets": [
      "Prevents eavesdropping and Man-in-the-Middle (MITM) tampering.",
      "Asymmetric is slow (used only during handshake); symmetric is fast (used for body data)."
    ],
    "devTip": "Always terminate HTTPS at your load balancer/CDN and enforce HSTS in production.",
    "id": 6
  },
  {
    "category": "Computer Networks & Networking (Dev POV)",
    "title": "CORS (Cross-Origin Resource Sharing) & Preflight OPTIONS",
    "summary": "Browsers enforce the **Same-Origin Policy**\u2014blocking `http://localhost:3000` from reading `https://api.myapp.com` unless the server explicitly returns `Access-Control-Allow-Origin`. For non-simple requests (e.g. `POST` with `Content-Type: application/json` or `Authorization`), the browser first sends an `OPTIONS` preflight check.",
    "bullets": [
      "Origin = `scheme + domain + port` (different port = different origin!).",
      "CORS is a **browser** security check\u2014Postman and `curl` ignore CORS."
    ],
    "devTip": "Never set `Access-Control-Allow-Origin: *` together with `Access-Control-Allow-Credentials: true`.",
    "id": 7
  },
  {
    "category": "Computer Networks & Networking (Dev POV)",
    "title": "WebSockets vs Polling vs Server-Sent Events (SSE)",
    "summary": "**Short Polling**: Client asks every 2s ('new data?'). **SSE**: One-way real-time stream from Server -> Client over HTTP (great for AI chat streaming, notifications). **WebSockets**: Full-duplex two-way persistent connection (great for multiplayer, live collaborative editing, chat).",
    "bullets": [
      "SSE auto-reconnects and works over plain HTTP.",
      "WebSockets (`ws://` / `wss://`) allow both client and server to push messages anytime."
    ],
    "devTip": "For LLM streaming responses (like ChatGPT), **SSE** is simpler and more reliable than WebSockets.",
    "id": 8
  },
  {
    "category": "Computer Networks & Networking (Dev POV)",
    "title": "Common Ports, DNS Records & HTTP Status Codes",
    "summary": "Know the everyday developer ports (`80` HTTP, `443` HTTPS, `22` SSH, `5432` Postgres, `6379` Redis, `3000/5173` dev servers) and DNS records (`A` -> IPv4, `AAAA` -> IPv6, `CNAME` -> alias domain, `TXT` -> domain verification).",
    "bullets": [
      "2xx Success (`200 OK`, `201 Created`, `204 No Content`).",
      "3xx Redirect (`301 Permanent`, `302/307 Temporary`).",
      "4xx Client Error (`400 Bad Request`, `401 Unauth`, `403 Forbidden`, `404 Not Found`, `429 Rate Limited`).",
      "5xx Server Error (`500 Internal`, `502 Bad Gateway`, `503 Unavailable`, `504 Gateway Timeout`)."
    ],
    "devTip": "A `502 Bad Gateway` usually means Nginx/Load Balancer is up, but your backend Node/Python/Java process crashed or isn't listening.",
    "id": 9
  },
  {
    "category": "Operating Systems (OS) for Developers",
    "title": "Process vs Thread & Context Switching",
    "summary": "A **Process** is an isolated running program with its own virtual memory space (e.g., Chrome tab, Python worker). A **Thread** is a lightweight execution path *inside* a process sharing the same heap memory. **Context switching** between threads is much faster than between processes because memory mappings don't change.",
    "bullets": [
      "Process crash stays isolated; one thread crashing can bring down the entire process.",
      "Node.js uses a single main JS thread + libuv thread pool for I/O; Java uses OS threads (`ExecutorService`)."
    ],
    "devTip": "Use multiple processes (or worker pools) for CPU-heavy work, and async I/O or threads for network/DB waiting.",
    "id": 10
  },
  {
    "category": "Operating Systems (OS) for Developers",
    "title": "Deadlock, Race Conditions, Mutex & Semaphore",
    "summary": "A **Race Condition** happens when two threads read/write shared state concurrently and the result depends on timing. A **Mutex** (lock) allows only 1 thread into a critical section at a time. A **Semaphore** allows up to `N` threads (like a connection pool of 10). **Deadlock** occurs when Thread A holds Lock 1 waiting for Lock 2, and Thread B holds Lock 2 waiting for Lock 1.",
    "bullets": [
      "4 Coffman conditions for Deadlock: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.",
      "Prevent Deadlocks by always acquiring locks in a consistent global order (or using timeouts)."
    ],
    "devTip": "In databases, updating rows in consistent ID order avoids row-lock deadlocks.",
    "id": 11
  },
  {
    "category": "Operating Systems (OS) for Developers",
    "title": "Virtual Memory, Paging, Stack vs Heap",
    "summary": "OS gives every process **Virtual Memory** mapped to physical RAM pages via a Page Table (isolating processes from each other). Inside a process: **Stack** stores function call frames and local primitives (fast LIFO, auto-freed); **Heap** stores dynamically allocated objects/arrays (managed by Garbage Collector in Python/Java/JS).",
    "bullets": [
      "Infinite recursion overflows the **Stack** (`StackOverflowError` / `RecursionError`).",
      "Memory leaks (keeping unused references) fill the **Heap** (`OutOfMemoryError`)."
    ],
    "devTip": "Always clean up event listeners, timers, and DB connections so objects can be garbage-collected from the heap.",
    "id": 12
  },
  {
    "category": "Managerial Round Questions",
    "title": "How do you balance tight deadlines vs code quality / tech debt?",
    "summary": "Acknowledge business urgency first, then propose a pragmatic **MVP + Follow-up** plan: ship clean, tested core functionality on time, isolate shortcuts behind interfaces/TODO tickets, and schedule explicit cleanup in the next sprint.",
    "bullets": [
      "Never say 'I refuse to ship until it's 100% perfect' OR 'I just hack it and forget it.'",
      "Show you communicate trade-offs clearly to your PM/Manager before taking shortcuts."
    ],
    "devTip": "Frame it around risk: security, data integrity, and auth are non-negotiable; minor refactors can be ticketed.",
    "id": 13
  },
  {
    "category": "Managerial Round Questions",
    "title": "Tell me about a time you disagreed with a manager or senior developer.",
    "summary": "Use **Data + Empathy**: explain that you listened to their reasoning, backed your concern with concrete evidence (benchmarks, edge cases, or a small prototype), and aligned on the team's final decision.",
    "bullets": [
      "Focus on *what is right for the product*, never personal ego.",
      "Mention 'Disagree and commit': once the team decides, support the decision 100%."
    ],
    "devTip": "Avoid blaming anyone\u2014describe the technical trade-off objectively.",
    "id": 14
  },
  {
    "category": "Managerial Round Questions",
    "title": "What do you do if you break production or miss a commitment?",
    "summary": "**Own it immediately, mitigate impact first, then prevent recurrence.** Roll back or hotfix right away, notify stakeholders transparently with an ETA, and write a blameless post-mortem adding automated tests/alerts so that exact bug can never happen again.",
    "bullets": [
      "1. Mitigate (rollback / feature flag off).",
      "2. Communicate clearly (who is affected, current status).",
      "3. Fix root cause + add regression test / CI check."
    ],
    "devTip": "Managers value accountability and fast escalation far more than pretending nothing went wrong.",
    "id": 15
  },
  {
    "category": "Managerial Round Questions",
    "title": "How do you prioritize when 3 urgent tasks arrive at once?",
    "summary": "Assess **Impact \u00d7 Urgency**: production outages/security blockers come first, then unblocking teammates, then scheduled sprint features. Communicate with your manager to confirm priorities and reset expectations early.",
    "bullets": [
      "Check if anything is blocking other engineers or customers right now.",
      "Ask your manager: 'I have A, B, and C\u2014I plan to tackle A first and B next; does that align?'"
    ],
    "devTip": "Proactive communication turns chaos into clarity.",
    "id": 16
  },
  {
    "category": "Managerial Round Questions",
    "title": "How do you approach a codebase or technology you've never seen before?",
    "summary": "Start by reading the README, architecture diagram, and entry point (`main`/`App`), trace one end-to-end request flow, run existing tests, and make a small low-risk fix first to build confidence.",
    "bullets": [
      "Timebox struggling alone (e.g. 30\u201345 mins), then ask a teammate with specific context ('I tried X and Y, saw error Z')."
    ],
    "devTip": "Mention reading tests and logs\u2014it shows real-world engineering maturity.",
    "id": 17
  },
  {
    "category": "System Design & Architecture",
    "title": "What happens when you type `google.com` in your browser and press Enter?",
    "summary": "Browser checks cache, then **DNS** resolves `google.com` to an IP address.",
    "bullets": [
      "Browser opens a **TCP** connection and performs a **TLS** handshake (for HTTPS).",
      "Browser sends an **HTTP GET** request.",
      "Server processes it (maybe querying a DB/cache) and returns HTML/CSS/JS.",
      "Browser parses HTML/CSS, builds the DOM/CSSOM, executes JS, and paints the page."
    ],
    "devTip": "",
    "id": 18
  },
  {
    "category": "System Design & Architecture",
    "title": "What is DNS (Domain Name System)?",
    "summary": "The internet's phonebook\u2014translates human-readable domain names (`myapp.com`) into machine IP addresses (`142.250.x.x`).",
    "bullets": [],
    "devTip": "",
    "id": 19
  },
  {
    "category": "System Design & Architecture",
    "title": "What is a Load Balancer?",
    "summary": "A server/service sitting in front of multiple backend servers that distributes incoming traffic evenly so no single server gets overloaded, and routes around crashed servers.",
    "bullets": [],
    "devTip": "",
    "id": 20
  },
  {
    "category": "System Design & Architecture",
    "title": "What is Horizontal Scaling vs Vertical Scaling?",
    "summary": "**Vertical Scaling (Scale Up):** Upgrading one machine with more CPU/RAM (simpler, has a hardware limit).",
    "bullets": [
      "**Horizontal Scaling (Scale Out):** Adding more server machines behind a load balancer (handles massive traffic, requires stateless servers)."
    ],
    "devTip": "",
    "id": 21
  },
  {
    "category": "System Design & Architecture",
    "title": "Why should backend servers be \"Stateless\" for horizontal scaling?",
    "summary": "If user login state is stored in one server's RAM, the next request routed to Server B fails. Store session/shared state in a central DB or **Redis** (or use JWTs).",
    "bullets": [],
    "devTip": "",
    "id": 22
  },
  {
    "category": "System Design & Architecture",
    "title": "What is a CDN (Content Delivery Network)?",
    "summary": "A global network of edge servers (like Cloudflare or Vercel Edge) that caches static files (images, JS, CSS) close to users so pages load faster worldwide.",
    "bullets": [],
    "devTip": "",
    "id": 23
  },
  {
    "category": "System Design & Architecture",
    "title": "What is Caching and what are common cache strategies?",
    "summary": "Storing slow-to-compute or frequently read data in fast memory (Redis). **Cache-Aside:** Check cache first -> on miss, query DB -> save to cache -> return.",
    "bullets": [],
    "devTip": "",
    "id": 24
  },
  {
    "category": "System Design & Architecture",
    "title": "What is Cache Invalidation and TTL?",
    "summary": "When DB data updates, cached data becomes stale. **TTL (Time-To-Live)** automatically expires cached entries after N seconds (e.g., 60s), or you manually delete the cache key on update.",
    "bullets": [],
    "devTip": "",
    "id": 25
  },
  {
    "category": "System Design & Architecture",
    "title": "SQL vs NoSQL \u2014 when would you choose each?",
    "summary": "**SQL (PostgreSQL, MySQL):** Structured data, complex relationships/joins, strict ACID transactions (e-commerce, banking, SaaS).",
    "bullets": [
      "**NoSQL (MongoDB, Redis):** Flexible/unstructured schemas, ultra-fast key-value caching, or massive write throughput."
    ],
    "devTip": "",
    "id": 26
  },
  {
    "category": "System Design & Architecture",
    "title": "What is Database Indexing (and its trade-off)?",
    "summary": "An index is like a book's index\u2014it lets the DB find rows in O(log n) instead of scanning the entire table. Trade-off: faster `SELECT`s, slightly slower `INSERT`/`UPDATE`/`DELETE`s and extra disk space.",
    "bullets": [],
    "devTip": "",
    "id": 27
  },
  {
    "category": "System Design & Architecture",
    "title": "What is a Message Queue (e.g., RabbitMQ, SQS, BullMQ)?",
    "summary": "Decouples slow background work from the HTTP request. Instead of making the user wait 5 seconds for an email/PDF to generate, the API pushes a job onto a queue and responds `202 Accepted` immediately; a worker processes it asynchronously.",
    "bullets": [],
    "devTip": "",
    "id": 28
  },
  {
    "category": "System Design & Architecture",
    "title": "What is a Webhook?",
    "summary": "A \"reverse API\"\u2014instead of your app polling Stripe every 5 seconds (\"did they pay?\"), Stripe sends an HTTP `POST` request to your server's webhook URL as soon as payment succeeds.",
    "bullets": [],
    "devTip": "",
    "id": 29
  },
  {
    "category": "System Design & Architecture",
    "title": "What is API Versioning and why do it?",
    "summary": "Putting `/api/v1/users` in URLs so you can introduce breaking changes in `/api/v2/users` without breaking existing mobile apps or frontend clients.",
    "bullets": [],
    "devTip": "",
    "id": 30
  },
  {
    "category": "System Design & Architecture",
    "title": "What is Monolith vs Microservices?",
    "summary": "**Monolith:** One codebase/deployment for the whole app (best for startups and junior teams\u2014simple to debug and deploy).",
    "bullets": [
      "**Microservices:** Many small independent services communicating over HTTP/queues (great for huge teams, adds network/deployment complexity)."
    ],
    "devTip": "",
    "id": 31
  },
  {
    "category": "System Design & Architecture",
    "title": "How would you design a simple URL Shortener (like bit.ly)?",
    "summary": "`POST /shorten` takes `longUrl`, generates a short 6\u20137 char Base62 code, saves `(shortCode, longUrl)` in DB.",
    "bullets": [
      "`GET /:shortCode` looks up `longUrl` (cached in Redis) and returns `301/302 Redirect`."
    ],
    "devTip": "",
    "id": 32
  },
  {
    "category": "System Design & Architecture",
    "title": "How would you handle uploading large files (images/videos) in a web app?",
    "summary": "Don't route large files through your Node.js server\u2014generate a **Pre-signed Upload URL** (S3 / Supabase Storage) on the backend and let the browser upload directly to cloud storage.",
    "bullets": [],
    "devTip": "",
    "id": 33
  },
  {
    "category": "System Design & Architecture",
    "title": "What is Logging, Monitoring, and Health Checks (`/health`)?",
    "summary": "`/health` endpoint returns `200 OK` so load balancers know your server is alive.",
    "bullets": [
      "Monitoring/Error tracking (Sentry, Datadog) alerts you when production errors spike."
    ],
    "devTip": "",
    "id": 34
  },
  {
    "category": "System Design & Architecture",
    "title": "What is CAP Theorem (at a high level)?",
    "summary": "In a distributed database during a network partition (**P**), you must choose between **Consistency** (every read gets the latest write) or **Availability** (every request gets a response, possibly stale).",
    "bullets": [],
    "devTip": "",
    "id": 35
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is Docker and why do developers use it?",
    "summary": "Docker packages your app + its runtime + dependencies into a lightweight **Container** so it runs identically on your laptop, your teammate's machine, and production (\"works on my machine\" solved).",
    "bullets": [],
    "devTip": "",
    "id": 36
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is a `Dockerfile` vs Image vs Container?",
    "summary": "**`Dockerfile`:** The recipe/instructions to build an image.",
    "bullets": [
      "**Image:** A read-only template built from the Dockerfile.",
      "**Container:** A running instance of an image."
    ],
    "devTip": "",
    "id": 37
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is `docker-compose.yml`?",
    "summary": "A YAML file to start and connect multiple containers together with one command (`docker compose up`), e.g., your Node.js backend + PostgreSQL + Redis locally.",
    "bullets": [],
    "devTip": "",
    "id": 38
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is CI/CD?",
    "summary": "**CI (Continuous Integration):** Automatically running linters, type-checks, and unit tests whenever code is pushed or a PR is opened (e.g., GitHub Actions).",
    "bullets": [
      "**CD (Continuous Deployment):** Automatically deploying passing `main` branch builds to production."
    ],
    "devTip": "",
    "id": 39
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is a Reverse Proxy (e.g., Nginx)?",
    "summary": "A server sitting in front of your app that handles HTTPS/SSL termination, compression, rate limiting, and forwards traffic to your Node/Python app.",
    "bullets": [],
    "devTip": "",
    "id": 40
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is the difference between Unit, Integration, and E2E tests?",
    "summary": "**Unit Test:** Tests one small function/component in isolation (fast, mocked dependencies).",
    "bullets": [
      "**Integration Test:** Tests multiple parts working together (e.g., Express route + DB).",
      "**E2E (End-to-End) Test:** Simulates a real user clicking through the browser (Playwright/Cypress)."
    ],
    "devTip": "",
    "id": 41
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is Mocking in testing?",
    "summary": "Replacing real external dependencies (like payment APIs or email services) with fake controlled versions during tests so tests are fast, free, and deterministic.",
    "bullets": [],
    "devTip": "",
    "id": 42
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is TDD (Test-Driven Development)?",
    "summary": "Writing a failing test *before* writing the implementation code, then writing just enough code to pass it, then refactoring (Red \u2192 Green \u2192 Refactor).",
    "bullets": [],
    "devTip": "",
    "id": 43
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What are Linting (ESLint / Ruff) and Formatting (Prettier / Black)?",
    "summary": "**Linter:** Catches potential bugs and bad patterns (unused variables, missing hook deps).",
    "bullets": [
      "**Formatter:** Enforces consistent code style (indentation, quotes) automatically."
    ],
    "devTip": "",
    "id": 44
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is Semantic Versioning (`MAJOR.MINOR.PATCH`)?",
    "summary": "`MAJOR` (`2.0.0`): Breaking changes.",
    "bullets": [
      "`MINOR` (`1.3.0`): New backwards-compatible features.",
      "`PATCH` (`1.2.4`): Backwards-compatible bug fixes."
    ],
    "devTip": "",
    "id": 45
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "How do you debug a production bug you can't reproduce locally?",
    "summary": "Check structured logs and Sentry error stack traces, inspect the exact request payload/headers, check environment variable differences, and verify DB state/RLS policies.",
    "bullets": [],
    "devTip": "",
    "id": 46
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is Blue-Green or Rolling Deployment?",
    "summary": "Deploying the new version alongside the old version, verifying it's healthy, and gradually shifting traffic over\u2014enabling **zero-downtime** releases and instant rollbacks.",
    "bullets": [],
    "devTip": "",
    "id": 47
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is a `.env.example` file?",
    "summary": "A committed template listing required environment variable *keys* (`DATABASE_URL=`, `JWT_SECRET=`) without real values so teammates know what to configure locally.",
    "bullets": [],
    "devTip": "",
    "id": 48
  },
  {
    "category": "Deployment, Docker & Testing",
    "title": "What is \"Shift Left\" in software engineering?",
    "summary": "Catching bugs, security issues, and type errors as early as possible (in the IDE, pre-commit hooks, and CI) rather than discovering them in production. *(Use **STAR**: **S**ituation \u2192 **T**ask \u2192 **A**ction \u2192 **R**esult. Keep answers 1.5\u20132 minutes long and highlight **your** specific contribution.)*",
    "bullets": [],
    "devTip": "",
    "id": 49
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"Tell me about yourself.\"",
    "summary": "Keep it to 60 seconds: Your background/skills \u2192 1\u20132 projects you've built (React, Node, Supabase, Python) \u2192 why you're excited about this Junior Developer role.",
    "bullets": [],
    "devTip": "",
    "id": 50
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"Walk me through your favorite project.\"",
    "summary": "Explain: **What problem it solves** \u2192 **Tech stack & why you chose it** \u2192 **Architecture** (Frontend -> API/Supabase -> DB) \u2192 **1 interesting technical challenge you solved**.",
    "bullets": [],
    "devTip": "",
    "id": 51
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"What was the hardest bug you fixed?\"",
    "summary": "Describe the symptom, how you narrowed down the root cause (logs, DevTools, isolating variables), the fix, and what you learned to prevent it next time.",
    "bullets": [],
    "devTip": "",
    "id": 52
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"Tell me about a time you didn't know a technology and had to learn it fast.\"",
    "summary": "Show your learning process: reading official docs, building a small prototype, asking targeted questions, and shipping the feature.",
    "bullets": [],
    "devTip": "",
    "id": 53
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"How do you handle receiving critical feedback in a code review?\"",
    "summary": "Explain that you don't take it personally\u2014you ask clarifying questions if needed, appreciate learning better patterns, apply the feedback, and remember it for future PRs.",
    "bullets": [],
    "devTip": "",
    "id": 54
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"Describe a time you disagreed with a teammate or decision.\"",
    "summary": "Focus on listening to their perspective, backing your view with technical trade-offs (performance, readability, deadline), and committing to the team's final decision.",
    "bullets": [],
    "devTip": "",
    "id": 55
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"Tell me about a mistake you made and how you handled it.\"",
    "summary": "Own it honestly (no blaming others), explain how you fixed or mitigated it quickly, and what safeguard (test, validation, checklist) you added afterward.",
    "bullets": [],
    "devTip": "",
    "id": 56
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"How do you prioritize when you have multiple tasks or a tight deadline?\"",
    "summary": "Break work into MVP vs nice-to-haves, clarify priorities with your lead/PM early, and communicate blockers before the deadline\u2014not after.",
    "bullets": [],
    "devTip": "",
    "id": 57
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"What do you do when you're stuck on a problem?\"",
    "summary": "Explain your debugging loop: read the error carefully, reproduce minimally, check docs/logs, timebox solo debugging (e.g., 30\u201345 mins), then ask a teammate with what you already tried.",
    "bullets": [],
    "devTip": "",
    "id": 58
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"Why do you want to work at this company?\"",
    "summary": "Mention something specific about their product, engineering blog, tech stack, or mission\u2014show you researched them.",
    "bullets": [],
    "devTip": "",
    "id": 59
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"What are you currently learning?\"",
    "summary": "Mention your active focus (e.g., sharpening Python DSA, writing cleaner SQL/RLS policies, TypeScript, and testing).",
    "bullets": [],
    "devTip": "",
    "id": 60
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"How do you ensure the code you write is clean and maintainable?\"",
    "summary": "Small single-purpose functions, clear variable names, consistent formatting/linting, handling edge cases/errors, and writing tests.",
    "bullets": [],
    "devTip": "",
    "id": 61
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"Tell me about a trade-off you had to make in a project.\"",
    "summary": "Example: Choosing Supabase/managed auth to ship an MVP in 2 weeks instead of building custom auth from scratch, or choosing monolith over microservices.",
    "bullets": [],
    "devTip": "",
    "id": 62
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"How do you approach a feature request with unclear requirements?\"",
    "summary": "Ask clarifying questions upfront (edge cases, error states, expected UI/API contract) before writing code so you don't build the wrong thing.",
    "bullets": [],
    "devTip": "",
    "id": 63
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"What is your biggest strength as a developer?\"",
    "summary": "Pick one backed by a real example (e.g., fast learner, strong debugging persistence, user-focused full-stack thinking).",
    "bullets": [],
    "devTip": "",
    "id": 64
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"What is an area you're working to improve?\"",
    "summary": "Give a genuine, non-fatal weakness + what you're actively doing to improve it (e.g., \"I used to skip writing tests early, so now I practice writing integration tests for my API routes\").",
    "bullets": [],
    "devTip": "",
    "id": 65
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"Where do you see yourself in 2\u20133 years?\"",
    "summary": "Growing into a reliable mid-level/full-stack engineer who owns features end-to-end, mentors newer devs, and contributes to system design.",
    "bullets": [],
    "devTip": "",
    "id": 66
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "\"Do you have any questions for us?\" (Always ask 2\u20133!)",
    "summary": "Great questions to ask interviewers: ## Bonus: Junior Developer Question Bank \u2014 Computer Networks & Web (21 Q&A)",
    "bullets": [
      "*\"What does a typical first 90 days look like for a junior developer here?\"*",
      "*\"How does your team handle code reviews, testing, and deployments?\"*",
      "*\"What's the biggest technical challenge the team is working on right now?\"*"
    ],
    "devTip": "",
    "id": 67
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What happens when you enter a URL in your browser?",
    "summary": "Browser checks cache/DNS to resolve the domain name to an **IP address**.",
    "bullets": [
      "Browser opens a **TCP connection** (3-way handshake) and performs a **TLS handshake** (for HTTPS).",
      "Browser sends an **HTTP `GET` request** to the server.",
      "Server processes the request and returns an **HTTP response** (HTML/CSS/JS/JSON).",
      "Browser parses the HTML into the DOM, CSS into CSSOM, executes JS, and renders the page."
    ],
    "devTip": "",
    "id": 68
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is DNS?",
    "summary": "DNS (Domain Name System) is the \"phonebook of the internet\" that translates human-readable domain names (like `google.com`) into machine-readable IP addresses (like `142.250.190.46`).",
    "bullets": [],
    "devTip": "",
    "id": 69
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is an IP address?",
    "summary": "An IP (Internet Protocol) address is a unique numerical identifier assigned to each device connected to a network (e.g., IPv4 `192.168.1.1` or IPv6), used for addressing and routing packets.",
    "bullets": [],
    "devTip": "",
    "id": 70
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is the difference between HTTP and HTTPS?",
    "summary": "**HTTP**: Sends data in plain text over port 80; vulnerable to eavesdropping and tampering.",
    "bullets": [
      "**HTTPS**: HTTP over **TLS/SSL** encryption (port 443); encrypts data in transit, verifies server identity via certificates, and ensures data integrity."
    ],
    "devTip": "",
    "id": 71
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is TCP?",
    "summary": "TCP (Transmission Control Protocol) is a connection-oriented, reliable transport protocol that guarantees ordered, error-checked delivery of data packets with acknowledgments and retransmissions (used by HTTP, SSH, databases).",
    "bullets": [],
    "devTip": "",
    "id": 72
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is UDP?",
    "summary": "UDP (User Datagram Protocol) is a connectionless, lightweight transport protocol that sends packets without handshakes, ordering, or guaranteed delivery\u2014prioritizing low latency over reliability (used in video streaming, gaming, DNS).",
    "bullets": [],
    "devTip": "",
    "id": 73
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is the difference between TCP and UDP?",
    "summary": "**TCP**: Connection-oriented, reliable, ordered, slower due to overhead (3-way handshake, ACKs).",
    "bullets": [
      "**UDP**: Connectionless, unreliable (packets may drop/arrive out of order), faster with minimal overhead."
    ],
    "devTip": "",
    "id": 74
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is a three-way handshake?",
    "summary": "The process TCP uses to establish a reliable connection before sending data:",
    "bullets": [
      "**SYN**: Client sends a synchronize packet to the server.",
      "**SYN-ACK**: Server acknowledges and sends its own synchronize packet.",
      "**ACK**: Client acknowledges, and the connection is established."
    ],
    "devTip": "",
    "id": 75
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is an HTTP request and response?",
    "summary": "**HTTP Request**: Sent by the client; contains Method (`GET`/`POST`), URL/Path, Headers (`Authorization`, `Content-Type`), and optional Body.",
    "bullets": [
      "**HTTP Response**: Sent by the server; contains Status Code (`200`, `404`), Headers (`Set-Cookie`, `Cache-Control`), and Body (JSON/HTML)."
    ],
    "devTip": "",
    "id": 76
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What are HTTP methods?",
    "summary": "Standard actions on resources:",
    "bullets": [
      "**`GET`**: Retrieve data (safe, idempotent).",
      "**`POST`**: Create a new resource or submit data.",
      "**`PUT`**: Replace an existing resource completely (idempotent).",
      "**`PATCH`**: Partially update a resource.",
      "**`DELETE`**: Remove a resource (idempotent)."
    ],
    "devTip": "",
    "id": 77
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is a status code?",
    "summary": "A 3-digit number in an HTTP response indicating the result of the request: `2xx` (Success), `3xx` (Redirection), `4xx` (Client Error), `5xx` (Server Error).",
    "bullets": [],
    "devTip": "",
    "id": 78
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is client-server architecture?",
    "summary": "A computing model where **clients** (browsers, mobile apps) request services/data over a network, and centralized **servers** process business logic, access databases, and return responses.",
    "bullets": [],
    "devTip": "",
    "id": 79
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is CORS?",
    "summary": "CORS (Cross-Origin Resource Sharing) is an HTTP-header-based browser security policy that controls whether a web page at one origin (protocol + domain + port) can make requests to a different origin.",
    "bullets": [],
    "devTip": "",
    "id": 80
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is a load balancer?",
    "summary": "A load balancer sits in front of multiple backend servers and distributes incoming network traffic evenly across healthy servers (e.g., Round Robin, Least Connections) to prevent overload and ensure high availability.",
    "bullets": [],
    "devTip": "",
    "id": 81
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is horizontal scaling?",
    "summary": "Horizontal scaling (scaling out) means adding **more server instances** behind a load balancer to handle increased traffic. Easier to scale indefinitely and improves fault tolerance.",
    "bullets": [],
    "devTip": "",
    "id": 82
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is vertical scaling?",
    "summary": "Vertical scaling (scaling up) means upgrading an **existing server's hardware** (more CPU, RAM, SSD). Simpler to implement initially, but has a hardware ceiling and single point of failure.",
    "bullets": [],
    "devTip": "",
    "id": 83
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is caching?",
    "summary": "Caching stores frequently accessed data in a fast-access layer (like browser cache, CDN, or in-memory Redis) so repeated requests are served much faster without hitting the database or origin server every time.",
    "bullets": [],
    "devTip": "",
    "id": 84
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What are common cache eviction strategies?",
    "summary": "**LRU (Least Recently Used)**: Evicts the item not accessed for the longest time.",
    "bullets": [
      "**LFU (Least Frequently Used)**: Evicts the item accessed the fewest times.",
      "**FIFO (First In, First Out)**: Evicts the oldest inserted item.",
      "**TTL (Time To Live)**: Expires items automatically after a fixed duration."
    ],
    "devTip": "",
    "id": 85
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is polling?",
    "summary": "Polling is a technique where the client repeatedly sends HTTP requests to the server at fixed intervals (e.g., every 5 seconds) to check for new updates.",
    "bullets": [],
    "devTip": "",
    "id": 86
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is a webhook?",
    "summary": "A webhook is a \"reverse API\" (event-driven HTTP callback): instead of the client polling, the server sends an HTTP `POST` request to a pre-configured URL on your backend whenever an event occurs (e.g., Stripe notifying you of a completed payment).",
    "bullets": [],
    "devTip": "",
    "id": 87
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is a CDN?",
    "summary": "A CDN (Content Delivery Network) is a geographically distributed network of edge servers that caches static assets (images, CSS, JS, videos) close to users, reducing latency and offloading traffic from the origin server. ## Bonus: Junior Developer Question Bank \u2014 Docker, CI/CD & Testing (20 Q&A)",
    "bullets": [],
    "devTip": "",
    "id": 88
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is Docker?",
    "summary": "Docker is an open-source containerization platform that packages an application and all its dependencies (runtime, libraries, config) into a standardized unit called a container, ensuring it runs identically across development, testing, and production.",
    "bullets": [],
    "devTip": "",
    "id": 89
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is a Docker image?",
    "summary": "A Docker image is a lightweight, read-only template containing the application code, runtime, system libraries, and instructions needed to create a container. Built from a `Dockerfile`.",
    "bullets": [],
    "devTip": "",
    "id": 90
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is a Docker container?",
    "summary": "A Docker container is a live, isolated, runnable instance of a Docker image. Multiple containers can run from the same image simultaneously, sharing the host OS kernel.",
    "bullets": [],
    "devTip": "",
    "id": 91
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is the difference between a Docker image and container?",
    "summary": "An **image** is a static, immutable blueprint (like a class in OOP), whereas a **container** is a running instance of that image with a writable layer (like an object in OOP).",
    "bullets": [],
    "devTip": "",
    "id": 92
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is a Dockerfile?",
    "summary": "A `Dockerfile` is a plain text script containing step-by-step instructions (`FROM`, `WORKDIR`, `COPY`, `RUN`, `EXPOSE`, `CMD`) that Docker uses to build an image automatically.",
    "bullets": [],
    "devTip": "",
    "id": 93
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is Docker Compose?",
    "summary": "Docker Compose is a tool for defining and running multi-container Docker applications using a single `docker-compose.yml` file (e.g., spinning up your frontend, backend API, and PostgreSQL database together with `docker compose up`).",
    "bullets": [],
    "devTip": "",
    "id": 94
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "Why do developers use containerization?",
    "summary": "Eliminates environment mismatches (\"works on my machine\"), boots in seconds (unlike heavy VMs), simplifies horizontal scaling, and isolates dependencies per service.",
    "bullets": [],
    "devTip": "",
    "id": 95
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is CI/CD?",
    "summary": "CI/CD stands for **Continuous Integration** and **Continuous Delivery/Deployment**\u2014a set of automated practices that build, test, and deploy code changes reliably and frequently.",
    "bullets": [],
    "devTip": "",
    "id": 96
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is Continuous Integration?",
    "summary": "Continuous Integration (CI) is the practice of developers frequently merging code into a shared main branch, where automated builds and tests run on every push/PR to catch bugs early.",
    "bullets": [],
    "devTip": "",
    "id": 97
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is Continuous Deployment?",
    "summary": "Continuous Deployment (CD) automatically releases every code change that passes all automated CI tests directly to production without manual intervention.",
    "bullets": [],
    "devTip": "",
    "id": 98
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "How does a CI/CD pipeline work?",
    "summary": "Push/PR triggers pipeline $\\rightarrow$ install dependencies & lint $\\rightarrow$ build app $\\rightarrow$ run unit/integration tests $\\rightarrow$ build Docker image/artifact $\\rightarrow$ deploy to staging/production.",
    "bullets": [],
    "devTip": "",
    "id": 99
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is GitHub Actions?",
    "summary": "GitHub Actions is GitHub's built-in CI/CD platform that lets you automate build, test, and deployment workflows using YAML files inside `.github/workflows/`.",
    "bullets": [],
    "devTip": "",
    "id": 100
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is the difference between unit testing and integration testing?",
    "summary": "**Unit testing**: Tests a single function, class, or component in isolation (mocking external dependencies).",
    "bullets": [
      "**Integration testing**: Tests how multiple modules or layers work together (e.g., testing a REST endpoint hitting a database)."
    ],
    "devTip": "",
    "id": 101
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is system testing?",
    "summary": "System testing evaluates the complete, integrated application end-to-end against business and functional requirements in a production-like environment.",
    "bullets": [],
    "devTip": "",
    "id": 102
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is regression testing?",
    "summary": "Regression testing re-runs existing test suites after code changes or bug fixes to ensure new updates have not broken previously working features.",
    "bullets": [],
    "devTip": "",
    "id": 103
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is manual testing vs automation testing?",
    "summary": "**Manual testing**: Human executes test cases manually\u2014good for exploratory and UI/UX testing.",
    "bullets": [
      "**Automation testing**: Scripts/frameworks (JUnit, Jest, Playwright) execute repeatable tests automatically on every commit."
    ],
    "devTip": "",
    "id": 104
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is JUnit?",
    "summary": "JUnit (JUnit 5) is the most widely used unit testing framework for Java, providing annotations like `@Test`, `@BeforeEach`, and assertions (`assertEquals`, `assertThrows`).",
    "bullets": [],
    "devTip": "",
    "id": 105
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is Jest?",
    "summary": "Jest is a popular JavaScript/TypeScript testing framework (often paired with React Testing Library) that includes a test runner, assertion library, and mocking utilities.",
    "bullets": [],
    "devTip": "",
    "id": 106
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is debugging?",
    "summary": "Debugging is the systematic process of identifying, isolating, and fixing defects in code\u2014using browser DevTools, IDE breakpoints, stack traces, and structured logging.",
    "bullets": [],
    "devTip": "",
    "id": 107
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What is the difference between a bug, error and exception?",
    "summary": "## Bonus: Junior Developer Question Bank \u2014 Resume & Project-Based Questions (20 Q&A)",
    "bullets": [
      "**Bug**: A flaw in code logic causing incorrect behavior.",
      "**Error**: A serious system-level problem (e.g., `OutOfMemoryError`) usually not recoverable.",
      "**Exception**: An abnormal runtime condition (e.g., `NullPointerException`) that can be caught and handled with `try-catch`."
    ],
    "devTip": "",
    "id": 108
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "Tell me about yourself.",
    "summary": "\"I'm a recent [degree/branch] graduate and junior full-stack/frontend developer with hands-on internship experience at Terrasun Technologies. I've built production-style applications using React, JavaScript, Node.js/Spring Boot, and SQL, as well as AI-powered projects like SprintX AI and blockchain-backed Notarix.\"",
    "bullets": [],
    "devTip": "",
    "id": 109
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "Explain your internship experience at Terrasun Technologies.",
    "summary": "\"At Terrasun Technologies, I worked as a [role title] intern for [duration]. I contributed to [product/module] using [tech stack], collaborating in an Agile workflow, building and testing REST APIs/UI components, and improving [performance/reliability metric].\"",
    "bullets": [],
    "devTip": "",
    "id": 110
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What responsibilities did you handle during your internship?",
    "summary": "Implemented frontend components and backend REST endpoints, fixed bugs, wrote tests, participated in Git PR reviews, and helped optimize database queries/API performance.",
    "bullets": [],
    "devTip": "",
    "id": 111
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "Explain one REST API you developed.",
    "summary": "\"I built a `[HTTP Method] /api/[resource]` endpoint in [Spring Boot / Express]. It validates the request payload, applies business rules in the Service layer, queries/persists via [JPA/Mongoose/SQL], and returns proper HTTP status codes with structured JSON.\"",
    "bullets": [],
    "devTip": "",
    "id": 112
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "How did you improve backend performance?",
    "summary": "Identified slow endpoints via logs/profiling, then added database indexes, pagination, N+1 query fixes, or caching\u2014reducing response time from `[X ms]` to `[Y ms]`.",
    "bullets": [],
    "devTip": "",
    "id": 113
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "Explain the architecture of your Notarix project.",
    "summary": "Notarix is a document verification platform: the frontend lets users upload a document, computes its cryptographic hash, and stores the hash + timestamp metadata on the blockchain (smart contract), while keeping the actual file off-chain for privacy and low gas cost.",
    "bullets": [],
    "devTip": "",
    "id": 114
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "How does blockchain-based document verification work in your project?",
    "summary": "Instead of storing the entire file on-chain, a unique cryptographic hash (digital fingerprint) is stored immutably on the blockchain. Anyone can later re-upload the document, recompute its hash, and verify against the smart contract whether it is authentic and untampered.",
    "bullets": [],
    "devTip": "",
    "id": 115
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "How do you generate and compare document hashes?",
    "summary": "Pass the uploaded file's bytes through a deterministic cryptographic hash function like **SHA-256** (Web Crypto API or Node `crypto`) to produce a 64-character hex digest, then compare it against the stored on-chain hash.",
    "bullets": [],
    "devTip": "",
    "id": 116
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "Explain your SprintX AI project architecture.",
    "summary": "SprintX AI has a React frontend, backend API, and LLM integration. Users upload an SRS document; the backend extracts text, sends structured prompts to the LLM API, validates the JSON output into epics/stories/tasks, and persists them in the database.",
    "bullets": [],
    "devTip": "",
    "id": 117
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "How do you convert an uploaded SRS document into structured requirements?",
    "summary": "Parse the uploaded PDF/DOCX into raw text (chunking if needed), then send it with a strict system prompt and output schema to the LLM to extract functional/non-functional requirements, user stories, and acceptance criteria into JSON.",
    "bullets": [],
    "devTip": "",
    "id": 118
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "How did you ensure structured AI output?",
    "summary": "Enabled JSON Mode / Structured Outputs in the LLM API, provided a clear JSON schema + few-shot example in the prompt, and validated responses on the backend (Zod/Pydantic/DTO) with retry/fallback handling.",
    "bullets": [],
    "devTip": "",
    "id": 119
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "Which database did you use and why?",
    "summary": "**PostgreSQL/MySQL**: Chosen when data had clear relational structure, joins, and ACID transaction needs.",
    "bullets": [
      "**MongoDB**: Chosen when data (like nested AI requirement trees) had dynamic, evolving JSON schemas."
    ],
    "devTip": "",
    "id": 120
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What challenges did you face in your projects?",
    "summary": "Use **Situation \u2192 Problem \u2192 Solution**: e.g., inconsistent LLM JSON formatting, CORS/JWT auth issues, or slow file hashing/API timeouts\u2014explain how you diagnosed and fixed it.",
    "bullets": [],
    "devTip": "",
    "id": 121
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "How did you debug a difficult issue?",
    "summary": "Reproduced consistently $\\rightarrow$ isolated frontend vs network vs backend via DevTools & server logs $\\rightarrow$ inspected payload & DB state $\\rightarrow$ fixed root cause $\\rightarrow$ added regression check.",
    "bullets": [],
    "devTip": "",
    "id": 122
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "How do frontend and backend communicate in your projects?",
    "summary": "Over HTTPS using RESTful JSON APIs (`fetch`/`axios`) with `Content-Type: application/json` and `Authorization: Bearer <JWT>` headers.",
    "bullets": [],
    "devTip": "",
    "id": 123
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "How do you manage authentication?",
    "summary": "Hash passwords with `bcrypt`, issue signed JWTs on login, send them via `Authorization` header or `HttpOnly` cookie, and validate them in backend auth middleware/filter.",
    "bullets": [],
    "devTip": "",
    "id": 124
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "How do you handle API errors?",
    "summary": "Centralized global error-handling middleware on the backend returning clean `{ message, statusCode }` JSON, paired with `try/catch` and user-friendly error/loading states on the frontend.",
    "bullets": [],
    "devTip": "",
    "id": 125
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "What would you improve in your existing projects?",
    "summary": "Add comprehensive automated unit/integration tests, rate limiting, Redis caching, stricter validation, and automated CI/CD deployment.",
    "bullets": [],
    "devTip": "",
    "id": 126
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "Why should we hire you as a junior developer?",
    "summary": "Strong foundation across frontend, backend, and databases, backed by real internship experience and end-to-end projects, fast learner, and ownership mindset.",
    "bullets": [],
    "devTip": "",
    "id": 127
  },
  {
    "category": "Behavioral & STAR Method",
    "title": "Where do you see yourself in the next three years?",
    "summary": "Growing into a strong mid-level software engineer who can independently design scalable features, write well-tested production systems, mentor juniors, and contribute to architecture decisions.",
    "bullets": [],
    "devTip": "",
    "id": 128
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Validation vs Verification",
    "summary": "**Rule:** Verification = *\"Are we building the product right?\"* | Validation = *\"Are we building the right product?\"*",
    "bullets": [],
    "devTip": "",
    "id": 129
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Unit Testing vs Integration Testing vs E2E Testing",
    "summary": "",
    "bullets": [
      "**Unit Test:** Tests one function/component in isolation (mocking DB/APIs). Fast.",
      "**Integration Test:** Tests multiple modules working together (e.g., Express route + real test DB).",
      "**End-to-End (E2E) Test:** Simulates a real user clicking through the browser from login to checkout (Playwright/Cypress). Slowest."
    ],
    "devTip": "",
    "id": 130
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Smoke Testing vs Sanity Testing",
    "summary": "",
    "bullets": [
      "**Smoke Testing:** Broad, shallow check after a new build (\"Does the app even boot and load the home page?\").",
      "**Sanity Testing:** Narrow, deep check after a specific bug fix (\"Did fixing the login bug break password reset?\")."
    ],
    "devTip": "",
    "id": 131
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Black-Box Testing vs White-Box Testing",
    "summary": "",
    "bullets": [
      "**Black-Box:** Tester doesn't see the code\u2014only tests inputs and outputs (QA / E2E).",
      "**White-Box:** Tester knows the internal code paths, branches, and loops (Unit tests / code coverage)."
    ],
    "devTip": "",
    "id": 132
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Error vs Exception vs Bug",
    "summary": "",
    "bullets": [
      "**Error:** Serious system-level problem you usually can't recover from (e.g., Out of Memory, SyntaxError).",
      "**Exception:** Runtime issue your code *can* catch and handle gracefully with `try/catch` (e.g., `FileNotFoundError`, network timeout).",
      "**Bug:** A mistake in your logic causing wrong behavior without necessarily crashing."
    ],
    "devTip": "",
    "id": 133
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Compiled vs Interpreted Languages",
    "summary": "",
    "bullets": [
      "**Compiled (C++, Rust, Go):** Entire code is translated to machine code *before* running (faster execution).",
      "**Interpreted (Python, JS):** Executed line-by-line (or JIT-compiled at runtime) without a separate manual compile step."
    ],
    "devTip": "",
    "id": 134
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Synchronous vs Asynchronous",
    "summary": "",
    "bullets": [
      "**Synchronous:** Tasks run one after another; each waits for the previous one to finish.",
      "**Asynchronous:** Start a slow task (API/DB call) and continue doing other work while waiting for the result."
    ],
    "devTip": "",
    "id": 135
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Concurrency vs Parallelism",
    "summary": "",
    "bullets": [
      "**Concurrency:** Dealing with many tasks at once by switching between them (1 chef chopping veggies while soup boils).",
      "**Parallelism:** Executing multiple tasks at the **exact same instant** on multiple CPU cores (2 chefs cooking 2 dishes simultaneously)."
    ],
    "devTip": "",
    "id": 136
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Process vs Thread",
    "summary": "",
    "bullets": [
      "**Process:** An independent running program with its own isolated memory space (heavyweight).",
      "**Thread:** A lightweight unit of execution *inside* a process that shares memory with other threads in that process."
    ],
    "devTip": "",
    "id": 137
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Library vs Framework",
    "summary": "**Rule:** *You* call a **Library**; a **Framework** calls *you* (Inversion of Control).",
    "bullets": [
      "**Library (Lodash, Axios, React):** You import functions and decide when to call them.",
      "**Framework (Next.js, Django, Angular):** Defines the structure/lifecycle and invokes your code at specific hooks.",
      "## 2. Web, APIs & Security"
    ],
    "devTip": "",
    "id": 138
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Authentication (`AuthN`) vs Authorization (`AuthZ`)",
    "summary": "",
    "bullets": [
      "**Authentication (401):** *\"Who are you?\"* (Logging in with password/JWT/OAuth).",
      "**Authorization (403):** *\"What are you allowed to do?\"* (Checking if user is `admin` or owns that row via RLS)."
    ],
    "devTip": "",
    "id": 139
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "`401 Unauthorized` vs `403 Forbidden`",
    "summary": "",
    "bullets": [
      "**`401`:** You are **not logged in** (missing or invalid token).",
      "**`403`:** We know who you are (valid token), but you **don't have permission** for this resource."
    ],
    "devTip": "",
    "id": 140
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Encryption vs Hashing vs Encoding",
    "summary": "",
    "bullets": [],
    "devTip": "",
    "id": 141
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "`PUT` vs `PATCH`",
    "summary": "",
    "bullets": [
      "**`PUT`:** Replaces the **entire** resource (missing fields get overwritten/cleared).",
      "**`PATCH`:** Updates **only the specified fields** partially (e.g., changing just `email`)."
    ],
    "devTip": "",
    "id": 142
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "`GET` vs `POST`",
    "summary": "",
    "bullets": [
      "**`GET`:** Reads data; parameters are in the URL; cacheable & idempotent; no request body.",
      "**`POST`:** Creates/submits data; payload is in the request body; not idempotent."
    ],
    "devTip": "",
    "id": 143
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "`req.params` vs `req.query` vs `req.body`",
    "summary": "",
    "bullets": [
      "`req.params`: Path variables (`/users/42` -> `42`).",
      "`req.query`: Query string (`/users?role=admin` -> `'admin'`).",
      "`req.body`: JSON/form data sent in `POST`/`PUT`/`PATCH` body."
    ],
    "devTip": "",
    "id": 144
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Session-Based Auth vs JWT (Token-Based) Auth",
    "summary": "",
    "bullets": [
      "**Sessions:** Stateful\u2014server stores session ID in DB/Redis; easy to log out/revoke immediately.",
      "**JWT:** Stateless\u2014user data is signed inside the token itself; no DB lookup needed per request, harder to revoke early."
    ],
    "devTip": "",
    "id": 145
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "XSS vs CSRF",
    "summary": "",
    "bullets": [
      "**XSS (Cross-Site Scripting):** Attacker injects malicious `<script>` into your site to steal data/tokens.",
      "**CSRF (Cross-Site Request Forgery):** Malicious site tricks your logged-in browser into sending an unwanted request using your cookies."
    ],
    "devTip": "",
    "id": 146
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "`localStorage` vs `sessionStorage` vs `Cookies`",
    "summary": "",
    "bullets": [
      "`localStorage`: ~5\u201310MB, stays forever until cleared, readable by JS.",
      "`sessionStorage`: ~5MB, cleared when browser tab closes, readable by JS.",
      "`Cookies`: ~4KB, auto-sent on HTTP requests; supports `HttpOnly` (hidden from JS, safer for auth)."
    ],
    "devTip": "",
    "id": 147
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "HTTP vs HTTPS",
    "summary": "",
    "bullets": [
      "**HTTP:** Plain-text traffic (anyone on Wi-Fi can read/modify it).",
      "**HTTPS:** HTTP encrypted with **TLS/SSL** (confidentiality + integrity + server identity)."
    ],
    "devTip": "",
    "id": 148
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "Input Validation vs Input Sanitization",
    "summary": "## 3. JavaScript, TypeScript & React",
    "bullets": [
      "**Validation:** Rejecting bad input (`\"abc\"` is not a valid email -> return `400`).",
      "**Sanitization:** Cleaning dangerous parts out of input (stripping `<script>` tags from HTML)."
    ],
    "devTip": "",
    "id": 149
  },
  {
    "category": "Confusing Concepts (Look Similar, But Different)",
    "title": "`==` vs `===` (JavaScript)",
    "summary": "",
    "bullets": [
      "`==`: Compares value **after type coercion** (`\"5\" == 5` is `true`, `0 == false` is `true`).",
      "`===`: Compares **value AND type** without coercion (`\"5\" === 5` is `false`)."
    ],
    "devTip": "",
    "id": 150
  }
];
