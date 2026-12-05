/**
 * Money helpers.
 *
 * All money in FulusQ is stored as an INTEGER number of rupiah (IDR has no
 * cents in practice). Using integers avoids floating-point errors such as
 * 0.1 + 0.2 === 0.30000000000000004.
 *
 * Sign convention: positive = money in (income), negative = money out (expense).
 */

/** Throws if `amount` is not a whole, finite number of rupiah. */
export function assertRupiah(amount: number): void {
  if (!Number.isSafeInteger(amount)) {
    throw new RangeError(`Expected a whole number of rupiah, got ${amount}`)
  }
}

/** Adds thousands separators the Indonesian way: 1083680 -> "1.083.680". */
function groupThousands(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

/**
 * Formats an integer rupiah amount for display.
 *
 * @example formatRupiah(1083680)  // "Rp1.083.680"
 * @example formatRupiah(-50000)   // "-Rp50.000"
 */
export function formatRupiah(amount: number): string {
  assertRupiah(amount)
  const sign = amount < 0 ? '-' : ''
  return `${sign}Rp${groupThousands(Math.abs(amount).toString())}`
}

/** Sums integer rupiah amounts. An empty list sums to 0. */
export function sum(amounts: readonly number[]): number {
  let total = 0
  for (const amount of amounts) {
    assertRupiah(amount)
    total += amount
  }
  assertRupiah(total) // guards against overflow past Number.MAX_SAFE_INTEGER
  return total
}
