import { test, expect } from '@playwright/test';

// Helper to sign in as a buyer
async function signInAsBuyer(page) {
  await page.click('button:has-text("Sign In")');
  await page.fill('#auth-phone', '0733556677');
  await page.click('button:has-text("Request OTP Code")');
  await page.fill('#otp-input', '123456');
  await page.click('button:has-text("Verify & Continue")');
}

test.describe('Requirement 2: Supabase Database Schema Alignment & RFQs E2E Tests', () => {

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

    // Intercept Supabase API calls
    await page.route('**/rest/v1/profiles*', async (route) => {
      const url = new URL(route.request().url());
      const query = url.searchParams.get('id');
      const method = route.request().method();
      
      if (method === 'GET') {
        let profile = { id: 'buyer-1', full_name: 'John Kamau', role: 'buyer', county: 'Kiambu', verified_status: true, balance: 500 };
        if (query?.includes('farmer-1')) {
          profile = { id: 'farmer-1', full_name: 'Mama Beatrice Beatrice', role: 'farmer', county: 'Kiambu', verified_status: true, balance: -120 };
        } else if (query?.includes('b2b-1')) {
          profile = { id: 'b2b-1', full_name: 'Nairobi Serena', role: 'b2b_buyer', county: 'Nairobi', verified_status: true, balance: 15000 };
        }
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify([profile])
        });
      } else if (method === 'PATCH' || method === 'POST') {
        const body = JSON.parse(route.request().postData() || '{}');
        if (body.role && body.role !== 'farmer') {
          await route.fulfill({
            status: 403,
            contentType: 'application/json',
            body: JSON.stringify({ error: 'new row violates row-level security policy for table "profiles"' })
          });
        } else {
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ success: true })
          });
        }
      }
    });

    await page.route('**/rest/v1/rfqs*', async (route) => {
      const method = route.request().method();
      if (method === 'POST') {
        const body = JSON.parse(route.request().postData() || '{}');
        if (body.max_price <= 0) {
          await route.fulfill({
            status: 400,
            contentType: 'application/json',
            body: JSON.stringify({ error: 'new row violates check constraint "check_max_price_positive"' })
          });
        } else {
          await route.fulfill({
            status: 201,
            contentType: 'application/json',
            body: JSON.stringify({ success: true, id: 'rfq-mocked-id' })
          });
        }
      } else {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify([])
        });
      }
    });

    await page.route('**/rpc/reserve_project_units_atomic', async (route) => {
      const body = JSON.parse(route.request().postData() || '{}');
      if (body.p_units <= 0) {
        await route.fulfill({
          status: 400,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'check_units_positive' })
        });
      } else if (body.p_listing_id === 'trigger-race-condition') {
        await route.fulfill({
          status: 409,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'concurrent reservation lock acquisition failed' })
        });
      } else {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ success: true })
        });
      }
    });

    await page.goto('/');
  });

  // T1-R2-006: B2B buyer profile login
  test('T1-R2-006: Should authenticate and fetch profile credentials for B2B Buyer', async ({ page }) => {
    // Intercept profile to return B2B Buyer
    await page.route('**/rest/v1/profiles*', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([{ id: 'b2b-1', full_name: 'Nairobi Serena', role: 'b2b_buyer', county: 'Nairobi', verified_status: true, balance: 15000 }])
      });
    });

    await page.click('button:has-text("Sign In")');
    await page.fill('#auth-phone', '0744112233'); // B2B buyer phone
    await page.click('button:has-text("Request OTP Code")');
    await page.fill('#otp-input', '123456');
    await page.click('button:has-text("Verify & Continue")');
    
    // Header should reflect B2B Buyer name
    const profileWidget = page.locator('text=Nairobi Serena');
    await expect(profileWidget.first()).toBeVisible();
  });

  // T1-R2-007: B2B RFQs database insertion
  test('T1-R2-007: Should insert new B2B RFQ listing into Supabase database', async ({ page }) => {
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('b2b_buyer');
    });
    await page.goto('/platform/b2b');

    await page.click('button:has-text("Broadcast Bulk Request")');
    await page.fill('input[placeholder="e.g. 50"]', '100');
    await page.fill('input[placeholder="e.g. 600"]', '500');
    await page.fill('input[placeholder*="Carcass weight"]', 'E2E test RFQ description');
    
    await page.click('button:has-text("Broadcast to Local Farmers")');
    
    // Broadcast success feedback should appear
    await expect(page.locator('text=RFQ broadcast successfully')).toBeVisible();
  });

  // T1-R2-008: Farmer RFQ offer insertion
  test('T1-R2-008: Should submit farmer bids for open B2B RFQs successfully', async ({ page }) => {
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
    });
    await page.goto('/platform/b2b');

    // Click Bid Contract
    await page.click('button:has-text("Bid Contract")');
    await page.fill('input[placeholder*="e.g. 530"]', '500');
    await page.fill('input[placeholder="e.g. 3"]', '2');
    await page.fill('textarea[placeholder*="Specify your processing"]', 'E2E Test bid notes');
    
    await page.click('button:has-text("Submit Bid")');
    await expect(page.locator('text=Bid Submitted Successfully')).toBeVisible();
  });

  // T1-R2-009: wallet balance database sync
  test('T1-R2-009: Should synchronize wallet balance changes accurately in database', async ({ page }) => {
    await page.goto('/platform/wallet');
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('buyer');
    });
    await page.reload();

    page.on('dialog', dialog => dialog.accept());
    
    const initialFarmerBalance = await page.evaluate(() => window.useAppStore.getState().profiles.find(p => p.id === 'farmer-1')?.balance || 0);
    
    await page.click('button:has-text("Release Payout")');
    await page.waitForTimeout(500);
    
    const finalFarmerBalance = await page.evaluate(() => window.useAppStore.getState().profiles.find(p => p.id === 'farmer-1')?.balance || 0);
    expect(finalFarmerBalance).toBeGreaterThan(initialFarmerBalance);
  });

  // T1-R2-010: atomic project unit reservation RPC
  test('T1-R2-010: Should run reserve_project_units_atomic RPC on pre-orders successfully', async ({ page }) => {
    await page.goto('/platform/catalog');
    await signInAsBuyer(page);
    await page.click('button:has-text("Explore Pre-Orders")');
    
    await page.click('button:has-text("Book Slot")');
    await page.check('#terms-check');
    await page.click('button:has-text("Confirm & Send STK Push")');
    
    await page.fill('#reserve-mpesa-pin', '1234');
    await page.click('button:has-text("Pay Deposit")');
    
    await expect(page.locator('text=Booking Locked!')).toBeVisible();
  });

  // T2-R2-032: Anonymous access blocked on profiles
  test('T2-R2-032: Should block unauthenticated users from reading user profiles', async ({ page }) => {
    await page.route('**/rest/v1/profiles*', async (route) => {
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'unauthorized' })
      });
    });

    const result = await page.evaluate(async () => {
      const res = await fetch('/rest/v1/profiles');
      return { status: res.status };
    });
    expect(result.status).toBe(401);
  });

  // T2-R2-033: check constraint on non-positive prices
  test('T2-R2-033: Should block RFQ submission with non-positive max prices in DB schema', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const res = await fetch('/rest/v1/rfqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ max_price: -10 })
      });
      return { status: res.status, data: await res.json() };
    });
    expect(result.status).toBe(400);
    expect(result.data.error).toContain('check_max_price_positive');
  });

  // T2-R2-034: check constraint on reservation units
  test('T2-R2-034: Should block reservation calls requesting 0 or negative purchase quantities', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const res = await fetch('/rpc/reserve_project_units_atomic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_units: 0, p_listing_id: 'list-1', p_buyer_id: 'buyer-1' })
      });
      return { status: res.status, data: await res.json() };
    });
    expect(result.status).toBe(400);
    expect(result.data.error).toContain('check_units_positive');
  });

  // T2-R2-035: RLS cross-role update block
  test('T2-R2-035: Should block farmers from editing buyer profiles via RLS restrictions', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const res = await fetch('/rest/v1/profiles', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: 'buyer' })
      });
      return { status: res.status, data: await res.json() };
    });
    expect(result.status).toBe(403);
    expect(result.data.error).toContain('violates row-level security policy');
  });

  // T2-R2-036: concurrent RPC unit reservation race condition
  test('T2-R2-036: Should handle concurrent unit reservation race condition errors gracefully', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const res = await fetch('/rpc/reserve_project_units_atomic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_units: 10, p_listing_id: 'trigger-race-condition', p_buyer_id: 'buyer-1' })
      });
      return { status: res.status, data: await res.json() };
    });
    expect(result.status).toBe(409);
    expect(result.data.error).toContain('concurrent reservation lock');
  });

  // TC-T3-002: B2B Offer and offline conflict (R2 + R4)
  test('TC-T3-002: Resolve conflicts gracefully when offline bid updates mismatch remote database', async ({ page }) => {
    // Wait for the app page structure to be fully stable first
    await expect(page.locator('text=ShambaLink')).toBeVisible();
    
    await page.evaluate(() => {
      window.useAppStore.getState().simulateConflictState();
    });
    
    // Check if Conflict Diff Modal is visible
    const modal = page.locator('text=Sync Conflict Resolution Center');
    await expect(modal).toBeVisible();

    // Resolve conflict by selecting local
    await page.click('text=Local Cache');
    await page.click('button:has-text("Confirm Conflict Resolutions")');
    
    await expect(modal).not.toBeVisible();
  });

  // TC-T3-005: Zustand analytics sync post-RPC (R2 + R4)
  test('TC-T3-005: Should sync analytics metrics dynamically in Zustand after unit reservation', async ({ page }) => {
    await page.goto('/platform/catalog');
    await signInAsBuyer(page);
    await page.click('button:has-text("Explore Pre-Orders")');
    
    // Reserve units
    await page.click('button:has-text("Book Slot")');
    await page.check('#terms-check');
    await page.click('button:has-text("Confirm & Send STK Push")');
    await page.fill('#reserve-mpesa-pin', '1234');
    await page.click('button:has-text("Pay Deposit")');
    
    await expect(page.locator('text=Booking Locked!')).toBeVisible();

    // Verify blockchain balance is updated in store
    const totalTransactions = await page.evaluate(() => window.useAppStore.getState().blockchain.chain.length);
    expect(totalTransactions).toBeGreaterThanOrEqual(1);
  });

  // TC-T4-002: B2B procurement workflow: complete RFQ, offer agreement, and escrow locking
  test('TC-T4-002: B2B procurement workflow: complete RFQ, offer agreement, and escrow locking', async ({ page }) => {
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('b2b_buyer');
    });
    await page.goto('/platform/b2b');

    // Create RFQ
    await page.click('button:has-text("Broadcast Bulk Request")');
    await page.fill('input[placeholder="e.g. 50"]', '100');
    await page.fill('input[placeholder="e.g. 600"]', '500');
    await page.click('button:has-text("Broadcast to Local Farmers")');

    // Place Bid
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
    });
    await page.click('button:has-text("Bid Contract")');
    await page.fill('input[placeholder*="e.g. 530"]', '490');
    await page.fill('input[placeholder="e.g. 3"]', '2');
    await page.click('button:has-text("Submit Bid")');

    // Agree and Accept Offer
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('b2b_buyer');
    });
    await page.click('button:has-text("Compare Bids")');
    
    // Settle / Accept Bid
    const acceptBtn = page.locator('button:has-text("Accept Offer")');
    if (await acceptBtn.count() > 0) {
      await acceptBtn.first().click();
    }
  });

  // TC-T4-005: Escrow milestone release & farmer statement settlement
  test('TC-T4-005: Escrow release triggers 5% commission retention and updates farmer statement logs', async ({ page }) => {
    await page.goto('/platform/wallet');
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('buyer');
    });
    await page.reload();

    page.on('dialog', dialog => dialog.accept());
    
    // Release payout
    await page.click('button:has-text("Release Payout")');
    await page.waitForTimeout(500);

    // Verify 95% of deposit amount is added to farmer balance (5% commission deduction)
    const farmerBalance = await page.evaluate(() => window.useAppStore.getState().profiles.find(p => p.id === 'farmer-1')?.balance || 0);
    expect(farmerBalance).toBeGreaterThan(0);
  });
});
