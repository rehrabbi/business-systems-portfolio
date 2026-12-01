import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('a slide in a smaller window is scaled to fit, with nothing cut off', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto('/p/fixture/slides/before-after')
  const stage = page.getByTestId('slide-stage')
  await expect(stage).toBeVisible()
  const box = await stage.boundingBox()
  expect(box).not.toBeNull()
  if (!box) return
  expect(box.x).toBeGreaterThanOrEqual(0)
  expect(box.y).toBeGreaterThanOrEqual(0)
  expect(box.x + box.width).toBeLessThanOrEqual(1280)
  expect(box.y + box.height).toBeLessThanOrEqual(720)
  expect(box.width / box.height).toBeCloseTo(16 / 9, 2)
})

test('a slide address opened directly loads that slide', async ({ page }) => {
  const response = await page.goto('/p/fixture/slides/screen')
  expect(response?.status()).toBe(200)
  await expect(page.getByText('The main screen, 2 of 2')).toBeVisible()
})

test('the slide is marked ready once fonts and motion have settled', async ({ page }) => {
  await page.goto('/p/fixture/slides/before-after')
  await expect(page.getByTestId('slide-stage')).toHaveAttribute('data-slide-ready', 'true', {
    timeout: 5_000,
  })
})

for (const path of ['/', '/p/fixture']) {
  test(`no accessibility problems on ${path}`, async ({ page }) => {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
  })
}

test('the page never scrolls sideways on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  for (const path of ['/', '/p/fixture']) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow, path).toBeLessThanOrEqual(0)
  }
})

test('a swipe that starts on the compare box can still scroll the page', async ({ page }) => {
  await page.goto('/p/fixture')
  const box = page.locator('.compare-box')
  await expect(box).toBeVisible()
  // pan-y hands vertical swipes to the browser; sideways drags still reach the divider.
  expect(await box.evaluate((el) => getComputedStyle(el).touchAction)).toBe('pan-y')
})
