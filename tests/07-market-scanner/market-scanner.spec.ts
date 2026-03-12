// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Market Scanner', () => {
    test('Market Scanner loads with asset list', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/market-scanner
        await page.goto('https://ikyinsight.com/en/market-scanner');

        // 2. Verify the search input is visible (placeholder: "Search by ticker or name...")
        await expect(page.getByPlaceholder(/Search by ticker or name/i)).toBeVisible();

        // 3. Verify the asset type filter combobox is visible
        await expect(page.getByRole('combobox').first()).toBeVisible();

        // 4. Verify the valuation filter combobox is visible
        const comboboxes = page.getByRole('combobox');
        await expect(comboboxes.nth(1)).toBeVisible();

        // 5. Verify at least one asset card is visible (cards have data-slot="card")
        await page.waitForSelector('[data-slot="card"]', { timeout: 10000 });
        await expect(page.locator('[data-slot="card"]').first()).toBeVisible();
    });

    test('Search for a specific ticker', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/market-scanner
        await page.goto('https://ikyinsight.com/en/market-scanner');
        await page.waitForSelector('[data-slot="card"]', { timeout: 10000 });

        // 2. Click the search input and type "BTC"
        const search = page.getByPlaceholder(/Search by ticker or name/i);
        await search.click();
        await search.fill('BTC');

        // 3. Wait for filter to apply
        await page.waitForTimeout(500);

        // 4. Verify "Bitcoin" or "BTC" is visible in results
        await expect(page.getByText(/Bitcoin|BTC/i).first()).toBeVisible();

        // 5. Verify assets not related to BTC are no longer shown
        // (other asset tickers like AAPL, BBCA etc. should be hidden)
        await expect(page.getByText(/AAPL|BBCA|Gold|Ethereum/i)).not.toBeVisible();
    });

    test('Filter by Asset Type – IDX Stocks', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/market-scanner
        await page.goto('https://ikyinsight.com/en/market-scanner');
        await page.waitForSelector('[data-slot="card"]', { timeout: 10000 });

        // 2. Click the first combobox (Asset Type filter)
        await page.getByRole('combobox').first().click();

        // 3. Select "IDX Stocks" (exact option text from DOM inspection)
        await page.getByRole('option', { name: 'IDX Stocks' }).click();

        // 4. Wait for filter to apply
        await page.waitForTimeout(500);

        // 5. Verify IDX Stock badge is shown in results
        await expect(page.getByText(/IDX Stock/i).first()).toBeVisible();
    });

    test('Filter by Valuation – Undervalued', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/market-scanner
        await page.goto('https://ikyinsight.com/en/market-scanner');
        await page.waitForSelector('[data-slot="card"]', { timeout: 10000 });

        // 2. Click the second combobox (Valuation filter)
        await page.getByRole('combobox').nth(1).click();

        // 3. Select "Undervalued"
        await page.getByRole('option', { name: 'Undervalued' }).click();

        // 4. Wait and verify results contain Undervalued assets
        await page.waitForTimeout(500);
        await expect(page.getByText(/Undervalued/i).first()).toBeVisible();
    });

    test('Sort by Score', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/market-scanner
        await page.goto('https://ikyinsight.com/en/market-scanner');
        await page.waitForSelector('[data-slot="card"]', { timeout: 10000 });

        // 2. Click the Sort By combobox (3rd combobox)
        await page.getByRole('combobox').nth(2).click();

        // 3. Select "Score" from the Sort By dropdown
        await page.getByRole('option', { name: 'Score' }).click();

        // 4. Verify list still has items after sorting
        await page.waitForTimeout(500);
        await expect(page.locator('[data-slot="card"]').first()).toBeVisible();
    });
});
