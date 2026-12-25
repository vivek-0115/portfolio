import { MotionConfig } from 'motion/react'
import { SkipLink } from '../shared/components/SkipLink.jsx'
import { SeoHead } from '../shared/components/SeoHead.jsx'
import { PreviewShell } from '../shared/components/PreviewShell.jsx'
import { usePathname } from '../shared/router.jsx'
import { getRouteMeta } from '../shared/registry.js'
import { GalleryPage } from '../gallery/GalleryPage.jsx'
import { NeuralCosmosPage } from '../design-01-neural-cosmos/NeuralCosmosPage.jsx'
import { MlLabPage } from '../design-02-ml-lab/MlLabPage.jsx'
import { DeepLearningPage } from '../design-03-deep-learning-dimension/DeepLearningPage.jsx'
import { GenerativePage } from '../design-04-generative-intelligence/GenerativePage.jsx'

function RouteView({ path }) {
  switch (path) {
    case '/design-01-neural-cosmos':
      return <NeuralCosmosPage />
    case '/design-02-ml-lab':
      return <MlLabPage />
    case '/design-03-deep-learning-dimension':
      return <DeepLearningPage />
    case '/design-04-generative-intelligence':
      return <GenerativePage />
    default:
      return <GalleryPage />
  }
}

export function App({ initialPath = '/' }) {
  const pathname = usePathname(initialPath)
  const meta = getRouteMeta(pathname)

  return (
    <MotionConfig reducedMotion="user">
      <SeoHead title={meta.title} description={meta.description} />
      <SkipLink href="#main-content" />
      <PreviewShell currentPath={meta.path}>
        <RouteView path={meta.path} />
      </PreviewShell>
    </MotionConfig>
  )
}
