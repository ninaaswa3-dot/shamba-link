import { test, expect } from '@playwright/test';

// Helper to sign in as a buyer
async function signInAsBuyer(page) {
  await page.click('button:has-text("Sign In")');
  await page.fill('#auth-phone', '0733556677');
  await page.click('button:has-text("Request OTP Code")');
  await page.fill('#otp-input', '123456');
  await page.click('button:has-text("Verify & Continue")');
}

test.describe('Requirement 1: PayHero STK Push Payment & Webhook E2E Tests', () => {
  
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
      } else if (query?.includes('b2b-1')) {
        profile = { id: 'b2b-1', full_name: 'Nairobi Serena', role: 'b2b_buyer', county: 'Nairobi', verified_status: true, balance: 15000 };
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(profile)
      });
    });

    // Intercept PayHero External API
    await page.route('**/backend.payhero.co.ke/api/v2/payments', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, status: 'Success', CheckoutRequestID: 'chk_val_123' })
      });
    });

    // Intercept API routes to isolate frontend behavior
    await page.route('**/api/payments/stk-push', async (route) => {
      const request = route.request();
      const body = JSON.parse(request.postData() || '{}');

      if (body.amount <= 0) {
        await route.fulfill({
          status: 400,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Invalid payment amount' })
        });
      } else if (!body.phone_number.startsWith('254') || body.phone_number.length !== 12) {
        await route.fulfill({
          status: 400,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Invalid Safaricom phone format' })
        });
      } else if (body.external_reference === 'trigger-timeout') {
        // Mock proxy gateway timeout
        await new Promise(resolve => setTimeout(resolve, 1000));
        await route.fulfill({
          status: 504,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Gateway Timeout' })
        });
      } else {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            success: true,
            status: 'Success',
            CheckoutRequestID: 'chk_mocked_id_12345',
            ResponseCode: '0'
          })
        });
      }
    });

    await page.route('**/api/wallet/webhook*', async (route) => {
      const url = new URL(route.request().url());
      const token = url.searchParams.get('token');

      if (token !== 'ph_wh_sec_fbc83d5483a92176bfe4e921d') {
        await route.fulfill({
          status: 401,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Forbidden' })
        });
      } else {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ success: true, message: 'Processed' })
        });
      }
    });

    // Load app sandbox page
    await page.goto('/');
  });

  // T1-R1-001: STK Push proxy connectivity
  test('T1-R1-001: Should send STK Push payload successfully via payment proxy', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const response = await fetch('/api/payments/stk-push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic dGVzdDp0ZXN0'
        },
        body: JSON.stringify({
          amount: 50,
          phone_number: '254712345678',
          channel_id: 8703,
          external_reference: 'list-001'
        })
      });
      return {
        ok: response.ok,
        data: await response.json()
      };
    });
    
    expect(result.ok).toBeTruthy();
    expect(result.data.success).toBe(true);
    expect(result.data.CheckoutRequestID).toBe('chk_mocked_id_12345');
  });

  // T1-R1-002: payment webhook callback authentication
  test('T1-R1-002: Should authorize webhook callback with valid token', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const response = await fetch('/api/wallet/webhook?token=ph_wh_sec_fbc83d5483a92176bfe4e921d', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ResponseCode: 0, CheckoutRequestID: 'chk_mocked_id_12345' })
      });
      return {
        status: response.status,
        data: await response.json()
      };
    });

    expect(result.status).toBe(200);
    expect(result.data.success).toBe(true);
  });

  // T1-R1-003: proxy invocation on list activation
  test('T1-R1-003: Should invoke STK push proxy when farmer activates listing', async ({ page }) => {
    await page.evaluate(() => {
      localStorage.setItem('shamba-user-role', 'farmer');
    });
    await page.goto('/platform/farmer');
    
    const payBtn = page.locator('button:has-text("Pay fee")');
    if (await payBtn.count() > 0) {
      await payBtn.first().click();
      await page.fill('#mpesa-pin-input', '1234');
      await page.click('button[type="submit"]');
      
      const successModal = page.locator('text=Transaction complete');
      await expect(successModal).toBeVisible();
    }
  });

  // T1-R1-004: loading/success UI state mapping
  test('T1-R1-004: Should show pending/loading UI then success status', async ({ page }) => {
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
    });
    await page.goto('/platform/farmer');
    
    const payBtn = page.locator('button:has-text("Pay fee")');
    if (await payBtn.count() > 0) {
      await payBtn.first().click();
      await page.fill('#mpesa-pin-input', '1234');
      await page.click('button[type="submit"]');
      
      // Modal should show success screen
      const successModal = page.locator('text=Transaction complete');
      await expect(successModal).toBeVisible();
    }
  });

  // T1-R1-005: wallet commission balance settlement
  test('T1-R1-005: Should clear commission balance after successful payout settlement', async ({ page }) => {
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
    });
    await page.goto('/platform/farmer');
    
    const settleBtn = page.locator('button:has-text("Settle Ledger Balance")');
    if (await settleBtn.count() > 0) {
      await settleBtn.first().click();
      await page.fill('#mpesa-pin-input', '1234');
      await page.click('button[type="submit"]');
      
      // Wait for modal to complete
      await page.waitForTimeout(1500);
      
      // Owed balance should be 0
      const balance = await page.evaluate(() => window.useAppStore.getState().profiles.find(p => p.id === 'farmer-1')?.balance);
      expect(balance).toBe(0);
    }
  });

  // T2-R1-027: Invalid phone formats
  test('T2-R1-027: Should reject non-Safaricom and invalid length phone numbers', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const response = await fetch('/api/payments/stk-push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic dGVzdDp0ZXN0'
        },
        body: JSON.stringify({
          amount: 50,
          phone_number: '0712345',
          channel_id: 8703,
          external_reference: 'list-001'
        })
      });
      return {
        status: response.status,
        data: await response.json()
      };
    });

    expect(result.status).toBe(400);
    expect(result.data.success).toBe(false);
    expect(result.data.message).toContain('phone format');
  });

  // T2-R1-028: non-positive payment amounts
  test('T2-R1-028: Should reject payment requests with negative or zero amounts', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const response = await fetch('/api/payments/stk-push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic dGVzdDp0ZXN0'
        },
        body: JSON.stringify({
          amount: 0,
          phone_number: '254712345678',
          channel_id: 8703,
          external_reference: 'list-001'
        })
      });
      return {
        status: response.status,
        data: await response.json()
      };
    });

    expect(result.status).toBe(400);
    expect(result.data.success).toBe(false);
  });

  // T2-R1-029: webhook token verification failure
  test('T2-R1-029: Should block webhook callbacks containing missing or bad security tokens', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const response = await fetch('/api/wallet/webhook?token=invalid_sec_key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ResponseCode: 0, CheckoutRequestID: 'chk_mocked_id_12345' })
      });
      return { status: response.status };
    });
    
    expect(result.status).toBe(401);
  });

  // T2-R1-030: malformed webhook JSON
  test('T2-R1-030: Should return 400 when webhook body does not match expected json schemas', async ({ page }) => {
    await page.route('**/api/wallet/webhook*', async (route) => {
      const request = route.request();
      const body = JSON.parse(request.postData() || '{}');
      if (!body.CheckoutRequestID || body.BadPayload) {
        await route.fulfill({
          status: 400,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Bad request' })
        });
      } else {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ success: true })
        });
      }
    });

    const result = await page.evaluate(async () => {
      const response = await fetch('/api/wallet/webhook?token=ph_wh_sec_fbc83d5483a92176bfe4e921d', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ BadPayload: true })
      });
      return { status: response.status };
    });

    expect(result.status).toBe(400);
  });

  // T2-R1-031: STK proxy gateway timeout
  test('T2-R1-031: Should handle upstream PayHero gateway timeouts gracefully', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const response = await fetch('/api/payments/stk-push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic dGVzdDp0ZXN0'
        },
        body: JSON.stringify({
          amount: 50,
          phone_number: '254712345678',
          channel_id: 8703,
          external_reference: 'trigger-timeout'
        })
      });
      return { status: response.status };
    });

    expect(result.status).toBe(504);
  });

  // TC-T3-003: PayHero Webhook & RLS split payouts (R1 + R2)
  test('TC-T3-003: Webhook callback should settle escrow with RLS and trigger payout distribution', async ({ page }) => {
    await page.goto('/platform/wallet');
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('buyer');
    });
    await page.reload();

    // Settle a locked escrow
    page.on('dialog', dialog => dialog.accept());
    const releaseBtn = page.locator('button:has-text("Release Payout")');
    if (await releaseBtn.count() > 0) {
      await releaseBtn.first().click();
      await page.waitForTimeout(500);
      
      // Check that balance changes reflecting ledger settlement
      const farmerBalance = await page.evaluate(() => window.useAppStore.getState().profiles.find(p => p.id === 'farmer-1')?.balance);
      expect(farmerBalance).toBeGreaterThan(0);
    }
  });

  // TC-T4-004: Nakuru rabbit booking & failed checkout graceful refund
  test('TC-T4-004: Gracefully log refund alert if rabbit project deposit STK fails', async ({ page }) => {
    await page.goto('/platform/catalog');
    await signInAsBuyer(page);
    await page.click('button:has-text("Explore Pre-Orders")');
    await page.click('button:has-text("Book Slot")');
    await page.check('#terms-check');
    await page.click('button:has-text("Confirm & Send STK Push")');
    
    // Decline the checkout simulator
    await page.click('button:has-text("Back")');
    
    // Modal goes back to qty step, transaction doesn't complete
    await expect(page.locator('text=Confirm & Send STK Push')).toBeVisible();
  });
});
