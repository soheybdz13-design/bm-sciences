import { useEffect } from 'react'

export default function usePageMeta({
  title,
  description,
  canonical,
  noindex = false,
}) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    let desc = document.querySelector('meta[name="description"]')
    const previousDesc = desc ? desc.getAttribute('content') : null

    if (!desc) {
      desc = document.createElement('meta')
      desc.setAttribute('name', 'description')
      document.head.appendChild(desc)
    }

    if (description) {
      desc.setAttribute('content', description)
    }

    let link = null

    if (canonical) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      link.setAttribute('href', canonical)
      document.head.appendChild(link)
    }

    let robots = null

    if (noindex) {
      robots = document.createElement('meta')
      robots.setAttribute('name', 'robots')
      robots.setAttribute('content', 'noindex, follow')
      document.head.appendChild(robots)
    }

    return () => {
      document.title = previousTitle

      if (previousDesc !== null) {
        desc.setAttribute('content', previousDesc)
      }

      if (link) {
        link.remove()
      }

      if (robots) {
        robots.remove()
      }
    }
  }, [title, description, canonical, noindex])
}