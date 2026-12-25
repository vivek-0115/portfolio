import { renderToString } from 'react-dom/server'
import { App } from './App.jsx'
import { ROUTES } from '../shared/registry.js'
import { profile } from '../shared/data/profile.js'

export { ROUTES }

export function render(url) {
  return renderToString(<App initialPath={url} />)
}

export function getPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    alternateName: profile.brandCompact,
    jobTitle: profile.roleLabel,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Patna',
      addressRegion: 'Bihar',
      addressCountry: 'IN',
    },
    sameAs: profile.socials.map((s) => s.href).filter(Boolean),
  }
}
