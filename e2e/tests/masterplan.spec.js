import { test, expect } from "@playwright/test";

test("Vista Garden landing page switches the masterplan day/night preview", async ({ page }) => {
  await page.goto("/en");
  const preview = page.locator("#masterplan-preview img");
  await expect(preview).toHaveAttribute("src", /vg-masterplan-day-1920/);
  await page.getByRole("button", { name: "Night", exact: true }).click();
  await expect(preview).toHaveAttribute("src", /vg-masterplan-night-1920/);
  await page.getByRole("button", { name: "Day", exact: true }).click();
  await expect(preview).toHaveAttribute("src", /vg-masterplan-day-1920/);
});

test("interactive masterplan loads, warns about sample prices and opens a building", async ({ page }) => {
  await page.goto("/en/masterplan");
  await expect(page.getByText(/Prices, availability and payment plans/)).toBeVisible();
  const selector = page.frameLocator('iframe[title="Vista Garden interactive masterplan"]');
  await expect(selector.locator("body")).toContainText("Vista Garden");
  await selector.locator("button.pin").first().click({ force: true });
  await expect(selector.locator("body")).toContainText("Total area");
});

test("legacy selector URL redirects to the masterplan", async ({ page }) => {
  await page.goto("/en/selector");
  await expect(page).toHaveURL(/\/en\/masterplan$/);
  await expect(page.locator("iframe[title='Vista Garden interactive masterplan']")).toBeVisible();
});

test("asset manager exposes inventory but protects upload management", async ({ page, request }) => {
  const inventory = await request.get("/demo/selector/inventory.json");
  expect(inventory.ok()).toBeTruthy();
  const data = await inventory.json();
  expect(data.buildings).toHaveLength(62);
  expect(data.buildings.reduce((sum, item) => sum + item.units.length, 0)).toBe(166);
  const session = await request.get("/api/admin/session");
  expect(await session.json()).toEqual({ authenticated: false });
  const protectedAssets = await request.get("/api/admin/assets");
  expect(protectedAssets.status()).toBe(401);
  const publicAssets = await request.get("/api/masterplan/assets");
  expect(publicAssets.ok()).toBeTruthy();
  expect(Array.isArray((await publicAssets.json()).assets)).toBeTruthy();
  await page.goto("/en/admin");
  await page.getByRole("tab", { name: "Architecture files" }).click();
  await expect(page.getByLabel("Admin password")).toBeVisible();
});
