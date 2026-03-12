// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Theme Toggle', () => {
    test('Switch to dark mode', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en
        await page.goto('https://ikyinsight.com/en');

        // Ensure we start in light mode
        await page.evaluate(() => document.documentElement.classList.remove('dark'));

        // 2. Click the theme toggle button (aria-label: "Toggle Theme")
        await page.getByRole('button', { name: 'Toggle Theme' }).click();

        // 3. Verify dark mode is applied (dark class on html element)
        await expect(page.locator('html')).toHaveClass(/dark/);
    });

    test('Switch back to light mode', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en and force dark mode first
        await page.goto('https://ikyinsight.com/en');
        await page.evaluate(() => document.documentElement.classList.add('dark'));
        await expect(page.locator('html')).toHaveClass(/dark/);

        // 2. Click the theme toggle button to switch back to light
        await page.getByRole('button', { name: 'Toggle Theme' }).click();

        // 3. Verify the dark class is removed
        await expect(page.locator('html')).not.toHaveClass(/dark/);
    });
});
