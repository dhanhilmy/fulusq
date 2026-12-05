import { describe, expect, it } from 'vitest'
import { assertRupiah, formatRupiah, sum } from './money'

describe('formatRupiah', () => {
  it.each([
    [0, 'Rp0'],
    [500, 'Rp500'],
    [1000, 'Rp1.000'],
    [25000, 'Rp25.000'],
    [1083680, 'Rp1.083.680'],
    [1000000000, 'Rp1.000.000.000'],
  ])('formats %i as %s', (amount, expected) => {
    expect(formatRupiah(amount)).toBe(expected)
  })

  it('puts the minus sign before "Rp" for expenses', () => {
    expect(formatRupiah(-50000)).toBe('-Rp50.000')
  })

  it('treats -0 as 0', () => {
    expect(formatRupiah(-0)).toBe('Rp0')
  })

  it.each([1.5, Number.NaN, Number.POSITIVE_INFINITY])('rejects non-integer %s', (amount) => {
    expect(() => formatRupiah(amount)).toThrow(RangeError)
  })
})

describe('sum', () => {
  it('returns 0 for an empty list', () => {
    expect(sum([])).toBe(0)
  })

  it('adds income and expenses together', () => {
    expect(sum([5000000, -1083680, -25000])).toBe(3891320)
  })

  it('rejects a non-integer amount', () => {
    expect(() => sum([1000, 0.5])).toThrow(RangeError)
  })

  it('rejects a total that is too large to be exact', () => {
    expect(() => sum([Number.MAX_SAFE_INTEGER, 1])).toThrow(RangeError)
  })
})

describe('assertRupiah', () => {
  it('accepts whole numbers', () => {
    expect(() => assertRupiah(-1083680)).not.toThrow()
  })
})
