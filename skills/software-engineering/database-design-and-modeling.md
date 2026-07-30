# Database Design & Modeling Guide

This module covers relational database design, logical-to-physical mapping, normal forms, and physical query optimizations. Enforcing data integrity and structuring performant schemas is crucial for transaction-heavy database applications.

---

## 📐 1. Logical vs. Physical Database Design

A successful database implementation separates **conceptual business requirements** from **physical disk storage details**.

### The Modeling Workflow
1. **Requirements Gathering**: Conduct interviews and define the user stories to extract business facts.
2. **Logical Model (Conceptual)**: Map real-world concepts into:
   - **Entities**: Business nouns (e.g., `Farmer`, `ProduceListing`, `Transaction`).
   - **Attributes**: Noun details (e.g., `listing_price`, `quantity`, `verified_status`).
   - **Relationships**: Verbs connecting entities (e.g., *Farmer* places *ProduceListing* - 1:N).
3. **Physical Model**: Translate the logical elements to a specific database (e.g., PostgreSQL, SQL Server):
   - Entities $\rightarrow$ **Tables**
   - Attributes $\rightarrow$ **Columns** (with explicit data types, nullability, and default values).
   - Relationships $\rightarrow$ **Primary & Foreign Keys**.

### Naming Guidelines
Consistency in naming avoids query bugs and improves team handoff.
- **Tables**: Use lowercase plural or singular nouns (e.g., `users`, `produce_listings`). Avoid arbitrary prefixes like `tbl_`.
- **Columns**: Use `snake_case` (e.g., `created_at`, `phone_number`). Use descriptive suffixes:
  - `_id` for primary/foreign keys.
  - `_at` or `_date` for timestamps and date fields.
  - `is_` or `has_` for booleans.
- **Keys and Constraints**: Follow explicit schemas:
  - Primary Key: `pk_<table>` (e.g., `pk_users`).
  - Foreign Key: `fk_<table>_<referenced_table>` (e.g., `fk_produce_listings_users`).
  - Unique Constraint: `uq_<table>_<column>` (e.g., `uq_users_email`).

---

## 🗃️ 2. Normalization & Denormalization

Normalization is the process of structuring relational tables to reduce data redundancy and eliminate update anomalies.

### Normal Forms Cheat Sheet

| Normal Form | Rule | Example / Action |
| :--- | :--- | :--- |
| **1st Normal Form (1NF)** | - Each column must contain atomic (indivisible) values.<br>- No repeating groups of columns.<br>- Every table must have a primary key. | Split a comma-separated text column `tags = 'organic,sweet,fresh'` into a separate junction table `listing_tags`. |
| **2nd Normal Form (2NF)** | - Must be in 1NF.<br>- Remove partial dependencies: all non-key columns must depend on the *entire* primary key. | In a composite primary key table `OrderDetails(order_id, product_id)`, move `product_name` (which only depends on `product_id`) to a separate `Products` table. |
| **3rd Normal Form (3NF)** | - Must be in 2NF.<br>- Remove transitive dependencies: non-key columns must not depend on other non-key columns. | In a `Users(id, city, county_name, county_centroid)` table, `county_centroid` depends on `county_name` rather than the primary key `id`. Move county details to a lookup table. |

### Strategic Denormalization
Strict normalization forces deep table joins, which can slow down read operations. Denormalize when:
- **Heavy Read Paths**: e.g., caching the average rating of a farmer inside the `profiles` table to avoid joining and averaging the `reviews` table on every list query.
- **Audit Trails**: Storing the unit price of an item directly on `order_items` at the moment of sale, ensuring future price changes in `products` do not retroactively alter past receipts.
- *Guardrail*: Always synchronize denormalized fields using application-level transactions or database triggers.

---

## ⚡ 3. Index Optimization & Physical Performance

Indexes speed up data retrieval at the cost of slower write operations and extra disk usage.

### Clustered vs. Non-Clustered Indexes
- **Clustered Index**: Determines the physical order of data on disk. Only **one** per table (usually the Primary Key).
- **Non-Clustered Index**: Creates a separate lookup structure (typically a B-Tree) mapping index keys to physical disk addresses.

