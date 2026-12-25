import { describe, expect, it } from 'vitest'
import {
  buildInterestPayload,
  calculateInterestLocal,
  computeDateDiffSummary,
  computeDateDuration,
  computePercentageLocal,
  durationToYears,
  formatDuration,
  validateInterestInputs,
} from '../src/utils/interest'

describe('interest & utility helpers (portEngine v2 parity)', () => {
  it('computes exact year/month/day duration across month rollovers', () => {
    expect(computeDateDuration('2025-01-31', '2025-03-02')).toEqual({
      years: 0,
      months: 1,
      days: 2,
    })
  })

  it('matches portEngine v2 monthly simple interest without rounding drift', () => {
    const payload = buildInterestPayload({
      principal: 10000,
      rateMode: 1,
      rate1: 2,
      rate2: 0,
      type: 'simple',
      rateBasis: 'monthly',
      compoundFreq: 12,
      timeMode: 'manual',
      fromDate: '',
      toDate: '',
      duration: { years: 0, months: 0, days: 30 },
    })
    const [row] = calculateInterestLocal(payload)
    expect(row.interest).toBe(200)
    expect(row.total_payable).toBe(10200)
  })

  it('computes annual simple and compound interest accurately', () => {
    const compound = buildInterestPayload({
      principal: 10000,
      rateMode: 1,
      rate1: 10,
      rate2: 0,
      type: 'compound',
      rateBasis: 'annual',
      compoundFreq: 1,
      timeMode: 'manual',
      fromDate: '',
      toDate: '',
      duration: { years: 2, months: 0, days: 0 },
    })
    const [row] = calculateInterestLocal(compound)
    expect(row.total_payable).toBe(12100)
    expect(row.interest).toBe(2100)
  })

  it('computes date-diff summary and percentage tools', () => {
    expect(computeDateDiffSummary('2025-01-31', '2025-03-02')?.totalDays).toBe(30)
    expect(computePercentageLocal('of', 15, 200)?.result).toBe(30)
    expect(computePercentageLocal('what_percent', 25, 200)?.result).toBe(12.5)
    expect(computePercentageLocal('change', 100, 125)?.result).toBe(25)
    expect(computePercentageLocal('what_percent', 10, 0)).toBeNull()
  })

  it('validates positive inputs and formats durations', () => {
    expect(durationToYears({ years: 2, months: 6, days: 0 })).toBeCloseTo(2.5, 4)
    expect(formatDuration({ years: 1, months: 2, days: 3 })).toBe('1 Years 2 Months 3 Days')
    expect(validateInterestInputs(10000, [8], { years: 1, months: 0, days: 0 })).toBe(true)
    expect(validateInterestInputs(10000, [8, 0], { years: 1, months: 0, days: 0 })).toBe(false)
  })
})
