import { expect, test } from '@playwright/test'

test('the home page loads with the site name', async ({ page }) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Business Systems Portfolio' }),
  ).toBeVisible()
})

test('a deep link loads the app, not a server error', async ({ page }) => {
  const response = await page.goto('/p/missing')
  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', { name: 'Project not found' })).toBeVisible()
})
