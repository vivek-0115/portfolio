import { renderToString } from 'react-dom/server'
import { App } from './App'
import { DEFAULT_MODE_ID, MODE_LIST, MODE_MAP, getCanonicalPath } from './modes/mode-registry'
import { education, profile, projects, socialLinks } from './data'

export { DEFAULT_MODE_ID, MODE_LIST, MODE_MAP, getCanonicalPath }

export function render(url: string): string {
  return renderToString(<App initialPath={url} />)
}

export function getStructuredData(siteUrl: string) {
  const cleanSite = siteUrl.replace(/\/+$/, '')
  const canonical = `${cleanSite}${getCanonicalPath()}`

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      alternateName: profile.brandCompact,
      jobTitle: profile.roleLabel,
      url: canonical,
      description: profile.shortBio,
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: education[0].institution,
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Patna',
        addressRegion: 'Bihar',
        addressCountry: 'IN',
      },
      sameAs: socialLinks.map((s) => s.href).filter(Boolean),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: `${profile.name} — ${profile.brandCompact}`,
      url: cleanSite,
    },
    ...projects.map((p) => ({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: p.title,
      description: p.description,
      author: { '@type': 'Person', name: profile.name },
      keywords: p.tech.join(', '),
      ...(p.repoUrl ? { url: p.repoUrl } : {}),
    })),
  ]
}
