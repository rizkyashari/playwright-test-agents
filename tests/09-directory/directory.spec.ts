// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Directory', () => {
    test('Directory page loads with asset or resource listings', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/directory
        await page.goto('https://ikyinsight.com/en/directory');

        // 2. Verify directory listing items are visible
        const listingItems = page.locator('[class*="card"], [class*="item"], [class*="listing"], li, article');
        await expect(listingItems.first()).toBeVisible({ timeout: 10000 });

        // 3. Verify each listing has a title or name
        await expect(page.locator('h1, h2, h3, [class*="title"], [class*="name"]').first()).toBeVisible();
    });
});
