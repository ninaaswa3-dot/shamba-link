# Modern Software Engineering Practices & Containers

This module covers containerization, API protocol selections, automated testing structures, and advanced command-line tools. These practices ensure application portability, service communication efficiency, code quality, and operating system observability.

---

## 🐳 1. Containers & Microservices (Docker & Compose)

Containerization guarantees that application runtime environments remain consistent from local development environments to staging and production cloud servers.

### 💡 Dockerfile Best Practices
1. **Multi-Stage Builds**: Separate build-time dependencies from production runtimes to minimize final image size and reduce the security attack surface:
   ```dockerfile
   # Stage 1: Build Environment
   FROM node:20-alpine AS builder
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build

   # Stage 2: Runtime Environment
   FROM node:20-alpine AS runner
   WORKDIR /app
   ENV NODE_ENV=production
   # Copy only the compiled output and production dependencies
   COPY --from=builder /app/dist ./dist
   COPY --from=builder /app/package*.json ./
   RUN npm ci --only=production
   
   # Run as a non-root user
   USER node
   EXPOSE 3000
   CMD ["node", "dist/server.js"]
   ```
2. **Order of Cache Layers**: Docker caches image layers sequentially. Copy dependency files (`package.json`, `requirements.txt`) and install libraries *before* copying the application source code. This prevents redundant library installation when code changes.
3. **Minimize Layers**: Group related commands into a single `RUN` block using `&&` to keep image layers lean.

### 🔗 Docker Compose Service Orchestration
Use Docker Compose to manage multi-service architectures locally.
- **Service Isolation & Networks**: Do not expose all database ports to the host system. Place application and database containers on a private network, exposing only the application port:
  ```yaml
  version: '3.8'
  services:
    web:
      build: .
      ports:
        - "3000:3000"
      depends_on:
        - db
      networks:
        - backend-network
    db:
      image: postgres:15-alpine
      volumes:
        - db-data:/var/lib/postgresql/data
      networks:
        - backend-network

  volumes:
    db-data:

  networks:
    backend-network:
      driver: bridge
  ```

---

## 🔌 2. API Architectures (REST vs. GraphQL vs. gRPC)

Choosing the correct communication protocol depends on the specific requirements of the client-server relationship.

| Protocol | Architecture | Strengths | Weaknesses | Best Use Cases |
| :--- | :--- | :--- | :--- | :--- |
| **REST** | Resource-oriented (endpoints mapped to URIs), stateless operations. Standard HTTP verbs (`GET`, `POST`, etc.). | Simple, widely understood, built-in HTTP caching, excellent browser support. | Over-fetching/under-fetching data, requires multiple round-trips for nested resources. | Public APIs, CRUD-centric dashboards, static content distribution. |
| **GraphQL** | Single endpoint, client-defined queries. Client requests the exact schema payload required. | Zero over-fetching, batching multiple queries into one round-trip, strongly-typed. | Complex query optimization, challenging HTTP caching (all queries are `POST`). | Complex mobile/web apps, aggregating multiple microservice APIs. |
| **gRPC** | Remote Procedure Call (RPC) built on HTTP/2. Serialized using Protocol Buffers. | Extremely low latency, compact binary payload, bidirectional streaming, code-generation. | Limited native browser support, human-unreadable payload format without debugging tools. | Inter-microservice communication, high-frequency data streaming, IoT pipelines. |

---

## 🧪 3. Testing and CI/CD Quality Frameworks

An automated testing framework is essential for preventing code regressions and ensuring codebase stability.

### The Testing Pyramid

```
       / \
      /E2E\      <-- Playwright / Cypress (Flow validation) - Smallest count
     /-----\
    / Inter \    <-- Database Transactions & API Integrations - Medium count
   /---------\
  /   Unit    \  <-- Pure Functions & Utility Calculations - Largest count
 /-------------\
```

1. **Unit Testing**: Focuses on verifying individual, isolated functions (e.g., matching a user geo-location coordinates to a county bounding box). Unit tests must execute fast and carry no external network or file dependencies.
2. **Integration Testing**: Verifies that components interact correctly with external systems (e.g., verifying that a save action correctly mutates database records and triggers database FOREIGN KEY constraints).
3. **End-to-End (E2E) Testing**: Simulates real user behavior in a browser or simulator environment (e.g., verifying that a user can search a listing, add it to their cart, input payment details, and complete the order successfully).

### CI/CD Pipeline Stages
Every code merge must trigger a sequential validation pipeline:
- **Linting & Formatting**: Enforce stylistic standards (`eslint`, `prettier`, `typescript --noEmit`).
- **Unit & Integration Tests**: Block integration if test assertions fail.
- **Security Scans**: Identify vulnerable npm/python dependencies (`npm audit` or static vulnerability scanners).
- **Deployment**: Automatic build and release to staging or production systems upon pipeline success.

---

## 💻 4. Command Line, Text Processing & Piping

Command-line utilities provide powerful interfaces for inspecting logs, looking up files, and monitoring server metrics.

### Essential Unix Utilities

- **File Searching**: Find files matching specific paths:
  ```bash
  find . -name "*.tsx" -not -path "**/node_modules/*"
  ```
- **Text Pattern Matching**: Recursively search for a text regex within code files:
  ```bash
  grep -rn "useAppStore" src/
  ```

### Piping and Text Stream Processing (`|`)
Piping links the output of one command to the input of another, enabling powerful ad-hoc log parsing pipelines.

- **`awk` (Column Formatting)**: Extract columns from structured console outputs:
  ```bash
  # Get only the container names and status columns from docker ps
  docker ps -a | awk '{print $2 " is " $5}'
  ```
- **`sed` (Stream Editing / Search-Replace)**: Inline text replacements across streams:
  ```bash
  # Replace all localhost URL references in a dump file with staging URL
  cat database_dump.sql | sed 's/localhost:5432/staging-db:5432/g' > staging_dump.sql
  ```
- **`uniq` & `sort` (Aggregation)**: Count occurrence metrics from logs:
  ```bash
  # Parse server error log to identify which component threw the most errors
  grep -o "Error: .*" server.log | sort | uniq -c | sort -rn
  ```
