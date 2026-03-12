// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Language Switcher', () => {
    test('Switch from English to Indonesian', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en
        await page.goto('https://ikyinsight.com/en');

        // 2. Click the "ID" language button (aria-label: "Switch to Indonesian")
        await page.getByRole('button', { name: 'Switch to Indonesian' }).click();

        // 3. Verify URL changes to /id route
        await expect(page).toHaveURL(/\/id/);

        // 4. Verify page content updates to Indonesian language
        await expect(page.getByRole('navigation').getByRole('link', { name: /Beranda|Analis|Alat/i }).first()).toBeVisible();
    });

    test('Switch from Indonesian back to English', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/id
        await page.goto('https://ikyinsight.com/id');

        // 2. Click the "EN" language button (aria-label: "Switch to English")
        await page.getByRole('button', { name: 'Switch to English' }).click();

        // 3. Verify URL changes to /en
        await expect(page).toHaveURL(/\/en/);

        // 4. Verify page content is in English
        await expect(page.getByText('Smart Financial Insights')).toBeVisible();
    });
});
