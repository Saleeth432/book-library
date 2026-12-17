import { test, expect } from '@playwright/test';

const cardFor = (page, title) => page.locator('.book-card').filter({
  has: page.getByRole('heading', { name: title, exact: true }),
});

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('expanded state stays with its book after sorting', async ({ page }) => {
  const atomicHabits = cardFor(page, 'Atomic Habits');
  await atomicHabits.getByRole('button', { name: 'Read More', exact: true }).click();
  await expect(atomicHabits.getByRole('button', { name: 'Show Less', exact: true })).toBeVisible();

  await page.getByRole('combobox').nth(1).selectOption('oldest');

  await expect(atomicHabits.getByRole('button', { name: 'Show Less', exact: true })).toBeVisible();
  await expect(cardFor(page, '1984').getByRole('button', { name: 'Read More', exact: true })).toBeVisible();
});

test('expanded state stays with a book moved by search', async ({ page }) => {
  const deepWork = cardFor(page, 'Deep Work');
  await deepWork.getByRole('button', { name: 'Read More', exact: true }).click();
  await expect(deepWork.getByRole('button', { name: 'Show Less', exact: true })).toBeVisible();

  await page.getByRole('textbox', { name: 'Search books' }).fill('Deep Work');

  await expect(deepWork.getByRole('button', { name: 'Show Less', exact: true })).toBeVisible();
});

test('genre filtering does not give another book the expanded state', async ({ page }) => {
  await cardFor(page, 'Atomic Habits').getByRole('button', { name: 'Read More', exact: true }).click();
  await expect(cardFor(page, 'Atomic Habits').getByRole('button', { name: 'Show Less', exact: true })).toBeVisible();

  await page.getByRole('combobox').nth(0).selectOption('Fiction');

  await expect(cardFor(page, 'The Alchemist').getByRole('button', { name: 'Read More', exact: true })).toBeVisible();
});
