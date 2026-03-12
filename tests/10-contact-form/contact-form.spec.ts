// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
    test('Contact form submits successfully with valid data', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/contact
        await page.goto('https://ikyinsight.com/en/contact');

        // 2. Fill "Full Name" field (label id: "name")
        await page.getByLabel('Full Name').fill('Test User');

        // 3. Fill "Email Address" field (label id: "email")
        await page.getByLabel('Email Address').fill('test@example.com');

        // 4. Fill "Subject" field
        await page.getByLabel('Subject').fill('Test Subject');

        // 5. Fill "Message" field
        await page.getByLabel('Message').fill('This is a test message for quality assurance.');

        // 6. Click the "Send Message" button (exact text from DOM)
        await page.getByRole('button', { name: 'Send Message' }).click();

        // 7. Verify a success message or confirmation is displayed
        await expect(page.getByText(/success|thank you|message sent|received|sent/i)).toBeVisible({ timeout: 10000 });
    });

    test('Contact form validates required fields', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/contact
        await page.goto('https://ikyinsight.com/en/contact');

        // 2. Leave all fields empty and click submit
        await page.getByRole('button', { name: 'Send Message' }).click();

        // 3. The site uses native HTML5 browser validation ("Please fill out this field.")
        //    Check that the Name field is in an invalid state via validationMessage
        const nameInput = page.getByLabel('Full Name');
        const validationMessage = await nameInput.evaluate((el: HTMLInputElement) => el.validationMessage);
        expect(validationMessage).not.toBe('');
        // Common browser validation messages
        expect(validationMessage.toLowerCase()).toMatch(/fill|field|required|blank/i);
    });

    test('Contact form validates email format', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en/contact
        await page.goto('https://ikyinsight.com/en/contact');

        // 2. Fill required fields with an invalid email
        await page.getByLabel('Full Name').fill('Test User');
        await page.getByLabel('Email Address').fill('invalid-email');
        await page.getByLabel('Subject').fill('Test Subject');
        await page.getByLabel('Message').fill('Test message content.');

        // 3. Click "Send Message"
        await page.getByRole('button', { name: 'Send Message' }).click();

        // 4. Verify native email validation message (e.g. "Please include an '@'...")
        const emailInput = page.getByLabel('Email Address');
        const validationMessage = await emailInput.evaluate((el: HTMLInputElement) => el.validationMessage);
        expect(validationMessage).not.toBe('');
        // Should mention '@' or 'email'
        expect(validationMessage.toLowerCase()).toMatch(/@|email|address/i);
    });
});
