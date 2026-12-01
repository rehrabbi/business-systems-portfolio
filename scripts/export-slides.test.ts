import { describe, expect, test } from 'vitest'
import { projectCount, stopServerCommand } from './export-slides.ts'

describe('slide exporter', () => {
  test('on Windows it ends the whole preview server tree, not only the shell', () => {
    expect(stopServerCommand('win32', 4120)).toEqual(['taskkill', ['/pid', '4120', '/T', '/F']])
    expect(stopServerCommand('linux', 4120)).toBeNull()
  })

  test('a missing or broken project count on the All slides page is a clear error', () => {
    expect(projectCount('12')).toBe(12)
    expect(() => projectCount(null)).toThrow(/did not say how many projects/)
    expect(() => projectCount('twelve')).toThrow(/did not say how many projects/)
  })
})
