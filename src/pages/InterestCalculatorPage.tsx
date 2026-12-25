import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  CalendarClock,
  Calculator,
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  Percent,
  RotateCcw,
  Wifi,
  WifiOff,
} from 'lucide-react'
import { useMode } from '../context/ModeContext'
import { DEFAULT_MODE_ID } from '../modes/mode-registry'
import {
  buildInterestPayload,
  calculateInterestLocal,
  computeDateDiffSummary,
  computeDateDuration,
  computePercentageLocal,
  formatDuration,
  formatInr,
  validateInterestInputs,
  type CompoundFrequency,
  type InterestBreakdownRow,
  type InterestType,
  type RateBasis,
} from '../utils/interest'
import {
  calculateInterestApi,
  checkBackendHealth,
  generateInterestReportApi,
} from '../services/interestApi'
import { ModeSwitcher } from '../components/shared/ModeSwitcher'
import { PortfolioFooter } from '../components/shared/PortfolioFooter'

type ActiveTool = 'interest' | 'date-diff' | 'percentage'

function RatioBar({ principal, interest }: { principal: number; interest: number }) {
  const total = Math.max(1, principal + interest)
  const pPct = Math.round((principal / total) * 100)
  const iPct = 100 - pPct
  return (
    <div className="space-y-1.5">
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10" role="img" aria-label={`Principal ${pPct}%, Interest ${iPct}%`}>
        <div className="bg-blue-500 transition-[width] duration-300" style={{ width: `${pPct}%` }} />
        <div className="bg-emerald-400 transition-[width] duration-300" style={{ width: `${iPct}%` }} />
      </div>
      <div className="flex justify-between p-font-mono text-[10px] text-slate-400">
        <span>Principal {pPct}%</span>
        <span>Interest {iPct}%</span>
      </div>
    </div>
  )
}

