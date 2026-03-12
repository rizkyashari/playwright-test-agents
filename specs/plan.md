# Test Plan: ikyinsight.com

**URL:** https://ikyinsight.com/  
**Seed:** `seed.spec.ts`  
**Date:** 2026-03-12  

---

## 1. Navigation & Page Loading

### 1.1 Homepage loads successfully
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en`
2. Verify the hero section heading "Smart Financial Insights" is visible
3. Verify the "Start Analysis" button is visible
4. Verify the "Financial Tools" button is visible
5. Verify the header navigation links (Home, AI Analyst, Financial Tools, Market Scanner, Articles, Directory) are visible

**Expected:** Homepage fully loads with hero section, navigation, and market data tabs visible.

---

### 1.2 Navigation links route to correct pages
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en`
2. Click the "AI Analyst" navigation link
3. Verify URL changes to `/en/ai-analyst`
4. Click the browser back button
5. Click the "Financial Tools" navigation link
6. Verify URL changes to `/en/tools`
7. Click the browser back button
8. Click the "Market Scanner" navigation link
9. Verify URL changes to `/en/market-scanner`
10. Click the browser back button
11. Click the "Articles" navigation link
12. Verify URL changes to `/en/articles`
13. Click the browser back button
14. Click the "Directory" navigation link
15. Verify URL changes to `/en/directory`

**Expected:** Each navigation link routes to the correct URL.

---

### 1.3 Hero CTA buttons navigate correctly
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en`
2. Click the "Start Analysis" button in the hero section
3. Verify URL changes to `/en/ai-analyst`
4. Navigate back to `https://ikyinsight.com/en`
5. Click the "Financial Tools" button in the hero section
6. Verify URL changes to `/en/tools`

**Expected:** CTA buttons route to their respective pages.

---

## 2. Language Switcher

### 2.1 Switch from English to Indonesian
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en`
2. Locate the language switcher in the header
3. Click the "ID" (Indonesian) language option
4. Verify URL changes to `/id` (Indonesian route)
5. Verify page content updates to Indonesian language

**Expected:** Page switches to Indonesian language and URL reflects the language change.

---

### 2.2 Switch from Indonesian back to English
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/id`
2. Click the "EN" (English) language option
3. Verify URL changes to `/en`
4. Verify page content is in English

**Expected:** Page switches back to English.

---

## 3. Theme Toggle

### 3.1 Switch to dark mode
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en`
2. Click the theme toggle button in the header
3. Verify the page switches to dark mode (dark background applied)

**Expected:** Dark mode is applied to the page.

---

### 3.2 Switch back to light mode
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en` in dark mode
2. Click the theme toggle button again
3. Verify the page switches back to light mode

**Expected:** Light mode is restored.

---

## 4. Homepage Market Data Tabs

### 4.1 Crypto market data tab is active by default
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en`
2. Scroll down to the live market data section
3. Verify the "Crypto" tab is selected by default
4. Verify cryptocurrency price cards are visible

**Expected:** Crypto tab is active and shows cryptocurrency price data.

---

### 4.2 Switch between market data tabs
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en`
2. Scroll to the market data section
3. Click the "Commodities" tab
4. Verify commodities data is shown
5. Click the "Indonesian Stocks" tab
6. Verify Indonesian stock data is shown
7. Click the "US Stocks" tab
8. Verify US stock data is shown
9. Click the "Crypto" tab
10. Verify cryptocurrency data is shown again

**Expected:** Each tab displays relevant market data without page reload.

---

## 5. AI Analyst

### 5.1 AI Analyst page loads with all widgets
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/ai-analyst`
2. Verify the sentiment analysis textarea (`#sentiment-input`) is visible
3. Verify the "Analyze Sentiment" button is visible
4. Verify the Fear & Greed Index widget is visible
5. Verify the TradingView chart widget is visible

**Expected:** AI Analyst page fully loads with all interactive widgets.

---

### 5.2 Submit valid sentiment analysis query
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/ai-analyst`
2. Click on the sentiment analysis textarea (`#sentiment-input`)
3. Type "What is the current sentiment for Bitcoin BTC?"
4. Click the "Analyze Sentiment" button
5. Wait for up to 30 seconds for the AI response
6. Verify a sentiment score between -100 and +100 is displayed
7. Verify an analysis text/reasoning is displayed below the score

**Expected:** AI returns a sentiment score and detailed reasoning.

---

### 5.3 Sentiment input enforces maximum character limit (2000)
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/ai-analyst`
2. Click on the sentiment analysis textarea (`#sentiment-input`)
3. Type a string of exactly 2001 characters
4. Verify that only 2000 characters are accepted (character count indicator or input truncated)

**Expected:** Input is limited to 2000 characters; excess characters are not accepted.

---

### 5.4 Empty input validation
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/ai-analyst`
2. Ensure the sentiment textarea is empty
3. Click the "Analyze Sentiment" button
4. Verify that a validation error or warning message is displayed
5. Verify no API call is made with empty input

**Expected:** User is shown an error message and analysis does not proceed with empty input.

---

## 6. Financial Tools

### 6.1 Financial Tools page lists all calculators
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/tools`
2. Verify "Compound Interest" calculator link/card is visible
3. Verify "Savings Goal" calculator link/card is visible
4. Verify "Crypto Profit" calculator link/card is visible
5. Verify "MVRV Ratio" analysis tool is visible
6. Verify "Gold Valuation" tool is visible
7. Verify "Graham Number" tool is visible

