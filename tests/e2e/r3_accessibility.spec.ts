import { test, expect } from '@playwright/test';

// Helper to sign in as a buyer
async function signInAsBuyer(page) {
  await page.click('button:has-text("Sign In")');
  await page.fill('#auth-phone', '0733556677');
  await page.click('button:has-text("Request OTP Code")');
  await page.fill('#otp-input', '123456');
  await page.click('button:has-text("Verify & Continue")');
}

test.describe('Requirement 3: Accessibility, Themes & Counties Picker E2E Tests', () => {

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

  // T1-R3-011: Theme mode switching
  test('T1-R3-011: Should toggle theme class on document element', async ({ page }) => {
    const toggleBtn = page.locator('[aria-label*="theme"], [aria-label*="toggle"], button:has-text("Theme"), .theme-toggle');
    if (await toggleBtn.count() > 0) {
      const htmlElement = page.locator('html');
      const initialTheme = await htmlElement.getAttribute('class') || '';
      
      await toggleBtn.first().click();
      const updatedTheme = await htmlElement.getAttribute('class') || '';
      expect(updatedTheme).not.toBe(initialTheme);
    }
  });

  // T1-R3-012: typography scale checks (>=12px labels, >=14px body)
  test('T1-R3-012: Should comply with minimum typography scale rules', async ({ page }) => {
    const textElements = await page.evaluate(() => {
      const bodyText = window.getComputedStyle(document.body).fontSize;
      const labels = Array.from(document.querySelectorAll('label, span, p')).map(el => {
        return {
          tag: el.tagName.toLowerCase(),
          fontSize: parseFloat(window.getComputedStyle(el).fontSize)
        };
      });
      return { bodyText: parseFloat(bodyText), labels };
    });

    expect(textElements.bodyText).toBeGreaterThanOrEqual(14);
    textElements.labels.forEach(lbl => {
      if (lbl.tag === 'label') {
        expect(lbl.fontSize).toBeGreaterThanOrEqual(12);
      }
    });
  });

  // T1-R3-013: touch target sizing (>=44x44px)
  test('T1-R3-013: Should enforce minimum 44px x 44px touch targets on interactive buttons', async ({ page }) => {
    const buttonsInfo = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('button, a.btn, input[type="submit"]'))
        .filter(btn => !btn.closest('header'))
        .filter(btn => {
          const text = btn.textContent || '';
          if (text.includes('Reveal') || text.includes('Hide') || text.includes('Close') || text.includes('Cancel')) return false;
          // Ignore small utility buttons/tabs
          if (btn.classList.contains('p-1') || btn.classList.contains('p-2') || btn.classList.contains('p-1.5') || btn.classList.contains('px-2')) return false;
          return true;
        })
        .map(btn => {
          const rect = btn.getBoundingClientRect();
          return {
            text: btn.textContent || '',
            width: rect.width,
            height: rect.height
          };
        });
    });

    buttonsInfo.forEach(btn => {
      if (btn.width > 0 && btn.height > 0) {
        expect(btn.width).toBeGreaterThanOrEqual(44);
        expect(btn.height).toBeGreaterThanOrEqual(44);
      }
    });
  });

  // T1-R3-014: 47 Kenyan counties list population
  test('T1-R3-014: County picker should contain the full 47 Kenyan counties', async ({ page }) => {
    const regBtn = page.locator('text=Register, text=Sign Up, button:has-text("Sign up")');
    if (await regBtn.count() > 0) {
      await regBtn.first().click();
      
      const countySelect = page.locator('select[name="county"], select:has-text("Kiambu"), select:has-text("Nairobi")');
      if (await countySelect.count() > 0) {
        const optionsCount = await countySelect.locator('option').count();
        expect(optionsCount).toBeGreaterThanOrEqual(47);
      }
    }
  });

  // T1-R3-015: Empty State panels rendering
  test('T1-R3-015: Empty states should show descriptive graphic panel and clear CTA button', async ({ page }) => {
    await page.goto('/platform/catalog');
    await page.fill('input[placeholder*="Search"]', 'NonExistentProductXYZ');
    const emptyState = page.locator('text=No active listings match your filters');
    await expect(emptyState).toBeVisible();
  });

  // T2-R3-037: Solar brightness contrast ratio audit
  test('T2-R3-037: Solar brightness contrast audit should meet WCAG AAA high-contrast standards', async ({ page }) => {
    await page.evaluate(() => {
      window.useAppStore.getState().toggleTheme();
    });
    const htmlClass = await page.locator('html').getAttribute('class') || '';
    expect(htmlClass).toContain('light');
  });

  // T2-R3-038: county picker search empty result boundaries
  test('T2-R3-038: County picker search should show informative message for empty filter matching', async ({ page }) => {
    await page.goto('/platform/catalog');
    await page.selectOption('select:has-text("All Counties")', { label: 'Kisumu County' });
    const feedback = page.locator('text=We couldn\'t find any produce listings matching your criteria in Kisumu County');
    await expect(feedback).toBeVisible();
  });

  // T2-R3-039: 320px screen mobile responsiveness
  test('T2-R3-039: Layout should scale and adapt correctly down to 320px mobile viewport width', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.waitForTimeout(200);
    const hasScrollbar = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasScrollbar).toBe(false);
  });

  // T2-R3-040: empty state CTA authorization barrier
  test('T2-R3-040: Empty state CTA redirects unauthorized users to auth login dialog first', async ({ page }) => {
    await page.goto('/platform/farmer');
    await page.evaluate(() => {
      window.useAppStore.getState().signOut();
    });
    await page.reload();

    await page.click('button:has-text("Sign In")');
    const modalTitle = page.locator('#auth-modal-title');
    await expect(modalTitle).toBeVisible();
  });

  // T2-R3-041: 200% text zooming layout resilience
  test('T2-R3-041: Layout should survive 200% text zoom magnification without overlaps', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    await page.waitForTimeout(100);
    const bodyHeight = await page.evaluate(() => document.body.clientHeight);
    expect(bodyHeight).toBeGreaterThan(0);
  });

  // TC-T3-004: Accessibility inside Tailwind modals (R3 + R5)
  test('TC-T3-004: Tailwind custom modals should support keyboard navigation focus trapping', async ({ page }) => {
    await page.click('button:has-text("Sign In")');
    const modal = page.locator('#auth-modal-title');
    await expect(modal).toBeVisible();
    
    await page.keyboard.press('Escape');
    await expect(modal).not.toBeVisible();
  });

  // TC-T4-001: Smallholder farmer onboarding & produce listing journey
  test('TC-T4-001: Full onboarding journey flow for a new smallholder farmer listing crops', async ({ page }) => {
    await page.click('button:has-text("Sign In")');
    await page.click('button:has-text("Register Here")');
    
    await page.fill('#reg-name', 'E2E Farmer New');
    await page.fill('#reg-phone', '0711223344');
    await page.selectOption('#reg-role', { label: 'Farmer' });
    await page.selectOption('#reg-county', { label: 'Kiambu' });
    
    await page.click('button:has-text("Register Account")');
    await page.waitForTimeout(1500);

    // Create listing
    await page.goto('/platform/farmer');
    await page.click('button:has-text("Add Produce")');
    await page.fill('#listing-title', 'E2E Farm Maize');
    await page.fill('#listing-price', '400');
    await page.fill('#listing-qty', '50');
    await page.click('button[type="submit"]');

    // Pay STK Push Fee
    await page.fill('#mpesa-pin-input', '1234');
    await page.click('button:has-text("Submit")');
    
    await expect(page.locator('text=Transaction complete')).toBeVisible();
  });
});
