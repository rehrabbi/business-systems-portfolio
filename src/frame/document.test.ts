import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, test } from 'vitest'

const root = resolve(__dirname, '../..')
const html = readFileSync(resolve(root, 'index.html'), 'utf8')
const meta = (attr: string, name: string) =>
  html.match(new RegExp(`<meta ${attr}="${name}" content="([^"]+)"`))?.[1]

describe('the site page head', () => {
  test('has a favicon that exists', () => {
    expect(html).toContain('<link rel="icon" href="/favicon.svg" type="image/svg+xml" />')
    expect(existsSync(resolve(root, 'public/favicon.svg'))).toBe(true)
  })

  test('describes the site for link previews', () => {
    expect(meta('property', 'og:title')).toBe('Business Systems Portfolio')
    expect(meta('property', 'og:description')).toBe(meta('name', 'description'))
    expect(meta('property', 'og:type')).toBe('website')
    expect(meta('name', 'twitter:card')).toBe('summary_large_image')
  })

  test('shows a preview image that exists, at an absolute address', () => {
    const site = 'https://business-systems-portfolio.vercel.app'
    expect(meta('property', 'og:url')).toBe(`${site}/`)
    const image = meta('property', 'og:image')
    expect(image).toBe(`${site}/brand/og-image.jpg`)
    expect(meta('name', 'twitter:image')).toBe(image)
    expect(meta('property', 'og:image:width')).toBe('1200')
    expect(meta('property', 'og:image:height')).toBe('627')
    expect(meta('property', 'og:image:alt')).toBeTruthy()
    expect(existsSync(resolve(root, 'public/brand/og-image.jpg'))).toBe(true)
  })
})
