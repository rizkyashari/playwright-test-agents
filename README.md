# Playwright Test Agents

Playwright Test Agents are a suite of AI-powered agents designed to automate the entire lifecycle of Playwright end-to-end testing—from initial planning and test generation to automatic fixing (healing) of broken tests.

## 🤖 Agent Types & Functionality

The project uses three specialized agents that work together in a pipeline:

| Agent | Purpose | Primary Functionality |
| :--- | :--- | :--- |
| **Planner** | **Test Planning** | Navigates the application, explores the UI, documents user flows, and generates a structured test plan in Markdown format. |
| **Generator** | **Code Generation** | Reads the test plan, executes steps in a live browser to verify locators, and generates ready-to-use Playwright TypeScript test files (`.spec.ts`). |
| **Healer** | **Maintenance** | Automatically debugs failing tests, analyzes the cause (e.g., changed selectors or assertions), and updates the test code to make it pass. |

---

## ⚙️ Setup & Requirements

### 1. Install Claude Code
The agents are powered by **Claude Code** (Anthropic's CLI for AI-assisted coding).
```bash
npm install -g @anthropic-ai/claude-code
```

### 2. Initialize Agents
Initialize the standard agent definitions and MCP configuration:
```bash
npx playwright init-agents --loop=claude
```

### 3. Launch Claude
Launch the Claude interface to interact with your agents:
```bash
claude
```

---

## 📁 Project Structure

- **`.claude/agents/`**: Contains the instructions (`.md`) for each agent type.
- **`.mcp.json`**: Configures the Model Context Protocol (MCP) server that gives agents control over a live Playwright browser.
- **`specs/`**: The default directory where the **Planner** saves test plans.
- **`tests/`**: The directory for generated Playwright test files.
- **`seed.spec.ts`**: A global setup file for common tasks like authentication or data seeding.

---

## 📖 Case Study: ikyinsight.com

In this project, we used the agents to build a comprehensive test suite for **ikyinsight.com**.

### Step 1: Planning
We tasked the **Planner** to explore the site and create a coverage plan.
> **Prompt:** "Use playwright-test-planner to create a test plan for https://ikyinsight.com/"

The Planner generated **28 test scenarios** covering:
- **Core Navigation**: Homepage loading, header links, and hero CTAs.
- **UI Features**: Language switcher (EN/ID) and Light/Dark mode transitions.
- **Financial Tools**: AI Sentiment Analyst and Compound Interest Calculator.
- **Market Monitoring**: Market Scanner filters and search functionality.
- **Content & Support**: Articles, Directory, and Contact Form validation.

### Step 2: Generation
The **Generator** then converted these scenarios into functional TypeScript code.
> **Prompt:** "Use playwright-test-generator to generate tests from specs/plan.md"

It created **13 spec files**, properly organized into directories by section, using best-practice Playwright locators.

### Step 3: Healing
After running the suite, several tests initially failed due to:
- **Strict Mode Violations**: Multi-match results for generic selectors like "Read More".
- **Dynamic Content**: Differences between the initial exploration and the live site state.

We used the **Healer** to fix these automatically.
> **Prompt:** "Use playwright-test-healer to fix failing tests"

The Healer inspected the live DOM, updated locators to use unique `aria-label` or `data-slot` attributes, and verified the fixes by re-running the tests.

---

## 🛠️ Commands Reference

- **Install Playwright Browsers**: `npx playwright install`
- **Run All Tests**: `npx playwright test`
- **Run with UI**: `npx playwright test --ui`
# playwright-test-agents
