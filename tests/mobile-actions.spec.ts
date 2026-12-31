import { expect } from "@playwright/test";
import { test } from "./demo-options";
import { users } from "../lib/users";

test("every row action can be reached on a 375px phone", async ({ page, demoPath }) => {
  await page.goto(demoPath);

  const rows = page.getByTestId("user-row").filter({ visible: true });
  await expect(rows).toHaveCount(users.length);

  // Measure first, before any click. Playwright scrolls to a button before
  // clicking it, even inside `overflow: hidden`, which would hide the bug.
  const cutOff: string[] = [];
  for (const [index, user] of users.entries()) {
    for (const action of ["Edit", "Delete"]) {
      const box = await rows.nth(index).getByRole("button", { name: action }).boundingBox();
      if (!box || box.x < 0 || box.x + box.width > 375) cutOff.push(`${action} ${user.name}`);
    }
  }
  expect(cutOff, "buttons outside the 375px screen").toEqual([]);

  for (const [index, user] of users.entries()) {
    for (const action of ["Edit", "Delete"]) {
      await rows.nth(index).getByRole("button", { name: action }).click();
      await expect(page.getByRole("status")).toHaveText(`${action} selected: ${user.name}`);
    }
  }

  const sidewaysScroll = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(sidewaysScroll, "page must not scroll sideways").toBe(0);
});
