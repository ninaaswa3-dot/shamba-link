# ShambaLink Test Infrastructure Specification

This document defines the testing framework, commands, file paths, and test case inventory for the ShambaLink platform.

## 1. Testing Frameworks & Architecture
- **Playwright**: Handles E2E browser-level flows, offline state emulation, REST/RPC API intercepting, and accessibility audits.
- **Vitest**: Runs unit-level logic tests (CRDTs, Blockchain cryptography) and Zustand store hydration integration tests with `happy-dom`.

## 2. Test Directory Layout
```text
tests/
├── e2e/                           # Playwright E2E browser tests
│   ├── r1_payhero.spec.ts         # R1 PayHero checkout proxy & webhook callback
│   ├── r2_database.spec.ts        # R2 RFQs and database operations
│   ├── r3_accessibility.spec.ts   # R3 High-contrast themes & button paddings
│   ├── r4_offline.spec.ts         # R4 Offline sync, CRDT diffs, analytics
│   └── r5_bugfixes.spec.ts        # R5 Circular progress math, Tailwind modals
├── integration/                   # Store & API integration tests
│   ├── api_endpoints.test.ts      # Express backend endpoint verification
│   └── store_hydration.test.ts    # Zustand & IndexedDB hydration flow
└── unit/                          # Unit-level logic tests
    ├── blockchain.test.ts         # sha256 hashing and sign/verify functions
    └── crdt.test.ts               # LWW register tie-breaker and conflict detection
```

## 3. Test Runner Commands
Ensure all dependencies are installed, then run the commands below from the project root:

- **Run Full Test Suite**:
  ```bash
  npm run test
  ```
  *(Runs `vitest run && playwright test`)*

- **Run Unit & Integration Tests Only**:
  ```bash
  npm run test:unit
  ```
  *(Runs `vitest run`)*

- **Run E2E Browser Tests Only**:
  ```bash
  npm run test:e2e
  ```
  *(Runs `playwright test`)*

---

## 4. Complete Test Case Inventory (63 Cases)

### Tier 1: Feature Coverage (26 Cases)
* **R1: PayHero Integration**
  1. `T1-R1-001`: STK Push proxy connectivity and checkout request ID capture.
  2. `T1-R1-002`: Payment webhook callback token authentication.
  3. `T1-R1-003`: Proxy invocation triggered upon farmer listing activation.
  4. `T1-R1-004`: Loading/success UI state mapping feedback to the user.
  5. `T1-R1-005`: Wallet commission balance settlement to 0 KES.
* **R2: Database Schema Alignment**
  6. `T1-R2-006`: B2B buyer profile authenticated queries.
  7. `T1-R2-007`: B2B RFQs database insertion payload verification.
  8. `T1-R2-008`: Farmer RFQ offer insertion price-per-unit bid.
  9. `T1-R2-009`: Wallet balance database sync matches local state.
  10. `T1-R2-010`: Atomic project unit reservation RPC execution on pre-orders.
* **R3: Accessibility and Readability**
  11. `T1-R3-011`: Theme mode class toggle between light and dark modes.
  12. `T1-R3-012`: Typography scale enforcement (>=12px labels, >=14px body).
  13. `T1-R3-013`: Touch target sizing (>=44x44px padding verification).
  14. `T1-R3-014`: 47 Kenyan counties dropdown options picker verification.
  15. `T1-R3-015`: Empty state panels rendering with graphic and clear CTA.
* **R4: Offline Sync & State**
  16. `T1-R4-016`: Hydration loading overlay mount while DB initializes.
  17. `T1-R4-017`: Offline sync queue CREATE operation enqueued into cache.
  18. `T1-R4-018`: Offline sync UPDATE operation enqueued into cache.
  19. `T1-R4-019`: Offline sync DELETE operation enqueued into cache.
  20. `T1-R4-020`: Reconnection sync replay execution.
  21. `T1-R4-021`: Zustand dynamic analytics growth weight curve loading.
