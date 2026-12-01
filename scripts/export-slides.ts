/**
 * Saves every slide of every project as a 1920 x 1080 PNG.
 *
 *   pnpm slides            build the site, serve it, and write slides/<number>-<slug>-<slide>.png
 *
 * Each slide is opened at exactly 1920 x 1080 with reduced motion on, and captured only once the
 * page marks it ready (fonts loaded, animations settled).
 */
import { type ChildProcess, spawn, spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

export interface SavedSlide {
  file: string
  readyBeforeCapture: boolean
}

/** The number of projects the All slides page says it lists; anything else is a clear error. */
export function projectCount(attr: string | null): number {
  const n = attr === null ? Number.NaN : Number(attr)
  if (!Number.isInteger(n) || n < 0) {
    throw new Error(`The All slides page did not say how many projects it lists (got ${attr}).`)
  }
  return n
}

/**
 * On Windows the server runs inside a shell, and ending the shell leaves Vite running and holding
 * the port, so the whole process tree is ended instead. Elsewhere a plain kill is enough (null).
 */
export function stopServerCommand(platform: string, pid: number): [string, string[]] | null {
  return platform === 'win32' ? ['taskkill', ['/pid', String(pid), '/T', '/F']] : null
}

function stopServer(server: ChildProcess) {
  const command = server.pid ? stopServerCommand(process.platform, server.pid) : null
  if (command) spawnSync(command[0], command[1], { stdio: 'ignore' })
  else server.kill()
}

export async function exportSlides(opts: {
  baseURL: string
  outDir: string
}): Promise<SavedSlide[]> {
  mkdirSync(opts.outDir, { recursive: true })
  const browser = await chromium.launch()
  try {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    })
    const page = await context.newPage()

    await page.goto(`${opts.baseURL}/slides`)
    const total = projectCount(
      await page.locator('[data-projects]').getAttribute('data-projects', { timeout: 15_000 }),
    )
    // Every project listed, and every project's slide links loaded.
    await page.waitForFunction(
      (n) =>
        document.querySelectorAll('.all-slides-project').length === n &&
        document.querySelectorAll('.all-slides-wait').length === 0,
      total,
    )
    const links = await page.locator('a[data-slide]').evaluateAll((els) =>
      els.map((a) => ({
        name: a.getAttribute('data-slide') ?? '',
        href: a.getAttribute('href') ?? '',
      })),
    )

    const saved: SavedSlide[] = []
    for (const link of links) {
      await page.goto(`${opts.baseURL}${link.href}?export`)
      const stage = page.getByTestId('slide-stage')
      await stage.waitFor()
      await page.waitForSelector('[data-slide-ready="true"]', { timeout: 15_000 })
      const ready = (await stage.getAttribute('data-slide-ready')) === 'true'
      const file = join(opts.outDir, `${link.name}.png`)
      await stage.screenshot({ path: file })
      saved.push({ file, readyBeforeCapture: ready })
    }
    return saved
  } finally {
    await browser.close()
  }
}

function run(cmd: string, args: string[]) {
  return spawn(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' })
}

async function main() {
  const port = 4291
  const build = run('pnpm', ['build'])
  const code = await new Promise<number | null>((done) => build.on('exit', done))
  if (code !== 0) process.exit(code ?? 1)

  const server = run('pnpm', ['exec', 'vite', 'preview', '--port', String(port), '--strictPort'])
  const baseURL = `http://localhost:${port}`
  try {
    for (let i = 0; i < 60; i++) {
      const up = await fetch(baseURL)
        .then((r) => r.ok)
        .catch(() => false)
      if (up) break
      await new Promise((r) => setTimeout(r, 500))
    }
    const outDir = resolve('slides')
    const saved = await exportSlides({ baseURL, outDir })
    console.log(`Saved ${saved.length} slides to ${outDir}`)
  } finally {
    stopServer(server)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
