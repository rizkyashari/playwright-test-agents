// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Financial Tools', () => {
    test('Financial Tools page lists all calculators', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/tools
        await page.goto('https://ikyinsight.com/en/tools');

        // 2. Verify all 6 tools are listed (exact headings from DOM inspection)
        await expect(page.getByText('Compound Interest Calculator')).toBeVisible();
        await expect(page.getByText('Savings Goal Calculator')).toBeVisible();
        await expect(page.getByText('Crypto Profit Calculator')).toBeVisible();
        await expect(page.getByText('MVRV Ratio (Crypto)')).toBeVisible();
        await expect(page.getByText('Gold Valuation')).toBeVisible();
        await expect(page.getByText('Graham Number (US Stocks)')).toBeVisible();
    });

    test('Compound Interest Calculator – happy path', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/tools/compound-interest
        await page.goto('https://ikyinsight.com/en/tools/compound-interest');

        // 2. Enter 10000 in the "Initial Investment ($)" field
        await page.getByLabel('Initial Investment ($)').fill('10000');

        // 3. Enter 500 in the "Monthly Contribution ($)" field
        await page.getByLabel('Monthly Contribution ($)').fill('500');

        // 4. Enter 8 in the "Annual Interest Rate (%)" field (exact label from DOM)
        await page.getByLabel('Annual Interest Rate (%)').fill('8');

        // 5. Enter 10 in the "Time Period (Years)" field
        await page.getByLabel('Time Period (Years)').fill('10');

        // 6. Select Compounding Frequency (already defaults to Monthly, click to confirm)
        // Compounding Frequency is a select/combobox - leave at default or select Monthly
        const freqTrigger = page.getByRole('combobox');
        if (await freqTrigger.count() > 0) {
            await freqTrigger.first().click();
            const monthlyOption = page.getByRole('option', { name: 'Monthly' });
            if (await monthlyOption.count() > 0) {
                await monthlyOption.click();
            }
        }

        // 7. Click the "Calculate" button
        await page.getByRole('button', { name: 'Calculate' }).click();

        // 8. Verify the "Investment Result" card is displayed
        await expect(page.getByText('Investment Result')).toBeVisible();

        // 9. Verify "Total Final Value" is shown and greater than initial investment
        await expect(page.getByText('Total Final Value')).toBeVisible();
        const resultText = await page.locator('text=/\\$[\\d,]+\\.\\d{2}/').first().textContent();
        if (resultText) {
            const amount = parseFloat(resultText.replace(/[$,]/g, ''));
            expect(amount).toBeGreaterThan(10000);
        }
    });

    test('Compound Interest Calculator – reset clears form', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/tools/compound-interest
        await page.goto('https://ikyinsight.com/en/tools/compound-interest');

        // 2. Fill in form fields with test values
        await page.getByLabel('Initial Investment ($)').fill('5000');
        await page.getByLabel('Monthly Contribution ($)').fill('200');
        await page.getByLabel('Annual Interest Rate (%)').fill('6');
        await page.getByLabel('Time Period (Years)').fill('5');

        // 3. Click the "Reset" button
        await page.getByRole('button', { name: 'Reset' }).click();

        // 4. Verify form fields are cleared
        await expect(page.getByLabel('Initial Investment ($)')).toHaveValue('');

        // 5. Verify the Investment Result card is no longer visible
        await expect(page.getByText('Investment Result')).not.toBeVisible();
    });

    test('Compound Interest Calculator – invalid input handling', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/tools/compound-interest
        await page.goto('https://ikyinsight.com/en/tools/compound-interest');

        // 2. Enter -1000 in the "Initial Investment ($)" field
        await page.getByLabel('Initial Investment ($)').fill('-1000');

        // 3. Click the "Calculate" button
        await page.getByRole('button', { name: 'Calculate' }).click();

        // 4. Check: either an error message is shown, or browser validation blocks it,
        //    or the field value is sanitized to a positive number
        const inputValue = await page.getByLabel('Initial Investment ($)').inputValue();
        const validationMessage = await page.getByLabel('Initial Investment ($)').evaluate(
            (el: HTMLInputElement) => el.validationMessage
        );
        const hasVisibleError = await page.getByText(/invalid|error|positive|must be/i).isVisible().catch(() => false);

        // One of these should be true: input rejected, browser validation, or custom error
        expect(
            validationMessage !== '' || hasVisibleError || !inputValue.startsWith('-')
        ).toBeTruthy();
    });
});
