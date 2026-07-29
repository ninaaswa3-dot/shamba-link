import { test, expect } from '@playwright/test';

test.describe('Enterprise Flow: B2B Procurement to Logistics', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the platform dashboard
    await page.goto('/platform/dashboard');
  });

  test('should navigate to RFQ Builder and render all steps correctly', async ({ page }) => {
    // Navigate to RFQ feature
    await page.goto('/platform/procurement/rfq');
    
    // Verify step 1
    await expect(page.locator('text=Request For Quote (RFQ)')).toBeVisible();
    await expect(page.locator('text=What are you sourcing?')).toBeVisible();
    
    // Fill step 1
    await page.getByPlaceholder('e.g., Q3 Maize Procurement for Nairobi Millers').fill('Enterprise Maize 500MT');
    await page.getByPlaceholder('e.g., White Maize Grade 1').fill('Grade 1 White');
    
    // Proceed to step 2
    await page.getByRole('button', { name: /Continue/i }).click();
    await expect(page.locator('text=Volume & Quality Requirements')).toBeVisible();
    
    // Fill step 2
    await page.getByPlaceholder('e.g., 500').fill('500');
    await page.getByPlaceholder(/List any specific certifications/i).fill('Must pass stringent Aflatoxin tests under KEBS standards.');
    
    // Proceed to step 3
    await page.getByRole('button', { name: /Continue/i }).click();
    await expect(page.locator('text=Logistics & Timeline')).toBeVisible();
    
    // Fill step 3
    await page.locator('input[type="date"]').fill('2026-08-15');
    
    // Proceed to step 4
    await page.getByRole('button', { name: /Continue/i }).click();
    await expect(page.locator('text=Ready to Broadcast')).toBeVisible();
    await expect(page.locator('text=Grade 1 White')).toBeVisible();
    await expect(page.locator('text=500 MT')).toBeVisible();
  });

  test('should load the AI Agronomist and simulate a response', async ({ page }) => {
    await page.goto('/platform/ai');
    
    await expect(page.locator('text=Shamba AI Agronomist')).toBeVisible();
    
    const input = page.getByPlaceholder('Ask the Agronomist');
    await input.fill('What is the best fertilizer for beans in Machakos?');
    
    await page.getByRole('button').filter({ has: page.locator('svg') }).last().click();
    
    // The user's message should appear
    await expect(page.locator('text=What is the best fertilizer for beans in Machakos?')).toBeVisible();
    
    // Wait for AI response mock (2500ms delay in component)
    await page.waitForTimeout(3000);
    
    // AI response should appear (mocked fallback in the component)
    await expect(page.locator('text=I understand. Based on current weather patterns in your region')).toBeVisible();
  });

  test('should render the Fleet Tracker with Leaflet Map', async ({ page }) => {
    await page.goto('/platform/logistics/fleet');
    
    await expect(page.locator('text=Live Fleet Tracking')).toBeVisible();
    await expect(page.locator('#fleet-map')).toBeVisible();
    
    // Verify stats
    await expect(page.locator('text=Active GPS')).toBeVisible();
  });
});
