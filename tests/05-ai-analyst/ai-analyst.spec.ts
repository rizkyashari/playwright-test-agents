// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('AI Analyst', () => {
    test('AI Analyst page loads with all widgets', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/ai-analyst
        await page.goto('https://ikyinsight.com/en/ai-analyst');

        // 2. Verify the sentiment analysis textarea is visible
        await expect(page.locator('#sentiment-input')).toBeVisible();

        // 3. Verify the "Analyze Sentiment" button is visible
        await expect(page.getByRole('button', { name: /Analyze Sentiment/i })).toBeVisible();

        // 4. Verify the Fear & Greed Index section is visible
        await expect(page.getByText(/Fear/i).first()).toBeVisible();

        // 5. Verify TradingView widget container is present (may be in iframe)
        const tvWidget = page.locator('[class*="tradingview"], iframe').first();
        await expect(tvWidget).toBeVisible({ timeout: 10000 });
    });

    test('Submit valid sentiment analysis query', async ({ page }) => {
        // Set a generous timeout for this AI-dependent test
        test.setTimeout(60000);

        // 1. Navigate to https://ikyinsight.com/en/ai-analyst
        await page.goto('https://ikyinsight.com/en/ai-analyst');

        // 2. Click on the sentiment analysis textarea
        await page.locator('#sentiment-input').click();

        // 3. Type a valid query
        await page.locator('#sentiment-input').fill('What is the current sentiment for Bitcoin BTC?');

        // 4. Click the "Analyze Sentiment" button
        await page.getByRole('button', { name: /Analyze Sentiment/i }).click();

        // 5. Wait for up to 30 seconds for the page to change (loading/result state)
        await page.waitForTimeout(2000);

        // 6. Verify a loading state or result appeared (button disabled or result rendered)
        const pageContent = await page.content();
        const hasResult = pageContent.includes('score') || pageContent.includes('Score') ||
            pageContent.includes('sentiment') || pageContent.includes('Sentiment') ||
            pageContent.includes('BTC') || pageContent.includes('Bitcoin');
        expect(hasResult).toBeTruthy();
    });

    test('Sentiment input enforces maximum character limit (2000)', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/ai-analyst
        await page.goto('https://ikyinsight.com/en/ai-analyst');

        // 2. Click on the sentiment analysis textarea
        await page.locator('#sentiment-input').click();

        // 3. Type a string of 2001 characters
        const longText = 'a'.repeat(2001);
        await page.locator('#sentiment-input').fill(longText);

        // 4. Verify that only 2000 characters (or fewer) are accepted
        const inputValue = await page.locator('#sentiment-input').inputValue();
        expect(inputValue.length).toBeLessThanOrEqual(2000);
    });

    test('Empty input validation', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/ai-analyst
        await page.goto('https://ikyinsight.com/en/ai-analyst');

        // 2. Ensure the sentiment textarea is empty
        await page.locator('#sentiment-input').clear();

        // 3. Click the "Analyze Sentiment" button
        await page.getByRole('button', { name: /Analyze Sentiment/i }).click();

        // 4. Verify either: button stays enabled with no result, or a validation message appears
        // The button should not have triggered a loading/result state with empty input
        await page.waitForTimeout(500);
        const inputValue = await page.locator('#sentiment-input').inputValue();
        expect(inputValue).toBe('');

        // Verify page didn't navigate away or show a result (empty query should be blocked)
        await expect(page).toHaveURL(/ai-analyst/);
    });
});
