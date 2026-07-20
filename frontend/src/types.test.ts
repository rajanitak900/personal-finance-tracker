import { describe, expect, it } from 'vitest'
import { money, statusColor } from './types'

describe('money formatter', () => {
  it('formats USD currency', () => {
    expect(money(12.5)).toContain('12.50')
  })

  it('handles undefined as zero', () => {
    expect(money(undefined)).toContain('0.00')
  })
})

describe('statusColor', () => {
  it('maps budget statuses to CSS variables', () => {
    expect(statusColor('OK')).toBe('var(--good)')
    expect(statusColor('WARN')).toBe('var(--warn)')
    expect(statusColor('OVER')).toBe('var(--over)')
  })
})
