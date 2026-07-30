# Data Pipelines & Analytics Guide

This module covers storage architectures for analytical data pipelines, steps for machine learning feature prep, and time-series rolling calculations. Designing robust analytical workflows requires separating transactional storage from high-volume computational systems.

---

## 💾 1. Data Storage Paradigms: OLTP vs. OLAP

Managing database performance requires selecting different engines for transactional processing vs. analytical calculations.

```
       ┌───────────────────────┐
       │   Client App Writes   │
       └───────────┬───────────┘
                   │
                   ▼  (Low Latency / Single Row Mutations)
       ┌───────────────────────┐
       │  OLTP: PostgreSQL     │
       └───────────┬───────────┘
                   │
                   ▼  (Batch ETL / Periodic Pipeline Export)
       ┌───────────────────────┐
       │  OLAP: DuckDB /       │
       │  Parquet Files        │
       └───────────┬───────────┘
                   │
                   ▼  (High Performance Vectorized Queries)
       ┌───────────────────────┐
       │  ML / Analytics Jobs  │
       └───────────────────────┘
```

### OLTP (Online Transactional Processing)
- **Examples**: PostgreSQL, SQLite, SQL Server.
- **Design Focus**: High concurrency, low-latency writes, ACID transactions. Optimized for fetching or modifying specific individual rows (e.g., creating a listing, submitting a marketplace order).
- **Storage Layout**: Row-oriented (data for a single record is stored contiguously on disk).

### OLAP (Online Analytical Processing)
- **Examples**: DuckDB, ClickHouse, BigQuery.
- **Design Focus**: High-performance aggregate calculations (`SUM`, `AVG`, `GROUP BY`) across millions of records. Optimized for read-only analytical pipelines.
- **Storage Layout**: Column-oriented (data for a single column is stored contiguously). This allows the query engine to read only the columns relevant to the query, skipping unrelated disk pages.

### Columnar File Formats
When storing data frames on disk for analytical processing:
- **Parquet**: Binary, column-oriented file format with built-in compression (Snappy/Gzip). Highly efficient for disk storage and network transfers. Supported natively by Pandas, R tidyverse, and DuckDB.
- **Feather / FST**: Lightweight serialization formats designed for lightning-fast read/write speeds, directly mapping memory buffers to disk. Best for intermediate caching in data pipelines.

---

## 🧠 2. Machine Learning Data Prep & Training Pipelines

A structured machine learning pipeline separates data ingestion, cleaning, feature engineering, and model training/evaluation.

### 1. Ingestion & Data Wrangling
Ensure incoming pipeline streams are parsed into strict tabular frames:
- **Type Coercion**: Force date strings to ISO-8601 datetimes, verify categorical variables are cast to factor/categorical types, and numeric columns contain no formatting characters.
- **Handling Missing Values**:
  - For tabular features: Impute numeric columns with the median (avoids outlier influence) or mean, and impute categorical columns with the mode (most common class) or a dedicated `'Unknown'` category.
  - *Rule*: Never impute target labels (`Y`). Drop records where target labels are missing.

### 2. Feature Engineering & Scaling
- **Feature Scaling**: Algorithms relying on gradient descent or distance metrics (SVR, Logistic Regression, Deep Learning, K-Means) require numerical inputs to be scaled:
  - **Standardization (Z-score)**: Scales features to have $\mu=0$ and $\sigma=1$.
  - **Normalization (Min-Max)**: Scales features to a strict $[0, 1]$ range.
- **Categorical Encoding**: Convert categories into numerical formats:
  - **One-Hot Encoding**: Creates separate binary columns for each category. Best for low-cardinality categories.
  - **Target Encoding / Embeddings**: Maps categories to numerical values or vector representations. Best for high-cardinality categories (e.g., zip codes or product IDs).

### 3. Dimensionality Reduction (PCA)
Use Principal Component Analysis (PCA) to project high-dimensional correlated features into a smaller set of orthogonal (uncorrelated) Principal Components, retaining maximum variance while reducing feature footprint.

### 4. Cross-Validation & Overfitting Guardrails
- **Time-Series Split**: Standard random cross-validation leaks future data into the past. Always use a rolling-window time split (`TimeSeriesSplit`) for historical datasets:
  ```
  Fold 1: [Train: Jan] [Test: Feb]
  Fold 2: [Train: Jan-Feb] [Test: Mar]
  Fold 3: [Train: Jan-Mar] [Test: Apr]
  ```
- **Regularization (L1/L2)**: Use L1 (Lasso) regularization to zero-out uninformative features, or L2 (Ridge) to penalize large weight parameters, preventing overfitting.

---

## 📈 3. Time-Series Processing & Rolling Windows

Financial and IoT sensor pipelines operate on sequence-critical time-series observations.

### Downsampling & Resampling
Raw logs arrive at irregular intervals. Resample them to consistent time-buckets (e.g., hourly, daily) before computing metrics:
```python
# Downsample irregular transactions to daily average prices using Pandas
daily_summary = df.resample('1D', on='transaction_time').agg({
    'price': 'mean',
    'quantity': 'sum'
})
```

### Rolling-Window Computations
Rolling calculations analyze trends within moving historical windows (e.g., simple moving average (SMA), standard deviation).

- **Moving Average ($SMA_t$)**:
  \[SMA_t = \frac{1}{N} \sum_{i=0}^{N-1} P_{t-i}\]
- **Exponential Moving Average ($EMA_t$)**: Gives higher weight to recent observations, reacting faster to changes:
  \[EMA_t = \alpha \cdot P_t + (1 - \alpha) \cdot EMA_{t-1}\]
  Where the smoothing factor $\alpha = \frac{2}{N+1}$.

- **Rolling Calculations Code Example (Python/Pandas)**:
  ```python
  # Calculate 20-day Simple Moving Average and Bollinger Bands (2 * Std Dev)
  df['SMA_20'] = df['close'].rolling(window=20).mean()
  df['STD_20'] = df['close'].rolling(window=20).std()
  
  df['Bollinger_Upper'] = df['SMA_20'] + (df['STD_20'] * 2)
  df['Bollinger_Lower'] = df['SMA_20'] - (df['STD_20'] * 2)
  ```

### Handling Look-Ahead Bias
*Critical Pipeline Bug*: Ensure rolling metrics at index $T$ utilize data points from index $T$ and earlier. Bypassing this rule introduces look-ahead bias, creating models that perform perfectly on historical backtests but fail in live environments.