### Indexing Strategies
1. **Primary Candidates**: Create indexes for columns heavily utilized in `WHERE` filters, `JOIN` conditions, and `ORDER BY` sorting fields.
2. **Composite Indexes**: When querying with multiple filters:
   ```sql
   CREATE INDEX idx_listings_county_status ON produce_listings (county, status);
   ```
   *Rule of Leftmost Prefix*: This index speeds up queries on `(county, status)` or `(county)` alone, but **not** queries filtering *only* on `(status)`. Order columns by selectivity (most selective first).
3. **Covering Indexes**: Include frequently queried columns in the index payload to allow the database to fetch data directly from the index tree without visiting the main table on disk:
   ```sql
   CREATE INDEX idx_listings_search ON produce_listings (status) INCLUDE (title, price);
   ```

### Index Maintenance
- **Fragmentation**: Frequent updates/deletes cause index pages to split and fragment. Reorganize indexes when fragmentation is between 5% and 30%; rebuild them when fragmentation exceeds 30%.
- **Statistics**: Databases rely on statistical tables to construct query execution plans. Ensure database statistics are updated regularly (`ANALYZE` in PostgreSQL / `UPDATE STATISTICS` in SQL Server).

---

## 🛡️ 4. The Database Abstraction Layer

A robust database design does not expose raw tables directly to the application layer. It utilizes database primitives to abstract query interfaces and enforce security boundaries.

```mermaid
flowchart LR
    App[Application Code]
    subgraph DB [Database Engine]
        direction TB
        View[Views\nRead Abstraction]
        SP[Stored Procedures\nWrite Transactions]
        Table[(Physical Tables\nEnforced Constraints)]
    end
    App -- Read --> View
    App -- Write --> SP
    View -- Query --> Table
    SP -- Mutate --> Table
```

### 1. Database-Level Constraints
Never delegate data integrity entirely to frontend or backend application code.
- **FOREIGN KEY**: Prevents orphan records (e.g., deleting a farmer profile is blocked if they have active listings).
- **CHECK Constraints**: Restricts column values (e.g., ensuring `deposit_percentage` is between 0 and 100).
  ```sql
  ALTER TABLE produce_listings ADD CONSTRAINT chk_price_positive CHECK (price > 0);
  ```
- **UNIQUE Constraints**: Restricts duplicate identity values across tables.

### 2. Views for Abstraction
Views provide logical tables that mask the underlying physical schema.
- **Security**: Hide sensitive columns (e.g., a view `v_public_farmers` that exposes names and counties but excludes raw passwords or access tokens).
- **Refactoring Boundary**: If physical tables are split or renamed, the corresponding Views can remain unchanged, preserving the application's query endpoints.

### 3. Stored Procedures & Transactions
Encapsulate complex multi-table mutations inside transactional database blocks.
- **Benefits**: Reduces network round-trips; guarantees atomic execution (all-or-nothing rollback).
- **Example Transaction (PostgreSQL)**:
  ```sql
  CREATE OR REPLACE PROCEDURE place_order(
      p_buyer_id UUID,
      p_listing_id UUID,
      p_qty NUMERIC
  ) AS $$
  BEGIN
      -- 1. Check stock
      IF (SELECT quantity FROM produce_listings WHERE id = p_listing_id) < p_qty THEN
          RAISE EXCEPTION 'Insufficient stock';
      END IF;
      
      -- 2. Deduct inventory
      UPDATE produce_listings 
      SET quantity = quantity - p_qty 
      WHERE id = p_listing_id;
      
      -- 3. Record transaction
      INSERT INTO transactions(buyer_id, listing_id, quantity)
      VALUES (p_buyer_id, p_listing_id, p_qty);
  END;
  $$ LANGUAGE plpgsql;
  ```

### 4. Triggers for Audit Trails
Use database triggers to automatically capture audit logs for critical transactions:
```sql
CREATE OR REPLACE FUNCTION audit_price_change() RETURNS TRIGGER AS $$
BEGIN
    IF OLD.price IS DISTINCT FROM NEW.price THEN
        INSERT INTO price_audit_logs(listing_id, old_price, new_price, changed_at)
        VALUES (OLD.id, OLD.price, NEW.price, NOW());
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_audit_price
AFTER UPDATE ON produce_listings
FOR EACH ROW EXECUTE FUNCTION audit_price_change();
```
