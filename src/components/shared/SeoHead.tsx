import { useEffect } from 'react'

interface SeoHeadProps {
  title: string
  description: string
  canonicalUrl?: string
}

export function SeoHead({ title, description, canonicalUrl }: SeoHeadProps) {
  useEffect(() => {
    document.title = title

    let descMeta = document.querySelector('meta[name="description"]')
    if (!descMeta) {
      descMeta = document.createElement('meta')
      descMeta.setAttribute('name', 'description')
      document.head.appendChild(descMeta)
    }
    descMeta.setAttribute('content', description)

    if (canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', canonicalUrl)
    }
  }, [title, description, canonicalUrl])

  return null
}
