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

for (const path of ['/', '/p/fixture', '/services', '/how-we-work']) {
  test(`no accessibility problems on ${path}`, async ({ page }) => {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
  })
}

test('the page never scrolls sideways on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  for (const path of ['/', '/p/fixture', '/services', '/how-we-work']) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow, path).toBeLessThanOrEqual(0)
  }
})

test('a swipe that starts on the compare picture or the line can still scroll the page', async ({
  page,
}) => {
  await page.goto('/p/fixture')
  // The real page, not its dark before copy.
  const box = page.locator('.ol-after .op-pic')
  await expect(box).toBeVisible()
  // pan-y hands vertical swipes to the browser; sideways drags still reach the line.
  expect(await box.evaluate((el) => getComputedStyle(el).touchAction)).toBe('pan-y')
  const grab = page.locator('.ol-grab')
  expect(await grab.evaluate((el) => getComputedStyle(el).touchAction)).toBe('pan-y')
})

test('dragging the line on the home page moves it for every band', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a mouse drag; touch is covered by the unit tests')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const handle = page.getByRole('slider', { name: 'Compare before and after' })
  await expect(handle).toHaveAttribute('aria-valuenow', '46')
  const box = await handle.boundingBox()
  if (!box) throw new Error('no handle')
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2 + 288, box.y + box.height / 2, { steps: 6 })
  await page.mouse.up()
  // 1440 wide: 288 px is 20 percent.
  await expect(handle).toHaveAttribute('aria-valuenow', '66')
  // The dark before copy now reaches further right over the bands.
  const before = page.locator('.ol-before')
  await expect.poll(() => before.evaluate((el) => getComputedStyle(el).clipPath)).toContain('34%')
})

test('on a phone the demo opens full size with no accessibility problems', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'wide screens show the demo near full size, with no button')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/p/tickets')
  await page.getByRole('button', { name: 'Open full size' }).click()
  const full = page.getByRole('dialog', { name: 'Full size demo' })
  await expect(full.locator('.design-canvas')).toBeVisible()
  // Three quarters of the 1440 px design: wider than the phone, so the view scrolls sideways.
  expect((await full.locator('.design-canvas').boundingBox())?.width).toBe(1080)
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
  await page.keyboard.press('Escape')
  await expect(full).toHaveCount(0)
})
