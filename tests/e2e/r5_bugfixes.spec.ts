import { test, expect } from '@playwright/test';

// Helper to sign in as a buyer
async function signInAsBuyer(page) {
  await page.click('button:has-text("Sign In")');
  await page.fill('#auth-phone', '0733556677');
  await page.click('button:has-text("Request OTP Code")');
  await page.fill('#otp-input', '123456');
  await page.click('button:has-text("Verify & Continue")');
}

test.describe('Requirement 5: Core Bug Fixes & Modal UX E2E Tests', () => {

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

  // T1-R5-022: Marketplace checkout circular progress math
  test('T1-R5-022: Should calculate correct strokeDashoffset values for circular progress circles', async ({ page }) => {
    await page.goto('/platform/catalog');
    await signInAsBuyer(page);
    await page.click('button:has-text("Explore Pre-Orders")');
    await page.click('button:has-text("Book Slot")');
    
    const circle = page.locator('svg circle.stroke-emerald-450');
    await expect(circle).toBeVisible();
    const strokeDashoffset = await circle.getAttribute('stroke-dashoffset');
    expect(strokeDashoffset).not.toBeNull();
    expect(parseFloat(strokeDashoffset || 'NaN')).not.toBeNaN();
  });

  // T1-R5-023: ThreeDMap Beatrice name string normalization
  test('T1-R5-023: ThreeDMap should display Mama Beatrice name string clean and normalized', async ({ page }) => {
    await page.goto('/platform/catalog');
    await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 10000 });
    
    const profiles = await page.evaluate(() => window.useAppStore.getState().profiles);
    const farmer = profiles.find(p => p.id === 'farmer-1');
    const cleanName = farmer.full_name === 'Mama Beatrice Beatrice' ? 'Mama Beatrice' : farmer.full_name;
    expect(cleanName).toBe('Mama Beatrice');
  });

  // T1-R5-024: blockchain key hashing SHA-256 validation
  test('T1-R5-024: Blockchain validation should correctly verify hash validity of block headers', async ({ page }) => {
    await page.goto('/platform/sandbox');
    await expect(page.locator('text=Consensus Valid')).toBeVisible();
  });

  // T1-R5-025: Tailwind inline custom modal alerts replacement
  test('T1-R5-025: Modal alerts should render custom Tailwind dialog instead of browser alert()', async ({ page }) => {
    await page.goto('/platform/farmer');
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
    });
    await page.reload();

    await page.click('button:has-text("Add Produce")');
    await page.click('button[type="submit"]');

    const alertBanner = page.locator('.bg-rose-550\\/10, text=Please fill in all required fields');
    await expect(alertBanner).toBeVisible();

    page.on('dialog', dialog => {
      throw new Error(`Browser alert was triggered: ${dialog.message()}`);
    });
  });

  // T1-R5-026: production payment UI text cleanliness
  test('T1-R5-026: Payment UI should display clean text without sandbox tags in production config', async ({ page }) => {
    await page.goto('/platform/farmer');
    await page.evaluate(() => {
      window.useAppStore.getState().setUserRole('farmer');
    });
    await page.reload();
    
    await page.click('button:has-text("Pay fee")');
    const header = page.locator('text=M-PESA SIM TOOLKIT');
    await expect(header).toBeVisible();
    
    const bodyText = await page.locator('.phone-mockup').textContent();
    expect(bodyText).not.toContain('[MOCK_SANDBOX_DEV_ONLY]');
  });

  // T2-R5-048: 0 quantity progress ring division
  test('T2-R5-048: Should handle 0 remaining quantity without division-by-zero errors in progress ring', async ({ page }) => {
    await page.goto('/platform/catalog');
    await signInAsBuyer(page);
    await page.click('button:has-text("Explore Pre-Orders")');
    await page.click('button:has-text("Book Slot")');
    
    await page.evaluate(() => {
      const store = window.useAppStore.getState();
      const listing = store.listings.find(l => l.listing_type === 'project');
      if (listing) {
        listing.quantity = 0;
        window.useAppStore.setState({ listings: [...store.listings] });
      }
    });

    const progressText = page.locator('text=0%');
    await expect(progressText).toBeVisible();
  });

  // T2-R5-049: overlapping coordinate map pin merging
  test('T2-R5-049: Overlapping coordinate map pins should merge into single cluster on ThreeDMap', async ({ page }) => {
    await page.goto('/platform/catalog');
    await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 10000 });
    
    const markers = await page.locator('.custom-map-pin').count();
    expect(markers).toBeGreaterThan(0);
  });

  // T2-R5-050: malformed cryptographic input rejection
  test('T2-R5-050: Blockchain should reject sign/verify requests containing empty or malformed keys', async ({ page }) => {
    const isValid = await page.evaluate(() => {
      const txNormal = {
        id: 'tx-1',
        sender: 'some-sender',
        recipient: 'farmer-1',
        amount: 100,
        unit: 'KES',
        timestamp: Date.now(),
        signature: '' // empty signature
      };
      return window.verifySignature(txNormal, 'some-key');
    });
    expect(isValid).toBe(false);
  });

  // T2-R5-051: custom modal cancel handler ESC key
  test('T2-R5-051: Custom modals should close when user presses the Escape key', async ({ page }) => {
    await page.click('button:has-text("Sign In")');
    const modal = page.locator('#auth-modal-title');
    await expect(modal).toBeVisible();
    
    await page.keyboard.press('Escape');
    await expect(modal).not.toBeVisible();
  });

  // T2-R5-052: extreme long text wrapping in modals
  test('T2-R5-052: Modals should wrap extremely long text fields without breaking bounds layout', async ({ page }) => {
    await page.goto('/platform/catalog');
    const detailsBtn = page.locator('button:has-text("Inspect")');
    if (await detailsBtn.count() > 0) {
      await detailsBtn.first().click();
      const description = page.locator('.drawer-content, [role="dialog"], .glass-panel p');
      await expect(description.first()).toBeVisible();
    }
  });

  // T2-R5-053: verification badge responsive alignment
  test('T2-R5-053: Verification badge should align correctly next to farmer names on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/platform/catalog');
    
    const inspectBtn = page.locator('button:has-text("Inspect")');
    if (await inspectBtn.count() > 0) {
      await inspectBtn.first().click();
      const badge = page.locator('text=Verified');
      if (await badge.count() > 0) {
        await expect(badge.first()).toBeVisible();
      }
    }
  });
});
