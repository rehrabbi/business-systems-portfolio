import { mkdtempSync, readdirSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import { exportSlides } from '../scripts/export-slides.ts'

/** A PNG's width and height from its header. */
function pngSize(file: string) {
  const bytes = readFileSync(file)
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) }
}

test.skip(({ isMobile }) => isMobile, 'the exporter runs once, on desktop')

test('every slide is saved as an exact 1920 x 1080 PNG, after it is marked ready', async ({
  baseURL,
}) => {
  // Every slide waits for fonts and motion to settle, so a full export takes about two seconds a slide.
  test.setTimeout(180_000)
  const outDir = mkdtempSync(join(tmpdir(), 'slides-'))
  const saved = await exportSlides({ baseURL: baseURL ?? '', outDir })
  const files = readdirSync(outDir).sort()
  expect(files).toEqual(
    expect.arrayContaining(['0-fixture-before-after.png', '0-fixture-screen.png']),
  )
  // Two slides per listed project, each captured only after it was marked ready.
  expect(files).toHaveLength(saved.length)
  expect(saved.every((s) => s.readyBeforeCapture)).toBe(true)
  for (const f of files) expect(pngSize(join(outDir, f))).toEqual({ width: 1920, height: 1080 })
})
