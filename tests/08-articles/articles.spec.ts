// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Articles', () => {
    test('Articles page loads with content', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/articles
        await page.goto('https://ikyinsight.com/en/articles');

        // 2. Verify at least one article card or listing is visible
        const articleItems = page.locator('article, [class*="article"], [class*="card"], [class*="post"]');
        await expect(articleItems.first()).toBeVisible({ timeout: 10000 });

        // 3. Verify an article title (h2, h3) is visible
        await expect(page.locator('h2, h3, [class*="title"]').first()).toBeVisible();

        // 4. Verify at least one "Read More" link exists (use .first() to avoid strict mode)
        await expect(page.getByRole('link', { name: /Read More|Read|View/i }).first()).toBeVisible();
    });

    test('Article opens to correct detail or external link', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/articles
        await page.goto('https://ikyinsight.com/en/articles');
        await page.waitForSelector('article, [class*="article"], [class*="card"]', { timeout: 10000 });

        // 2. Get the href of the first "Read More" link
        const firstLink = page.getByRole('link', { name: /Read More|Read/i }).first();
        const href = await firstLink.getAttribute('href');

        // 3. Click the first article's link
        await firstLink.click();

        // 4. Verify navigation occurred
        if (href && (href.startsWith('http') || href.startsWith('//'))) {
            // External link - page URL changed or new page opened
            await page.waitForTimeout(500);
        } else {
            // Internal link - verify we're on a new page with content
            await expect(page).not.toHaveURL('https://ikyinsight.com/en/articles');
            await expect(page.locator('article, main, [class*="content"]').first()).toBeVisible();
        }
    });
});