export default function InterestCalculatorPage() {
  const { activeMode, lastMode, enterMode } = useMode()
  const backMode = activeMode ?? lastMode ?? DEFAULT_MODE_ID

  const [tool, setTool] = useState<ActiveTool>('interest')
  const [backendStatus, setBackendStatus] = useState<{ checking: boolean; online: boolean; version?: string }>({
    checking: true,
    online: false,
  })

  // Interest Calculator state
  const [principal, setPrincipal] = useState('10000')
  const [rateMode, setRateMode] = useState<1 | 2>(1)
  const [rate1, setRate1] = useState('2')
  const [rate2, setRate2] = useState('3')
  const [interestType, setInterestType] = useState<InterestType>('simple')
  const [rateBasis, setRateBasis] = useState<RateBasis>('monthly')
  const [compoundFreq, setCompoundFreq] = useState<CompoundFrequency>(12)
  const [timeMode, setTimeMode] = useState<'calculate' | 'manual'>('manual')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [manualYears, setManualYears] = useState('1')
  const [manualMonths, setManualMonths] = useState('0')
  const [manualDays, setManualDays] = useState('0')
  const [viewMode, setViewMode] = useState<'summary' | 'breakdown' | 'pdf'>('summary')

  const [calculationId, setCalculationId] = useState('')
  const [apiRows, setApiRows] = useState<InterestBreakdownRow[] | null>(null)
  const [sourceTag, setSourceTag] = useState<'local' | 'api'>('local')
  const [apiLoading, setApiLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const [pdfLoading, setPdfLoading] = useState(false)
  const [pdfError, setPdfError] = useState('')
  const [pdfUrl, setPdfUrl] = useState('')

  // Date Diff state
  const [ddFrom, setDdFrom] = useState('2025-01-31')
  const [ddTo, setDdTo] = useState('2025-03-02')

  // Percentage state
  const [pctMode, setPctMode] = useState<'of' | 'what_percent' | 'change'>('of')
  const [pctA, setPctA] = useState('15')
  const [pctB, setPctB] = useState('200')

  useEffect(() => {
    checkBackendHealth().then((res) => setBackendStatus({ checking: false, ...res }))
  }, [])

  const duration = useMemo(() => {
    if (timeMode === 'calculate') return computeDateDuration(fromDate, toDate)
    return {
      years: Number(manualYears) || 0,
      months: Number(manualMonths) || 0,
      days: Number(manualDays) || 0,
    }
  }, [timeMode, fromDate, toDate, manualYears, manualMonths, manualDays])

  const isValid = useMemo(() => {
    const p = Number(principal)
    const r = rateMode === 1 ? [Number(rate1)] : [Number(rate1), Number(rate2)]
    return validateInterestInputs(p, r, duration)
  }, [principal, rateMode, rate1, rate2, duration])

  const payload = useMemo(
    () =>
      buildInterestPayload({
        principal: Number(principal) || 0,
        rateMode,
        rate1: Number(rate1) || 0,
        rate2: Number(rate2) || 0,
        type: interestType,
        rateBasis,
        compoundFreq,
        timeMode,
        fromDate,
        toDate,
        duration,
      }),
    [principal, rateMode, rate1, rate2, interestType, rateBasis, compoundFreq, timeMode, fromDate, toDate, duration],
  )

  const localRows = useMemo(
    () => (isValid ? calculateInterestLocal(payload) : []),
    [isValid, payload],
  )

  const displayRows = apiRows ?? localRows

  // Reset API cache tag on input change so preview stays honest
  useEffect(() => {
    setApiRows(null)
    setCalculationId('')
    setSourceTag('local')
  }, [principal, rateMode, rate1, rate2, interestType, rateBasis, compoundFreq, timeMode, fromDate, toDate, manualYears, manualMonths, manualDays])

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl)
    }
  }, [pdfUrl])

  const handleSyncBackend = async () => {
    if (!isValid) return
    setApiLoading(true)
    setApiError('')
    try {
      const data = await calculateInterestApi(payload)
      setCalculationId(data.calculationId)
      if (data.interest_list?.details?.length) {
        setApiRows(data.interest_list.details)
      }
      setSourceTag('api')
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Backend unavailable — showing exact local calculation.')
      setSourceTag('local')
    } finally {
      setApiLoading(false)
    }
  }

  const handleGeneratePdf = async () => {
    if (!isValid) return
    setViewMode('pdf')
    setPdfLoading(true)
    setPdfError('')
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl)
      setPdfUrl('')
    }
    try {
      const blob = await generateInterestReportApi({ calculationId, payload })
      setPdfUrl(URL.createObjectURL(blob))
    } catch (err) {
      setPdfError(
        err instanceof Error
          ? `${err.message} (Requires deployed portEngine v2.0 for stateless PDF export.)`
          : 'PDF generation failed.',
      )
    } finally {
      setPdfLoading(false)
    }
  }

  const handleReset = () => {
    setPrincipal('')
    setRate1('')
    setRate2('')
    setFromDate('')
    setToDate('')
    setManualYears('')
    setManualMonths('')
    setManualDays('')
    setApiRows(null)
    setCalculationId('')
    setApiError('')
    setPdfError('')
    setSourceTag('local')
    setViewMode('summary')
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl)
      setPdfUrl('')
    }
  }

  const ddResult = useMemo(() => computeDateDiffSummary(ddFrom, ddTo), [ddFrom, ddTo])
  const pctResult = useMemo(
    () => computePercentageLocal(pctMode, Number(pctA), Number(pctB)),
    [pctMode, pctA, pctB],
  )

  return (
    <div className="min-h-screen bg-[#060912] text-slate-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060912]/92 backdrop-blur-md">
        <div className="p-container flex h-16 items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => enterMode(backMode)}
            className="inline-flex shrink-0 items-center gap-2 text-sm text-slate-200 hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to portfolio</span>
            <span className="sm:hidden">Back</span>
          </button>

          <div className="flex items-center gap-2">
            <span
              className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 p-font-mono text-[10px] sm:inline-flex ${
                backendStatus.online
                  ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
                  : 'border-amber-400/35 bg-amber-500/10 text-amber-200'
              }`}
            >
              {backendStatus.online ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
              {backendStatus.checking
                ? 'Checking API…'
                : backendStatus.online
                  ? `portEngine v${backendStatus.version} online`
                  : 'Local engine active'}
            </span>
            <ModeSwitcher tone="dark" compact />
          </div>
        </div>
      </header>

      <main id="main-content" className="p-container py-10 md:py-14">
        {/* HERO HEADER */}
        <section className="rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.14),transparent_55%),rgba(12,17,32,0.82)] p-6 md:p-10">
          <p className="p-font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            BytesCode Utilities · Powered by portEngine v2.0
          </p>
          <h1 className="p-font-display p-text-2xl mt-2 font-bold text-white">
            Precision Tools Suite
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            Fast, accurate financial &amp; everyday calculators backed by an upgraded FastAPI engine
            (Decimal precision, compound interest, stateless PDF reports, and instant local fallback).
          </p>

          {/* TOOL SWITCHER TABS */}
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Available tools">
            {(
              [
                { id: 'interest', label: 'Interest Calculator', icon: Calculator },
                { id: 'date-diff', label: 'Date Difference', icon: CalendarClock },
                { id: 'percentage', label: 'Percentage', icon: Percent },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tool === id}
                onClick={() => setTool(id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  tool === id
                    ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                    : 'border-white/15 bg-white/[0.04] text-slate-200 hover:border-white/35'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </section>

        {/* TOOL 1 — INTEREST CALCULATOR */}
        {tool === 'interest' ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            {/* INPUTS */}
            <section className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="p-font-display text-lg font-semibold text-white">Inputs</h2>
                <span className="p-font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {sourceTag === 'api' ? 'Synced w/ API' : 'Live Local Math'}
                </span>
              </div>

              {/* Principal */}
              <div>
                <label htmlFor="ic-principal" className="block text-xs font-medium text-slate-300">
                  Principal Amount (INR)
                </label>
                <input
                  id="ic-principal"
                  type="number"
                  min="0"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  placeholder="e.g. 10000"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/35 px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              {/* Type & Rate Basis */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-medium text-slate-300">Interest Type</span>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-black/25 p-1">
                    {(['simple', 'compound'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setInterestType(t)}
                        aria-pressed={interestType === t}
                        className={`rounded-lg py-1.5 text-xs font-medium capitalize transition-colors ${
                          interestType === t ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-slate-300">Rate Basis</span>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-black/25 p-1">
                    {(['monthly', 'annual'] as const).map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setRateBasis(b)}
                        aria-pressed={rateBasis === b}
                        className={`rounded-lg py-1.5 text-xs font-medium capitalize transition-colors ${
                          rateBasis === b ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        {b === 'monthly' ? '% / mo' : '% p.a.'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <p className="rounded-lg border border-white/10 bg-black/25 px-3 py-2 text-[11px] text-slate-300">
                {rateBasis === 'monthly'
                  ? 'Monthly basis preserves the original portEngine convention (e.g. 2%/mo = ₹2 per ₹100 each month, 30 days/mo).'
                  : 'Annual basis uses standard % per annum (e.g. 12% p.a. = 1%/mo).'}
              </p>

              {interestType === 'compound' ? (
                <div>
                  <label htmlFor="ic-freq" className="block text-xs font-medium text-slate-300">
                    Compounding Frequency
                  </label>
                  <select
                    id="ic-freq"
                    value={compoundFreq}
                    onChange={(e) => setCompoundFreq(Number(e.target.value) as CompoundFrequency)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/35 px-3.5 py-2.5 text-sm text-white"
                  >
                    <option value={1}>Yearly (1×/yr)</option>
                    <option value={4}>Quarterly (4×/yr)</option>
                    <option value={12}>Monthly (12×/yr)</option>
                    <option value={365}>Daily (365×/yr)</option>
                  </select>
                </div>
              ) : null}

              {/* Rates */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-300">
                    Interest Rate ({rateBasis === 'monthly' ? '% / mo' : '% p.a.'})
                  </span>
                  <div className="flex gap-3 text-xs text-slate-300">
                    <label className="flex cursor-pointer items-center gap-1.5">
                      <input type="radio" checked={rateMode === 1} onChange={() => setRateMode(1)} />
                      One
                    </label>
                    <label className="flex cursor-pointer items-center gap-1.5">
                      <input type="radio" checked={rateMode === 2} onChange={() => setRateMode(2)} />
                      Compare two
                    </label>
                  </div>
                </div>
                <div className={`mt-1.5 grid gap-3 ${rateMode === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                  <input
                    aria-label="Interest rate 1"
                    type="number"
                    min="0"
                    step="0.01"
                    value={rate1}
                    onChange={(e) => setRate1(e.target.value)}
                    placeholder={rateBasis === 'monthly' ? 'e.g. 2' : 'e.g. 12'}
                    className="w-full rounded-xl border border-white/15 bg-black/35 px-3.5 py-2.5 text-sm text-white"
                  />
                  {rateMode === 2 ? (
                    <input
                      aria-label="Interest rate 2"
                      type="number"
                      min="0"
                      step="0.01"
                      value={rate2}
                      onChange={(e) => setRate2(e.target.value)}
                      placeholder={rateBasis === 'monthly' ? 'e.g. 3' : 'e.g. 15'}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-3.5 py-2.5 text-sm text-white"
                    />
                  ) : null}
                </div>
              </div>

              {/* Duration */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-300">Duration</span>
                  <div className="flex gap-3 text-xs text-slate-300">
                    <label className="flex cursor-pointer items-center gap-1.5">
                      <input type="radio" checked={timeMode === 'calculate'} onChange={() => setTimeMode('calculate')} />
                      Dates
                    </label>
                    <label className="flex cursor-pointer items-center gap-1.5">
                      <input type="radio" checked={timeMode === 'manual'} onChange={() => setTimeMode('manual')} />
                      Manual
                    </label>
                  </div>
                </div>
                {timeMode === 'calculate' ? (
                  <div className="mt-1.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      aria-label="From date"
                      type="date"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2.5 text-sm text-white"
                    />
                    <input
                      aria-label="To date"
                      type="date"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2.5 text-sm text-white"
                    />
                  </div>
                ) : (
                  <div className="mt-1.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <input
                      aria-label="Years"
                      type="number"
                      min="0"
                      value={manualYears}
                      onChange={(e) => setManualYears(e.target.value)}
                      placeholder="Years"
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2.5 text-sm text-white"
                    />
                    <input
                      aria-label="Months"
                      type="number"
                      min="0"
                      value={manualMonths}
                      onChange={(e) => setManualMonths(e.target.value)}
                      placeholder="Months"
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2.5 text-sm text-white"
                    />
                    <input
                      aria-label="Days"
                      type="number"
                      min="0"
                      value={manualDays}
                      onChange={(e) => setManualDays(e.target.value)}
                      placeholder="Days"
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2.5 text-sm text-white"
                    />
                  </div>
                )}
                <p className="mt-2 p-font-mono text-xs text-slate-400">
                  Total time: <span className="text-slate-100">{formatDuration(duration)}</span>
                </p>
              </div>

              {apiError ? (
                <p role="alert" className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                  {apiError}
                </p>
              ) : null}

              <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-white/40"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
                </button>
                <button
                  type="button"
                  onClick={handleSyncBackend}
                  disabled={!isValid || apiLoading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/20 disabled:opacity-50"
                >
                  {apiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                  Verify API
                </button>
                <button
                  type="button"
                  onClick={handleGeneratePdf}
                  disabled={!isValid || pdfLoading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {pdfLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FileText className="h-3.5 w-3.5" />}
                  PDF Report
                </button>
              </div>
            </section>

            {/* RESULTS */}
            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="p-font-display text-lg font-semibold text-white">Results</h2>
                <div className="flex gap-1.5" role="tablist" aria-label="Result view">
                  {(['summary', 'breakdown', 'pdf'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={viewMode === tab}
                      onClick={() => setViewMode(tab)}
                      className={`rounded-lg border px-3 py-1 text-xs capitalize transition-colors ${
                        viewMode === tab
                          ? 'border-blue-500 bg-blue-600 text-white'
                          : 'border-white/15 text-slate-300 hover:border-white/35'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {viewMode === 'summary' ? (
                displayRows.length > 0 ? (
                  <div className="mt-5 space-y-5">
                    {displayRows.map((row) => (
                      <article key={row.ir} className="space-y-4 rounded-xl border border-white/10 bg-black/25 p-4 md:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="p-font-mono text-xs font-semibold text-cyan-300">
                            At {row.ir}{row.rate_basis === 'monthly' ? '% / mo' : '% p.a.'} · {row.type}
                          </p>
                          <span className="p-font-mono text-[10px] text-slate-400">
                            Eff. annual: {row.effective_annual_rate}%
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                            <p className="text-[11px] text-slate-400">Principal</p>
                            <p className="mt-1 p-font-mono text-base font-semibold text-white">{formatInr(row.principal)}</p>
                          </div>
                          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                            <p className="text-[11px] text-slate-400">Interest Earned</p>
                            <p className="mt-1 p-font-mono text-base font-semibold text-emerald-300">{formatInr(row.interest)}</p>
                          </div>
                          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                            <p className="text-[11px] text-slate-400">Total Payable</p>
                            <p className="mt-1 p-font-mono text-base font-semibold text-white">{formatInr(row.total_payable)}</p>
                          </div>
                        </div>
                        <RatioBar principal={row.principal} interest={row.interest} />
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-400">
                    Enter positive principal, rate(s), and duration to see instant results.
                  </div>
                )
              ) : viewMode === 'breakdown' ? (
                displayRows.length > 0 ? (
                  <div className="mt-5 space-y-4">
                    {displayRows.map((row) => (
                      <article key={row.ir} className="rounded-xl border border-white/10 bg-black/25 p-4 text-xs">
                        <p className="p-font-mono mb-3 font-semibold text-cyan-300">
                          Rate {row.ir}{row.rate_basis === 'monthly' ? '% / mo' : '% p.a.'} Breakdown
                        </p>
                        <dl className="grid grid-cols-2 gap-y-2 text-slate-300">
                          <dt className="text-slate-400">1 Day Reference</dt>
                          <dd className="text-right p-font-mono">{formatInr(row.interest_1_day)}</dd>
                          <dt className="text-slate-400">1 Month Reference</dt>
                          <dd className="text-right p-font-mono">{formatInr(row.interest_1_month)}</dd>
                          <dt className="text-slate-400">1 Year Reference</dt>
                          <dd className="text-right p-font-mono">{formatInr(row.interest_1_year)}</dd>
                          {row.type === 'simple' ? (
                            <>
                              <dt className="text-slate-400">For {row.days} Days</dt>
                              <dd className="text-right p-font-mono">{formatInr(row.interest_days ?? 0)}</dd>
                              <dt className="text-slate-400">For {row.months} Months</dt>
                              <dd className="text-right p-font-mono">{formatInr(row.interest_months ?? 0)}</dd>
                              <dt className="text-slate-400">For {row.years} Years</dt>
                              <dd className="text-right p-font-mono">{formatInr(row.interest_years ?? 0)}</dd>
                            </>
                          ) : (
                            <>
                              <dt className="text-slate-400">Compounding</dt>
                              <dd className="text-right p-font-mono">{row.compounding_frequency}× / year</dd>
                            </>
                          )}
                          <dt className="border-t border-white/10 pt-2 font-semibold text-emerald-300">Total Interest</dt>
                          <dd className="border-t border-white/10 pt-2 text-right p-font-mono font-semibold text-emerald-300">
                            {formatInr(row.total_interest)}
                          </dd>
                          <dt className="font-semibold text-white">Total Payable</dt>
                          <dd className="text-right p-font-mono font-semibold text-white">
                            {formatInr(row.payable_amount)}
                          </dd>
                        </dl>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-400">
                    No breakdown available yet.
                  </div>
                )
              ) : (
                <div className="mt-5 space-y-4">
                  {pdfError ? (
                    <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                      {pdfError}
                    </p>
                  ) : null}
                  {pdfUrl ? (
                    <>
                      <iframe src={pdfUrl} title="Interest report PDF preview" className="h-[460px] w-full rounded-xl border border-white/15 bg-white" />
                      <a
                        href={pdfUrl}
                        download="interest_report.pdf"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white no-underline hover:bg-blue-700"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download PDF
                      </a>
                    </>
                  ) : (
                    <div className="rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-400">
                      {pdfLoading ? 'Generating PDF report…' : 'Click “PDF Report” to generate a stateless ReportLab PDF from portEngine.'}
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        ) : tool === 'date-diff' ? (
          <section className="mt-8 grid gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="p-font-display text-lg font-semibold text-white">Date Difference</h2>
              <div>
                <label htmlFor="dd-from" className="block text-xs text-slate-300">From Date</label>
                <input id="dd-from" type="date" value={ddFrom} onChange={(e) => setDdFrom(e.target.value)} className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/35 px-3.5 py-2.5 text-sm text-white" />
              </div>
              <div>
                <label htmlFor="dd-to" className="block text-xs text-slate-300">To Date</label>
                <input id="dd-to" type="date" value={ddTo} onChange={(e) => setDdTo(e.target.value)} className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/35 px-3.5 py-2.5 text-sm text-white" />
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-xl border border-white/10 bg-black/25 p-6">
              {ddResult ? (
                <div className="space-y-3">
                  <p className="p-font-mono text-xs uppercase tracking-widest text-cyan-300">
                    {ddResult.reversed ? 'Reversed Range' : 'Exact Span'}
                  </p>
                  <p className="p-font-display text-2xl font-bold text-white">
                    {formatDuration(ddResult.duration)}
                  </p>
                  <div className="grid grid-cols-3 gap-2 pt-2 p-font-mono text-xs">
                    <div className="rounded-lg border border-white/10 p-2.5">
                      <span className="block text-slate-400">Days</span>
                      <span className="text-white">{ddResult.totalDays}</span>
                    </div>
                    <div className="rounded-lg border border-white/10 p-2.5">
                      <span className="block text-slate-400">Weeks</span>
                      <span className="text-white">{ddResult.totalWeeks}</span>
                    </div>
                    <div className="rounded-lg border border-white/10 p-2.5">
                      <span className="block text-slate-400">~Months</span>
                      <span className="text-white">{ddResult.approxMonths}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-400">Pick both dates to compute the difference.</p>
              )}
            </div>
          </section>
        ) : (
          <section className="mt-8 grid gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="p-font-display text-lg font-semibold text-white">Percentage Calculator</h2>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'of', label: 'X% of Y' },
                    { id: 'what_percent', label: 'X is what % of Y' },
                    { id: 'change', label: '% Change' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPctMode(m.id)}
                    aria-pressed={pctMode === m.id}
                    className={`rounded-lg border px-3 py-1.5 text-xs ${pctMode === m.id ? 'border-cyan-400 bg-cyan-400 text-slate-950 font-semibold' : 'border-white/15 text-slate-300'}`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input aria-label="First value" type="number" value={pctA} onChange={(e) => setPctA(e.target.value)} className="w-full rounded-xl border border-white/15 bg-black/35 px-3.5 py-2.5 text-sm text-white" />
                <input aria-label="Second value" type="number" value={pctB} onChange={(e) => setPctB(e.target.value)} className="w-full rounded-xl border border-white/15 bg-black/35 px-3.5 py-2.5 text-sm text-white" />
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-xl border border-white/10 bg-black/25 p-6">
              {pctResult ? (
                <>
                  <p className="p-font-mono text-xs uppercase tracking-widest text-cyan-300">Result</p>
                  <p className="p-font-display mt-2 text-3xl font-bold text-white">{pctResult.result}</p>
                  <p className="mt-2 text-sm text-slate-300">{pctResult.label}</p>
                </>
              ) : (
                <p className="text-sm text-slate-400">Enter valid non-zero values.</p>
              )}
            </div>
          </section>
        )}
      </main>

      <PortfolioFooter tone="dark" className="mt-12 bg-[#04060d]" />
    </div>
  )
}
