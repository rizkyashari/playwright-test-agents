// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Homepage Market Data Tabs', () => {
    test('Crypto market data tab is active by default', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en
        await page.goto('https://ikyinsight.com/en');

        // 2. Scroll down to the live market data section
        await page.evaluate(() => window.scrollBy(0, 600));

        // 3. Verify the "Crypto" tab is active by default (data-state="active")
        const cryptoTab = page.getByRole('tab', { name: 'Crypto' });
        await expect(cryptoTab).toBeVisible();
        await expect(cryptoTab).toHaveAttribute('data-state', 'active');

        // 4. Verify content is shown for the active tab
        await expect(page.getByRole('tabpanel')).toBeVisible();
    });

    test('Switch between market data tabs', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en
        await page.goto('https://ikyinsight.com/en');

        // 2. Scroll to the market data section
        await page.evaluate(() => window.scrollBy(0, 600));

        // 3. Click the "Commodities" tab
        await page.getByRole('tab', { name: 'Commodities' }).click();

        // 4. Verify Commodities tab is now active
        await expect(page.getByRole('tab', { name: 'Commodities' })).toHaveAttribute('data-state', 'active');

        // 5. Click the "Indonesian Stocks" tab
        await page.getByRole('tab', { name: 'Indonesian Stocks' }).click();

        // 6. Verify Indonesian Stocks tab is active
        await expect(page.getByRole('tab', { name: 'Indonesian Stocks' })).toHaveAttribute('data-state', 'active');

        // 7. Click the "US Stocks" tab
        await page.getByRole('tab', { name: 'US Stocks' }).click();

        // 8. Verify US Stocks tab is active
        await expect(page.getByRole('tab', { name: 'US Stocks' })).toHaveAttribute('data-state', 'active');

        // 9. Click the "Crypto" tab again
        await page.getByRole('tab', { name: 'Crypto' }).click();

        // 10. Verify Crypto tab is active again
        await expect(page.getByRole('tab', { name: 'Crypto' })).toHaveAttribute('data-state', 'active');
    });
});
