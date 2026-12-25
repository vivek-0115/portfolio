export interface DurationParts {
  years: number
  months: number
  days: number
}

export type RateBasis = 'monthly' | 'annual'
export type InterestType = 'simple' | 'compound'
export type CompoundFrequency = 1 | 4 | 12 | 365

export interface InterestPayload {
  principal: number
  rates: number[]
  type: InterestType
  rate_basis: RateBasis
  compounding_frequency: CompoundFrequency | null
  time_mode: 'calculate' | 'manual'
  from_date: string | null
  to_date: string | null
  duration: DurationParts
}

export interface InterestBreakdownRow {
  rate: number
  ir: number
  principal: number
  interest: number
  total_payable: number
  type: InterestType
  rate_basis: RateBasis
  compounding_frequency: CompoundFrequency | null
  interest_1_day: number
  interest_1_month: number
  interest_1_year: number
  years: number
  months: number
  days: number
  interest_years: number | null
  interest_months: number | null
  interest_days: number | null
  total_interest: number
  payable_amount: number
  effective_annual_rate: number
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

export function computeDateDuration(fromDate: string, toDate: string): DurationParts {
  if (!fromDate || !toDate) return { years: 0, months: 0, days: 0 }
  const start = new Date(fromDate)
  const end = new Date(toDate)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
    return { years: 0, months: 0, days: 0 }
  }

  let years = end.getFullYear() - start.getFullYear()
  let months = end.getMonth() - start.getMonth()
  let days = end.getDate() - start.getDate()

  if (days < 0) {
    months -= 1
    const prevMonthDays = new Date(end.getFullYear(), end.getMonth(), 0).getDate()
    days = end.getDate() + Math.max(0, prevMonthDays - start.getDate())
  }
  if (months < 0) {
    years -= 1
    months += 12
  }
  return { years, months, days }
}

export function computeDateDiffSummary(fromDate: string, toDate: string) {
  if (!fromDate || !toDate) return null
  const s = new Date(fromDate)
  const e = new Date(toDate)
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return null
  const reversed = e < s
  const [start, end] = reversed ? [toDate, fromDate] : [fromDate, toDate]
  const duration = computeDateDuration(start, end)
  const totalDays = Math.round(
    (new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60 * 24),
  )
  return {
    reversed,
    duration,
    totalDays,
    totalWeeks: round2(totalDays / 7),
    approxMonths: round2(totalDays / 30.4375),
  }
}

export function computePercentageLocal(mode: 'of' | 'what_percent' | 'change', a: number, b: number) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null
  if (mode === 'of') {
    const result = round2((a / 100) * b)
    return { result, label: `${a}% of ${b} = ${result}` }
  }
  if (mode === 'what_percent') {
    if (b === 0) return null
    const result = round2((a / b) * 100)
    return { result, label: `${a} is ${result}% of ${b}` }
  }
  if (a === 0) return null
  const result = round2(((b - a) / a) * 100)
  const dir = result >= 0 ? 'increase' : 'decrease'
  return { result, label: `From ${a} to ${b}: ${Math.abs(result)}% ${dir}` }
}

export function durationToYears(d: DurationParts): number {
  return (d.years || 0) + (d.months || 0) / 12 + (d.days || 0) / 365
}

export function formatDuration(d: DurationParts): string {
  return `${d.years} Years ${d.months} Months ${d.days} Days`
}

export function validateInterestInputs(
  principal: number,
  rates: number[],
  duration: DurationParts,
): boolean {
  if (!Number.isFinite(principal) || principal <= 0) return false
  if (durationToYears(duration) <= 0) return false
  if (rates.length === 0) return false
  return rates.every((r) => Number.isFinite(r) && r > 0 && r <= 500)
}

export function buildInterestPayload(params: {
  principal: number
  rateMode: 1 | 2
  rate1: number
  rate2: number
  type: InterestType
  rateBasis: RateBasis
  compoundFreq: CompoundFrequency
  timeMode: 'calculate' | 'manual'
  fromDate: string
  toDate: string
  duration: DurationParts
}): InterestPayload {
  const rates = params.rateMode === 1 ? [params.rate1] : [params.rate1, params.rate2]
  return {
    principal: params.principal,
    rates,
    type: params.type,
    rate_basis: params.rateBasis,
    compounding_frequency: params.type === 'compound' ? params.compoundFreq : null,
    time_mode: params.timeMode,
    from_date: params.timeMode === 'calculate' ? params.fromDate : null,
    to_date: params.timeMode === 'calculate' ? params.toDate : null,
    duration: params.duration,
  }
}

/** Exact mirror of portEngine v2.0 Decimal math for instant offline/preview calculation */
export function calculateInterestLocal(payload: InterestPayload): InterestBreakdownRow[] {
  const P = payload.principal
  const { years, months, days } = payload.duration
  const tYears = durationToYears(payload.duration)

  return payload.rates.map((rate) => {
    const R = rate / 100
    const annualRate = payload.rate_basis === 'monthly' ? R * 12 : R
    const monthlyRate = payload.rate_basis === 'monthly' ? R : R / 12

    if (payload.type === 'simple') {
      const i1Month = P * monthlyRate
      const i1Year = i1Month * 12
      const i1Day = i1Month / 30
      const iYears = i1Year * years
      const iMonths = i1Month * months
      const iDays = i1Day * days
      const totalInterest = iYears + iMonths + iDays
      const payable = P + totalInterest

      return {
        rate,
        ir: rate,
        principal: round2(P),
        interest: round2(totalInterest),
        total_payable: round2(payable),
        type: 'simple',
        rate_basis: payload.rate_basis,
        compounding_frequency: null,
        interest_1_day: round2(i1Day),
        interest_1_month: round2(i1Month),
        interest_1_year: round2(i1Year),
        years,
        months,
        days,
        interest_years: round2(iYears),
        interest_months: round2(iMonths),
        interest_days: round2(iDays),
        total_interest: round2(totalInterest),
        payable_amount: round2(payable),
        effective_annual_rate: round2(annualRate * 100),
      }
    }

    const n = payload.compounding_frequency || 12
    const amount = P * Math.pow(1 + annualRate / n, n * tYears)
    const totalInterest = amount - P
    const i1YearRef = P * annualRate
    const i1MonthRef = i1YearRef / 12
    const i1DayRef = i1MonthRef / 30
    const effAnnual = (Math.pow(1 + annualRate / n, n) - 1) * 100

    return {
      rate,
      ir: rate,
      principal: round2(P),
      interest: round2(totalInterest),
      total_payable: round2(amount),
      type: 'compound',
      rate_basis: payload.rate_basis,
      compounding_frequency: n,
      interest_1_day: round2(i1DayRef),
      interest_1_month: round2(i1MonthRef),
      interest_1_year: round2(i1YearRef),
      years,
      months,
      days,
      interest_years: null,
      interest_months: null,
      interest_days: null,
      total_interest: round2(totalInterest),
      payable_amount: round2(amount),
      effective_annual_rate: round2(effAnnual),
    }
  })
}

export function formatInr(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(Number(value) || 0)
}
