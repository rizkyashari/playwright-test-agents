// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Navigation & Page Loading', () => {
    test('Homepage loads successfully', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en
        await page.goto('https://ikyinsight.com/en');

        // 2. Verify the hero section heading "Smart Financial Insights" is visible
        await expect(page.getByText('Smart Financial Insights')).toBeVisible();

        // 3. Verify the "Start Analysis" button is visible
        await expect(page.getByRole('link', { name: 'Start Analysis' })).toBeVisible();

        // 4. Verify the "Financial Tools" button is visible in hero
        await expect(page.getByRole('link', { name: 'Financial Tools' }).first()).toBeVisible();

        // 5. Verify the header navigation links are visible
        const nav = page.getByRole('navigation');
        await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible();
        await expect(nav.getByRole('link', { name: 'AI Analyst' })).toBeVisible();
        await expect(nav.getByRole('link', { name: 'Financial Tools' })).toBeVisible();
        await expect(nav.getByRole('link', { name: 'Market Scanner' })).toBeVisible();
        await expect(nav.getByRole('link', { name: 'Articles' })).toBeVisible();
        await expect(nav.getByRole('link', { name: 'Directory' })).toBeVisible();
    });
});