**Expected:** All 6 tools/calculators are listed on the page.

---

### 6.2 Compound Interest Calculator – happy path
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/tools/compound-interest`
2. Enter `10000` in the "Initial Investment" field
3. Enter `500` in the "Monthly Contribution" field
4. Enter `8` in the "Annual Rate (%)" field
5. Enter `10` in the "Time Period (Years)" field
6. Select a compounding frequency (e.g., "Monthly")
7. Click the "Calculate" button
8. Verify that a result is displayed showing the projected total value
9. Verify the result is greater than the initial investment

**Expected:** Calculator computes and displays a result greater than the initial investment.

---

### 6.3 Compound Interest Calculator – reset clears form
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/tools/compound-interest`
2. Fill in all form fields with test values
3. Click the "Reset" button
4. Verify all form fields are cleared/reset to default values
5. Verify any previously displayed result is cleared

**Expected:** Reset clears all form inputs and removes the result.

---

### 6.4 Compound Interest Calculator – invalid input handling
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/tools/compound-interest`
2. Enter `-1000` in the "Initial Investment" field
3. Click the "Calculate" button
4. Verify a validation error is shown or negative values are rejected

**Expected:** Negative values trigger a validation error or are rejected.

---

## 7. Market Scanner

### 7.1 Market Scanner loads with asset list
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/market-scanner`
2. Verify the search input is visible
3. Verify the asset type filter is visible
4. Verify the valuation filter is visible
5. Verify at least one asset card or row is visible in the results list

**Expected:** Market Scanner loads with filters and displays asset data.

---

### 7.2 Search for a specific ticker
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/market-scanner`
2. Click the search input
3. Type "BTC"
4. Verify the results list filters to show only assets matching "BTC"
5. Verify non-matching assets are hidden from the list

**Expected:** Search correctly filters the asset list to matching results.

---

### 7.3 Filter by Asset Type – Stocks
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/market-scanner`
2. Click the "Asset Type" filter dropdown
3. Select "Stocks"
4. Verify only stock assets are displayed in the results
5. Verify no crypto assets are shown

**Expected:** Asset list filters to show only stocks.

---

### 7.4 Filter by Valuation – Undervalued
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/market-scanner`
2. Click the "Valuation" filter dropdown
3. Select "Undervalued"
4. Verify only undervalued assets are shown in the results

**Expected:** Results are filtered to show only undervalued assets.

---

### 7.5 Sort by Score
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/market-scanner`
2. Click the "Sort" option and select "Sort by Score"
3. Verify the assets are re-ordered by their valuation score

**Expected:** Asset list reorders by score.

---

## 8. Articles

### 8.1 Articles page loads with content
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/articles`
2. Verify at least one article card or listing is visible
3. Verify each article card shows a title
4. Verify each article card has a clickable link or "Read More" button

**Expected:** Articles page loads and displays article listings.

---

### 8.2 Article opens to correct detail or external link
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/articles`
2. Click the first article's "Read More" or title link
3. Verify the page navigates to the article detail or an external URL (e.g., YouTube)
4. Verify the article content is visible

**Expected:** Clicking an article navigates to its content.

---

## 9. Directory

### 9.1 Directory page loads with asset or resource listings
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/directory`
2. Verify directory listing items are visible
3. Verify each listing has a title or name

**Expected:** Directory page loads and displays its listing content.

---

## 10. Contact Form

### 10.1 Contact form submits successfully with valid data
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/contact`
2. Enter "Test User" in the "Full Name" field
3. Enter "test@example.com" in the "Email Address" field
4. Enter "Test Subject" in the "Subject" field
5. Enter "This is a test message for quality assurance." in the "Message" field
6. Click the "Submit" button
7. Verify a success message or confirmation is displayed

**Expected:** Form submits and a success confirmation is shown.

---

### 10.2 Contact form validates required fields
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/contact`
2. Leave all fields empty
3. Click the "Submit" button
4. Verify validation errors are shown for the required fields (Full Name, Email, Subject, Message)

**Expected:** Form does not submit and shows validation errors for all required fields.

---

### 10.3 Contact form validates email format
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en/contact`
2. Enter "Test User" in the "Full Name" field
3. Enter "invalid-email" (not a valid email) in the "Email Address" field
4. Enter "Test Subject" and a message
5. Click "Submit"
6. Verify an email validation error is shown

**Expected:** Invalid email format triggers a validation error message.

---

## 11. Footer

### 11.1 Footer legal links are functional
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en`
2. Scroll to the footer
3. Click the "Privacy Policy" link
4. Verify it navigates to the privacy policy page
5. Navigate back
6. Click the "Disclaimer" link
7. Verify it navigates to the disclaimer page
8. Navigate back
9. Click the "About Us" link
10. Verify it navigates to `/en/about`

**Expected:** All footer legal links navigate to their respective pages.

---

### 11.2 Footer social links open in new tab
**Seed:** `seed.spec.ts`  
**Steps:**
1. Navigate to `https://ikyinsight.com/en`
2. Scroll to the footer
3. Verify the TikTok social link has `target="_blank"` attribute
4. Verify the YouTube social link has `target="_blank"` attribute
5. Verify the Instagram social link has `target="_blank"` attribute

**Expected:** All social links are configured to open in a new tab.
