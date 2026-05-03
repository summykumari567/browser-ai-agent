import { launchBrowser } from "./agent/browser.js";
import { createPlan } from "./agent/planner.js";
import { performAction } from "./agent/actions.js";

async function run() {
  const task = "Go to google.com and search for Playwright";

  const { browser, page } = await launchBrowser();

  const steps = await createPlan(task);

  for (const step of steps) {
    await performAction(page, step);
  }

  console.log("Task completed");
}

run();