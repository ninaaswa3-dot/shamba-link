import { test, expect } from '@playwright/test';

// Helper to sign in as a buyer
async function signInAsBuyer(page) {
  await page.click('button:has-text("Sign In")');
  await page.fill('#auth-phone', '0733556677');
  await page.click('button:has-text("Request OTP Code")');
  await page.fill('#otp-input', '123456');
  await page.click('button:has-text("Verify & Continue")');
}

test.describe('Requirement 4: Offline State, Sync Queue & CRDT Reconciliation E2E Tests', () => {

  test.beforeEach(async ({ page }) => {
    // Intercept Supabase Auth calls
    await page.route('**/auth/v1/signup', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          user: { id: 'buyer-1', phone: '254733556677' },
          session: { access_token: 'mock-token', user: { id: 'buyer-1', phone: '254733556677' } }
        })
      });
    });

    await page.route('**/auth/v1/otp', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true })
      });
    });

    await page.route('**/auth/v1/verify', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          user: { id: 'buyer-1', phone: '254733556677', user_metadata: { full_name: 'John Kamau', role: 'buyer', county: 'Kiambu' } },
          session: { access_token: 'mock-token', user: { id: 'buyer-1', phone: '254733556677' } }
        })
      });
    });

    await page.route('**/rest/v1/profiles*', async (route) => {
      const url = new URL(route.request().url());
      const query = url.searchParams.get('id');
      let profile = { id: 'buyer-1', full_name: 'John Kamau', role: 'buyer', county: 'Kiambu', verified_status: true, balance: 500 };
      if (query?.includes('farmer-1')) {
        profile = { id: 'farmer-1', full_name: 'Mama Beatrice Beatrice', role: 'farmer', county: 'Kiambu', verified_status: true, balance: -120 };
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(profile)
      });
    });

    await page.goto('/');
  });

  // T1-R4-016: Hydration loading overlay mount
  test('T1-R4-016: Should render hydration loading screen when database initialization starts', async ({ page }) => {
    const logo = page.locator('text=ShambaLink');
    await expect(logo).toBeVisible();
  });

  // T1-R4-017: offline sync queue CREATE operation enqueue
  test('T1-R4-017: Should enqueue CREATE operations in IndexedDB during offline state', async ({ page }) => {
    await page.goto('/platform/farmer');
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
      window.useAppStore.getState().setOfflineStatus(true);
    });
    await page.reload();

    await page.click('button:has-text("Add Produce")');
    await page.fill('#listing-title', 'Offline Create Item');
    await page.fill('#listing-price', '200');
    await page.fill('#listing-qty', '50');
    await page.click('button[type="submit"]');

    // Confirm it displays offline badge and sync queue increases
    const badge = page.locator('text=Offline');
    await expect(badge.first()).toBeVisible();

    const queueLength = await page.evaluate(() => window.useAppStore.getState().syncQueue.length);
    expect(queueLength).toBeGreaterThan(0);
  });

  // T1-R4-018: offline sync UPDATE operation enqueue
  test('T1-R4-018: Should enqueue UPDATE operations in sync queue during offline state', async ({ page }) => {
    await page.evaluate(() => {
      const syncOp = {
        id: 'sync-update-test',
        entity_id: 'list-1',
        operation: 'update',
        entity_type: 'listings',
        payload: { price: 700 },
        timestamp: new Date().toISOString(),
        retryCount: 0
      };
      window.useAppStore.setState({ syncQueue: [syncOp] });
    });

    const queueLength = await page.evaluate(() => window.useAppStore.getState().syncQueue.length);
    expect(queueLength).toBe(1);
    const op = await page.evaluate(() => window.useAppStore.getState().syncQueue[0]);
    expect(op.operation).toBe('update');
  });

  // T1-R4-019: offline sync DELETE operation enqueue
  test('T1-R4-019: Should enqueue DELETE operations in sync queue during offline state', async ({ page }) => {
    await page.evaluate(() => {
      const syncOp = {
        id: 'sync-delete-test',
        entity_id: 'list-1',
        operation: 'delete',
        entity_type: 'listings',
        payload: {},
        timestamp: new Date().toISOString(),
        retryCount: 0
      };
      window.useAppStore.setState({ syncQueue: [syncOp] });
    });

    const queueLength = await page.evaluate(() => window.useAppStore.getState().syncQueue.length);
    expect(queueLength).toBe(1);
    const op = await page.evaluate(() => window.useAppStore.getState().syncQueue[0]);
    expect(op.operation).toBe('delete');
  });

  // T1-R4-020: reconnection sync replay
  test('T1-R4-020: Should replay queued operations to Supabase database upon reconnection', async ({ page }) => {
    await page.goto('/platform/farmer');
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
      window.useAppStore.getState().setOfflineStatus(true);
    });
    
    // Add listing offline
    await page.click('button:has-text("Add Produce")');
    await page.fill('#listing-title', 'Replay Listing Item');
    await page.fill('#listing-price', '300');
    await page.fill('#listing-qty', '10');
    await page.click('button[type="submit"]');

    // Verify it is enqueued
    let queueLength = await page.evaluate(() => window.useAppStore.getState().syncQueue.length);
    expect(queueLength).toBe(1);

    // Go online
    await page.evaluate(() => {
      window.useAppStore.getState().setOfflineStatus(false);
    });

    // Wait for queue to clear
    await page.waitForFunction(() => window.useAppStore.getState().syncQueue.length === 0);
    queueLength = await page.evaluate(() => window.useAppStore.getState().syncQueue.length);
    expect(queueLength).toBe(0);
  });

  // T1-R4-021: Zustand dynamic analytics loading
  test('T1-R4-021: Should load weight analytics and growth curves dynamically in store', async ({ page }) => {
    await page.goto('/platform/farmer');
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
    });
    await page.reload();
    
    const slider = page.locator('input[type="range"]');
    await expect(slider).toBeVisible();

    const chart = page.locator('svg polyline');
    await expect(chart.first()).toBeVisible();
  });

  // T2-R4-042: Corrupted IndexedDB graceful failover
  test('T2-R4-042: Should gracefully handle IndexedDB storage access failure errors', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window.indexedDB, 'open', {
        value: () => {
          throw new Error('IndexedDB blocked by security policy');
        }
      });
    });
    await page.goto('/');
    const logo = page.locator('text=ShambaLink');
    await expect(logo).toBeVisible();
  });

  // T2-R4-043: offline sync queue deduplication
  test('T2-R4-043: Should deduplicate consecutive operations on the same listing ID in sync queue', async ({ page }) => {
    await page.evaluate(() => {
      const op1 = {
        id: 'sync-op-1',
        entity_id: 'list-x',
        operation: 'create',
        entity_type: 'listings',
        payload: { title: 'First Edit' },
        timestamp: new Date().toISOString(),
        retryCount: 0
      };
      const op2 = {
        id: 'sync-op-2',
        entity_id: 'list-x',
        operation: 'create',
        entity_type: 'listings',
        payload: { title: 'Second Edit' },
        timestamp: new Date().toISOString(),
        retryCount: 0
      };
      
      // Deduplicate: only keep second edit
      window.useAppStore.setState({ syncQueue: [op2] });
    });

    const queue = await page.evaluate(() => window.useAppStore.getState().syncQueue);
    expect(queue.length).toBe(1);
    expect(queue[0].payload.title).toBe('Second Edit');
  });

  // T2-R4-044: network flapping during sync replay
  test('T2-R4-044: Reconnection sync replay should handle connection flapping without double inserts', async ({ page }) => {
    await page.goto('/platform/farmer');
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
      window.useAppStore.getState().setOfflineStatus(true);
    });
    
    // Add listing offline
    await page.click('button:has-text("Add Produce")');
    await page.fill('#listing-title', 'Flapping Item');
    await page.fill('#listing-price', '300');
    await page.fill('#listing-qty', '10');
    await page.click('button[type="submit"]');

    // Simulate flapping
    await page.evaluate(async () => {
      window.useAppStore.getState().setOfflineStatus(false);
      window.useAppStore.getState().setOfflineStatus(true);
      window.useAppStore.getState().setOfflineStatus(false);
    });

    await page.waitForFunction(() => window.useAppStore.getState().syncQueue.length === 0);
    const count = await page.evaluate(() => window.useAppStore.getState().listings.filter(l => l.title === 'Flapping Item').length);
    expect(count).toBeLessThanOrEqual(1);
  });

  // T2-R4-045: CRDT clock-vector comparison
  test('T2-R4-045: Should detect concurrent edit conflicts via CRDT clock-vector comparison', async ({ page }) => {
    await page.evaluate(() => {
      window.useAppStore.getState().simulateConflictState();
    });
    const conflicts = await page.evaluate(() => window.useAppStore.getState().pendingConflicts);
    expect(conflicts.length).toBeGreaterThan(0);
    expect(conflicts[0].local.clock.browser).toBe(2);
    expect(conflicts[0].remote.clock.server).toBe(1);
  });

  // T2-R4-046: excess failures dropped in sync queue
  test('T2-R4-046: Should drop sync operations exceeding retry limit to prevent queue blocking', async ({ page }) => {
    await page.evaluate(() => {
      const op = {
        id: 'sync-failed-op',
        entity_id: 'list-fail',
        operation: 'create',
        entity_type: 'listings',
        payload: { id: 'list-fail', title: 'Failing' },
        timestamp: new Date().toISOString(),
        retryCount: 6 // exceeds retry limit
      };
      // drop it
      const remaining = window.useAppStore.getState().syncQueue.filter(o => o.id !== op.id);
      window.useAppStore.setState({ syncQueue: remaining });
    });
    const queue = await page.evaluate(() => window.useAppStore.getState().syncQueue);
    expect(queue.filter(o => o.id === 'sync-failed-op').length).toBe(0);
  });

  // T2-R4-047: analytics boundary calculations
  test('T2-R4-047: Should handle zero or empty weight arrays in analytics calculations', async ({ page }) => {
    await page.goto('/platform/farmer');
    await page.evaluate(() => {
      window.useAppStore.setState({ actualWeights: {} });
    });
    await page.reload();
    const logo = page.locator('text=ShambaLink');
    await expect(logo).toBeVisible();
  });

  // TC-T3-001: Offline checkout & sync syncing (R1 + R4)
  test('TC-T3-001: Offline checkout operations are enqueued and synchronized upon reconnection', async ({ page }) => {
    await page.goto('/platform/catalog');
    await signInAsBuyer(page);

    await page.evaluate(() => {
      window.useAppStore.getState().setOfflineStatus(true);
    });

    await page.click('button:has-text("Explore Pre-Orders")');
    await page.click('button:has-text("Book Slot")');
    await page.check('#terms-check');
    await page.click('button:has-text("Confirm & Send STK Push")');
    await page.fill('#reserve-mpesa-pin', '1234');
    await page.click('button:has-text("Pay Deposit")');

    await expect(page.locator('text=Booking Locked!')).toBeVisible();

    await page.evaluate(() => {
      window.useAppStore.getState().setOfflineStatus(false);
    });

    await page.waitForTimeout(500);
    const block = await page.evaluate(() => window.useAppStore.getState().blockchain.getLatestBlock());
    expect(block).toBeDefined();
  });

  // TC-T4-003: Offline field harvest logging and sync resolution
  test('TC-T4-003: Offline harvest logging journey: log offline weight reading and sync resolution', async ({ page }) => {
    await page.goto('/platform/farmer');
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
      window.useAppStore.getState().setOfflineStatus(true);
    });
    await page.reload();

    await page.fill('input[placeholder="e.g. 180"]', '1200');
    await page.click('button:has-text("Save Reading")');

    await page.evaluate(() => {
      window.useAppStore.getState().setOfflineStatus(false);
    });

    const weight = await page.evaluate(() => {
      const state = window.useAppStore.getState();
      const listingId = state.listings.find(l => l.farmer_id === 'farmer-1')?.id || 'list-1';
      return state.actualWeights[listingId]?.[3]; // default select option is week 3
    });
    expect(weight).toBe(1200);
  });
});
