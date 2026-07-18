import { useEffect } from "react"
import type { PageSEO } from "@/content/seo"

interface SEOHeadProps {
  seo: PageSEO
  jsonLd?: object
}

export default function SEOHead({ seo, jsonLd }: SEOHeadProps) {
  useEffect(() => {
    document.title = seo.title

    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null
      if (!el) {
        el = document.createElement("meta")
        el.setAttribute(attr, name)
        document.head.appendChild(el)
      }
      el.setAttribute("content", content)
    }

    setMeta("description", seo.description)
    setMeta("keywords", seo.keywords)
    setMeta("robots", "index, follow")

    setMeta("og:title", seo.ogTitle, "property")
    setMeta("og:description", seo.ogDescription, "property")
    setMeta("og:image", seo.ogImage, "property")
    setMeta("og:type", "website", "property")
    setMeta("og:url", seo.canonical, "property")

    setMeta("twitter:card", "summary_large_image", "name")
    setMeta("twitter:title", seo.ogTitle, "name")
    setMeta("twitter:description", seo.ogDescription, "name")
    setMeta("twitter:image", seo.ogImage, "name")

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!canonical) {
      canonical = document.createElement("link")
      canonical.setAttribute("rel", "canonical")
      document.head.appendChild(canonical)
    }
    canonical.setAttribute("href", seo.canonical)

    if (jsonLd) {
      let script = document.getElementById("structured-data") as HTMLScriptElement | null
      if (!script) {
        script = document.createElement("script")
        script.id = "structured-data"
        script.type = "application/ld+json"
        document.head.appendChild(script)
      }
      script.textContent = JSON.stringify(jsonLd)
    }
  }, [seo, jsonLd])

  return null
}
