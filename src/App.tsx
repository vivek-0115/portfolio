import { lazy, Suspense } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { ModeProvider, useMode } from './context/ModeContext'
import { DEFAULT_MODE_ID, MODE_MAP, getCanonicalPath } from './modes/mode-registry'
import { profile } from './data'
import { SkipLink } from './components/shared/SkipLink'
import { SeoHead } from './components/shared/SeoHead'
import { ErrorBoundary } from './components/shared/ErrorBoundary'
import { ProjectDetails } from './components/shared/ProjectDetails'
import { PortfolioIntro } from './layouts/intro/PortfolioIntro'
import { EASINGS } from './animations/shared/easings'

const NeuralCosmosLayout = lazy(() => import('./layouts/modes/NeuralCosmosLayout'))
const MachineLearningLabLayout = lazy(() => import('./layouts/modes/MachineLearningLabLayout'))
const DeepLearningDimensionLayout = lazy(() => import('./layouts/modes/DeepLearningDimensionLayout'))
const GenerativeIntelligenceLayout = lazy(() => import('./layouts/modes/GenerativeIntelligenceLayout'))
const InterestCalculatorPage = lazy(() => import('./pages/InterestCalculatorPage'))

const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://vivek0115.vercel.app'

function ModeViewport() {
  const { activeMode, pathname } = useMode()
  const isToolRoute = pathname.startsWith('/tools/interest-calculator')

  const seo = isToolRoute
    ? {
        title: `Interest Calculator — ${profile.name}`,
        description:
          'Simple interest calculator with single/dual rate support and PDF report generation via FastAPI.',
        canonicalUrl: `${SITE_URL.replace(/\/+$/, '')}/tools/interest-calculator`,
      }
    : activeMode
      ? {
          title: MODE_MAP[activeMode].seoTitle,
          description: MODE_MAP[activeMode].seoDescription,
          canonicalUrl: `${SITE_URL.replace(/\/+$/, '')}${getCanonicalPath()}`,
        }
      : {
          title: `${profile.name} — ${profile.roleLabel} | ${profile.introTagline}`,
          description: MODE_MAP[DEFAULT_MODE_ID].seoDescription,
          canonicalUrl: `${SITE_URL.replace(/\/+$/, '')}${getCanonicalPath()}`,
        }

  const content = isToolRoute ? (
    <InterestCalculatorPage />
  ) : activeMode === 'neural-cosmos' ? (
    <NeuralCosmosLayout />
  ) : activeMode === 'machine-learning-lab' ? (
    <MachineLearningLabLayout />
  ) : activeMode === 'deep-learning-dimension' ? (
    <DeepLearningDimensionLayout />
  ) : activeMode === 'generative-intelligence' ? (
    <GenerativeIntelligenceLayout />
  ) : (
    <PortfolioIntro />
  )

  const routeKey = isToolRoute ? 'tool-ic' : activeMode || 'intro'

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} canonicalUrl={seo.canonicalUrl} />
      <SkipLink href="#main-content" />
      <ErrorBoundary>
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-[#04060b] p-font-mono text-xs text-slate-300">
              Loading experience…
            </div>
          }
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={routeKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: EASINGS.out }}
            >
              {content}
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </ErrorBoundary>
      <ProjectDetails />
    </>
  )
}

export function App({ initialPath = '/' }: { initialPath?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <ModeProvider initialPath={initialPath}>
        <ModeViewport />
      </ModeProvider>
    </MotionConfig>
  )
}
