export async function performAction(page, action) {
    console.log("Executing:", action);
  
    if (action.type === "goto") {
      await page.goto(action.url);
    }
  
    if (action.type === "click") {
      await page.click(action.selector);
    }
  
    if (action.type === "type") {
      await page.fill(action.selector, action.text);
    }
  }