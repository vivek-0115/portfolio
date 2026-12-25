import type { ToolEntry } from '../types/portfolio'

export const tools: ToolEntry[] = [
  {
    slug: 'interest-calculator',
    title: 'Interest Calculator',
    desc: 'Calculates simple interest and generates downloadable summary or detailed PDF reports via the FastAPI PortEngine backend.',
    tech: 'FastAPI · Report Generation · Downloadable PDF',
    route: '/tools/interest-calculator',
    apiHost: 'https://portengine.vercel.app',
  },
]

export const comingSoonTools: string[] = [
  'Percentage Converter',
  'Unit & Currency Converter',
  'Date Difference',
]
