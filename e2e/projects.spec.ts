import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

/** Every project page: it loads, its demo shows, and it passes an accessibility scan. */
const SLUGS = [
  'inventory',
  'attendance',
  'orders',
  'rsvp',
  'partner-prices',
  'booking',
  'leave',
  'quotes',
  'dispatch',
  'purchasing',
  'tickets',
  'assets',
]

for (const slug of SLUGS) {
  test(`the ${slug} project page loads its demo with no accessibility problems`, async ({
    page,
  }) => {
    // Scan the settled screen: entrance motion fades text in, which reads as low contrast mid-way.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(`/p/${slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const demo = page.getByRole('region', { name: 'The fix, working' })
    await expect(demo.locator('.design-canvas')).toBeVisible()
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
  })

  test(`the ${slug} slides both load`, async ({ page }) => {
    for (const id of ['before-after', 'screen']) {
      const response = await page.goto(`/p/${slug}/slides/${id}`)
      expect(response?.status()).toBe(200)
      await expect(page.getByTestId('slide-stage')).toBeVisible()
    }
  })
}

test('no project page scrolls sideways on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  for (const slug of SLUGS) {
    await page.goto(`/p/${slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow, slug).toBeLessThanOrEqual(0)
  }
})
