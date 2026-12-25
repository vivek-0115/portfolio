import type { InterestBreakdownRow, InterestPayload } from '../utils/interest'

export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) || 'https://portengine.vercel.app/api'

export interface CalculateInterestResponse {
  ok?: boolean
  version?: string
  calculationId: string
  interest_list: {
    details: InterestBreakdownRow[]
  }
}

export async function checkBackendHealth(): Promise<{ online: boolean; version?: string }> {
  try {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 3500)
    const rootUrl = API_BASE_URL.replace(/\/api\/?$/, '')
    const res = await fetch(`${rootUrl}/health`, { signal: controller.signal })
    window.clearTimeout(timer)
    if (!res.ok) return { online: false }
    const data = (await res.json()) as { version?: string }
    return { online: true, version: data.version || '1.0' }
  } catch {
    return { online: false }
  }
}

export async function calculateInterestApi(
  payload: InterestPayload,
): Promise<CalculateInterestResponse> {
  const res = await fetch(`${API_BASE_URL}/calculate-interest`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error((await res.text()) || 'Calculation request failed')
  return res.json() as Promise<CalculateInterestResponse>
}

export async function generateInterestReportApi(params: {
  calculationId?: string
  payload: InterestPayload
}): Promise<Blob> {
  // Send both calculationId (v1 compat) AND full payload (stateless v2 serverless-safe!)
  const body = params.calculationId
    ? { calculationId: params.calculationId, payload: params.payload }
    : { payload: params.payload }

  const res = await fetch(`${API_BASE_URL}/interest-report`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error((await res.text()) || 'PDF generation request failed')
  const blob = await res.blob()
  if (!blob.type.includes('pdf')) throw new Error('Server did not return a valid PDF document')
  return blob
}
