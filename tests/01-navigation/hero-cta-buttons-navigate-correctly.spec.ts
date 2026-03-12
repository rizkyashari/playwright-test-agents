// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Navigation & Page Loading', () => {
    test('Hero CTA buttons navigate correctly', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en
        await page.goto('https://ikyinsight.com/en');

        // 2. Click the "Start Analysis" button in the hero section
        await page.getByRole('link', { name: /Start Analysis/i }).click();

        // 3. Verify URL changes to /en/ai-analyst
        await expect(page).toHaveURL(/\/en\/ai-analyst/);

        // 4. Navigate back to https://ikyinsight.com/en
        await page.goto('https://ikyinsight.com/en');

        // 5. Click the "Financial Tools" button in the hero section
        // Use first() to get the hero section button vs nav link
        await page.locator('main, section').getByRole('link', { name: /Financial Tools/i }).first().click();

        // 6. Verify URL changes to /en/tools
        await expect(page).toHaveURL(/\/en\/tools/);
    });
});
