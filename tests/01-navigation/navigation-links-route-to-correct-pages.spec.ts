// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Navigation & Page Loading', () => {
    test('Navigation links route to correct pages', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en
        await page.goto('https://ikyinsight.com/en');

        // 2. Click the "AI Analyst" navigation link
        await page.getByRole('navigation').getByRole('link', { name: /AI Analyst/i }).click();

        // 3. Verify URL changes to /en/ai-analyst
        await expect(page).toHaveURL(/\/en\/ai-analyst/);

        // 4. Click the browser back button
        await page.goBack();

        // 5. Click the "Financial Tools" navigation link
        await page.getByRole('navigation').getByRole('link', { name: /Financial Tools/i }).click();

        // 6. Verify URL changes to /en/tools
        await expect(page).toHaveURL(/\/en\/tools/);

        // 7. Click the browser back button
        await page.goBack();

        // 8. Click the "Market Scanner" navigation link
        await page.getByRole('navigation').getByRole('link', { name: /Market Scanner/i }).click();

        // 9. Verify URL changes to /en/market-scanner
        await expect(page).toHaveURL(/\/en\/market-scanner/);

        // 10. Click the browser back button
        await page.goBack();

        // 11. Click the "Articles" navigation link
        await page.getByRole('navigation').getByRole('link', { name: /Articles/i }).click();

        // 12. Verify URL changes to /en/articles
        await expect(page).toHaveURL(/\/en\/articles/);

        // 13. Click the browser back button
        await page.goBack();

        // 14. Click the "Directory" navigation link
        await page.getByRole('navigation').getByRole('link', { name: /Directory/i }).click();

        // 15. Verify URL changes to /en/directory
        await expect(page).toHaveURL(/\/en\/directory/);
    });
});
