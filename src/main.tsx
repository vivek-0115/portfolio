import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/tokens/base.css'
import { App } from './App'

const rootEl = document.getElementById('root')!
const app = (
  <StrictMode>
    <App initialPath={window.location.pathname} />
  </StrictMode>
)

if (rootEl.children.length > 0) {
  hydrateRoot(rootEl, app)
} else {
  createRoot(rootEl).render(app)
}
