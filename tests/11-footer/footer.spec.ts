// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Footer', () => {
    test('Footer legal links are functional', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en
        await page.goto('https://ikyinsight.com/en');

        // 2. Scroll to the footer
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

        // 3. Click the "Privacy Policy" link
        await page.getByRole('link', { name: /Privacy Policy/i }).click();

        // 4. Verify it navigates to the privacy policy page
        await expect(page).toHaveURL(/privacy/i);

        // 5. Navigate back
        await page.goBack();
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

        // 6. Click the "Disclaimer" link
        await page.getByRole('link', { name: /Disclaimer/i }).click();

        // 7. Verify it navigates to the disclaimer page
        await expect(page).toHaveURL(/disclaimer/i);

        // 8. Navigate back
        await page.goBack();
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

        // 9. Click the "About Us" link
        await page.getByRole('link', { name: /About Us|About/i }).last().click();

        // 10. Verify it navigates to /en/about
        await expect(page).toHaveURL(/\/en\/about/);
    });

    test('Footer social links open in new tab', async ({ page }) => {
        // 1. Navigate to https://ikyinsight.com/en
        await page.goto('https://ikyinsight.com/en');

        // 2. Scroll to the footer
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

        // 3. Verify the TikTok social link has target="_blank"
        const tiktokLink = page.getByRole('link', { name: /tiktok/i });
        await expect(tiktokLink).toHaveAttribute('target', '_blank');

        // 4. Verify the YouTube social link has target="_blank"
        const youtubeLink = page.getByRole('link', { name: /youtube/i });
        await expect(youtubeLink).toHaveAttribute('target', '_blank');

        // 5. Verify the Instagram social link has target="_blank"
        const instagramLink = page.getByRole('link', { name: /instagram/i });
        await expect(instagramLink).toHaveAttribute('target', '_blank');
    });
});
