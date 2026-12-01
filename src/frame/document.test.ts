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
    expect(meta('name', 'twitter:card')).toBe('summary')
  })
})
