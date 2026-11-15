import { test, expect } from '@playwright/test';

test('process stages expose the selected detail and support keyboard, translation and reduced motion', async ({ page }) => {
  await page.goto('/?lang=es');
  const buttons = page.locator('[data-process-trigger]');
  await expect(buttons.first()).toBeEnabled();
  await buttons.nth(2).click();
  await expect(buttons.nth(2)).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#process-detail-2')).toBeVisible();
  await expect(page.locator('#process-detail-0')).toBeHidden();
  await expect(page.locator('[data-process-deliverable]')).toHaveText('Avances funcionales para revisar.');
  await page.keyboard.press('End');
  await expect(buttons.last()).toBeFocused();
  await expect(page.locator('#process-detail-3')).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await expect(buttons.first()).toBeFocused();
  await page.locator('[data-language-option="en"]').click();
  await expect(page.locator('[data-process-deliverable]')).toHaveText('A map of the current process.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await buttons.nth(1).click();
  await expect(page.locator('[data-process-deliverable]')).toHaveText('A scope and acceptance criteria.');
  expect(await page.locator('[data-process-deliverable]').evaluate(el => el.getAnimations().length)).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('all process descriptions are readable without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL + '/');
  for (let index = 0; index < 4; index++) await expect(page.locator(`#process-detail-${index}`)).toBeVisible();
  await context.close();
});
