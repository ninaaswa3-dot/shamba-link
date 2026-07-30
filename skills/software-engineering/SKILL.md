---
name: software-engineering
description: >-
  Guides the agent on industry best practices for database data modeling (normalization, indexing, abstraction layers), containerization (Docker, Compose), system design (APIs, testing, CI/CD), and high-performance data pipelines.
---

# Modern Software Engineering & Data Modeling Skill Guide

## Overview
This skill provides a structured blueprint and reference guidelines for software engineering, database design, and data pipelines. It leverages findings from foundational software development textbooks to equip Antigravity AI agents and developers with the methodologies required to build, test, secure, and scale applications.

## Dependencies
- **Docker / Docker Compose**: For containerized orchestration.
- **PostgreSQL / SQL Server**: For transactional persistence.
- **DuckDB / Parquet**: For analytical data storage and processing.

---

## 📁 Skill Modules & Sub-Docs

| Module | Description | Location |
| :--- | :--- | :--- |
| 🗄️ **Database Design & Modeling** | Logical vs. Physical ERDs, 1NF/2NF/3NF normalization, index optimization (clustered/non-clustered), and database abstraction layers (views, stored procedures, constraints, triggers). | [`database-design-and-modeling.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/software-engineering/database-design-and-modeling.md) |
| 🐳 **Modern Practices & Containers** | Multi-stage Docker files, compose orchestration, API protocol selection (REST, GraphQL, gRPC), automated testing boundaries, and CLI command piping. | [`modern-practices-and-containers.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/software-engineering/modern-practices-and-containers.md) |
| 📊 **Data Pipelines & Analytics** | OLTP vs. OLAP storage paradigms, DuckDB local execution, Parquet column storage, ML preprocessing pipelines, and time-series rolling-window calculations. | [`data-pipelines-and-analytics.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/software-engineering/data-pipelines-and-analytics.md) |

---

## ⚡ Quick Start Cheat Sheet

### 🐳 1. Docker Compose Multi-Service Verification
To run a local stack with automatic volume cleanup and recreate containers:
```bash
docker compose down -v && docker compose up --build -d
```

### 📂 2. Unix Pipeline Log Analyzer
To extract the top 10 IP addresses making requests from an access log:
```bash
cat access.log | awk '{print $1}' | sort | uniq -c | sort -nr | head -n 10
```

### 🗃️ 3. SQL Index Check
To identify duplicate or unused indexes on PostgreSQL:
```sql
SELECT pg_size_pretty(pg_relation_size(indexrelid::regclass)) AS index_size,
       idx_scan AS number_of_scans,
       schemaname || '.' || relname AS table_name,
       indexrelname AS index_name
FROM pg_stat_user_indexes
ORDER BY pg_relation_size(indexrelid::regclass) DESC;
```

---

## 🛠️ Architectural Guardrails

1. **Strict Logical-Physical Separation**: Always design database schemas in a logical model (entities, business relationships) before mapping them to database-specific physical types, keys, and indexes.
2. **Never Animate or Build Without Testing**: Maintain clear automated testing boundaries. Unit tests isolate pure functions; integration tests verify database constraints/transactions; E2E tests verify complete user stories.
3. **Prefer Tabular Data Serialization for Analytics**: Avoid querying large JSON/CSV streams in production data pipelines. Serialize bulk analytical data into column-oriented Parquet or FST formats.
4. **Use Abstraction for DB Security**: Do not grant database clients direct table read/write access. Expose views for queries and stored procedures or parameterized query builders for write transactions.

---

## ⚠️ Common Mistakes

- **Normalizing Everything to Death**: Normalizing past 3NF (e.g., 4NF/5NF) can create deep join graphs that degrade read performance. Denormalize strategically (using caching or materialized views) for heavy-read read paths.
- **Blind Docker Cache Invalidation**: Placing COPY commands before installing dependencies in `Dockerfile` causes the entire layer cache to rebuild on simple source changes. Always copy package metadata first.
- **Ignoring Database Integrity Checks**: Designing DB systems where referential integrity is checked only in the application layer. Application logic can be bypassed; enforce database-level FOREIGN KEY, CHECK, and UNIQUE constraints.