* **R5: Core Bug Fixes**
  22. `T1-R5-022`: Marketplace checkout circular progress ring math correctness.
  23. `T1-R5-023`: ThreeDMap Beatrice name string normalization to "Mama Beatrice".
  24. `T1-R5-024`: Blockchain key hashing SHA-256 block header validation.
  25. `T1-R5-025`: Tailwind inline custom dialog replacement for alert() checks.
  26. `T1-R5-026`: Production payment UI text cleanliness (removal of sandbox tags).

### Tier 2: Boundary & Corner Cases (27 Cases)
* **R1: PayHero Integration**
  27. `T2-R1-027`: Rejection of invalid phone length and format.
  28. `T2-R1-028`: Block non-positive and zero payment amounts.
  29. `T2-R1-029`: Webhook callback blocked on bad/missing tokens.
  30. `T2-R1-030`: Webhook callback fails with 400 on malformed payloads.
  31. `T2-R1-031`: Upstream PayHero gateway timeout handling.
* **R2: Database Schema Alignment**
  32. `T2-R2-032`: Anonymous read access blocked on profiles (RLS check).
  33. `T2-R2-033`: Check constraint rejecting non-positive max prices in RFQs.
  34. `T2-R2-034`: Check constraint rejecting zero/negative reservation units.
  35. `T2-R2-035`: RLS policy blocking farmers from updating buyer profiles.
  36. `T2-R2-036`: Concurrency lock acquisition failure handling in RPC.
* **R3: Accessibility and Readability**
  37. `T2-R3-037`: Solar brightness mode contrast ratio audit (WCAG AAA).
  38. `T2-R3-038`: County picker empty filter search fallback.
  39. `T2-R3-039`: 320px viewport mobile screen responsiveness audit.
  40. `T2-R3-040`: Empty state CTA redirecting guest users to login modals.
  41. `T2-R3-041`: 200% text magnification viewport layout resilience.
* **R4: Offline Sync & State**
  42. `T2-R4-042`: Corrupted IndexedDB access failover gracefully.
  43. `T2-R4-043`: Sync queue deduplication on identical IDs.
  44. `T2-R4-044`: Network connection flapping during queue replay.
  45. `T2-R4-045`: CRDT clock-vector comparison identifying conflicts.
  46. `T2-R4-046`: Drop sync operations exceeding 5 failures to avoid sync blocking.
  47. `T2-R4-047`: Analytics boundary calculations with empty weight reading logs.
* **R5: Core Bug Fixes**
  48. `T2-R5-048`: Prevent division-by-zero on 0 remaining quantity progress rings.
  49. `T2-R5-049`: Merge overlapping coordinate coordinates into clusters.
  50. `T2-R5-050`: Reject sign/verify requests containing empty cryptographic keys.
  51. `T2-R5-051`: Cancel modals and dialogs when user presses Escape key.
  52. `T2-R5-052`: Wrap extremely long text inside custom modals without page overflow.
  53. `T2-R5-053`: Verification badge alignment scaling next to farmer names on mobile.

### Tier 3: Cross-Feature Combinations (5 Cases)
54. `TC-T3-001`: Offline checkout & sync syncing (R1 + R4)
55. `TC-T3-002`: B2B Offer and offline conflict resolution (R2 + R4)
56. `TC-T3-003`: PayHero Webhook authentication & RLS split payouts (R1 + R2)
57. `TC-T3-004`: Keyboard navigation focus trapping inside custom modals (R3 + R5)
58. `TC-T3-005`: Zustand analytics sync post-RPC reservation (R2 + R4)

### Tier 4: Real-World Application Scenarios (5 Cases)
59. `TC-T4-001`: Smallholder farmer onboarding and crop listing journey.
60. `TC-T4-002`: B2B procurement contract negotiation & escrow booking.
61. `TC-T4-003`: Offline harvest logging and sync resolution.
62. `TC-T4-004`: Nakuru rabbit booking and failed checkout graceful refund.
63. `TC-T4-005`: Escrow milestone release & farmer statement settlement.
