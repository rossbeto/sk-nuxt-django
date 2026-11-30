import {expect, test} from "@playwright/test";

test("add a note through the Nuxt app and the Django API", async ({page}) => {
  const title = `e2e-${Date.now()}`;
  await page.goto("/");
  await page.getByTestId("title").fill(title);
  await page.getByTestId("add").click();
  await expect(page.getByTestId("note").filter({hasText: title})).toBeVisible();
});
