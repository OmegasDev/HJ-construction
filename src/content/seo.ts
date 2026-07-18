export interface PageSEO {
  title: string
  description: string
  canonical: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  keywords: string
}

const BASE_URL = "https://hjconstruction.sl"
const OG_IMAGE = `${BASE_URL}/og-image.jpg`

export const seoData: Record<string, PageSEO> = {
  home: {
    title: "HJ Construction Company SL Ltd. | Best Construction Company in Freetown, Sierra Leone",
    description:
      "HJ Construction Company SL Ltd. is Freetown's leading construction company. We deliver residential, commercial, and industrial construction, renovation, gypsum ceiling, painting, and interior finishing across Sierra Leone.",
    canonical: BASE_URL,
    ogTitle: "HJ Construction Company SL Ltd. | Building Tomorrow, Together",
    ogDescription:
      "Premier construction company in Freetown, Sierra Leone. Residential, commercial, industrial construction, renovation, interior finishing, and more.",
    ogImage: OG_IMAGE,
    keywords:
      "Construction Company Freetown, Construction Company Sierra Leone, Best Construction Company Sierra Leone, Building Contractor Freetown",
  },
  about: {
    title: "About HJ Construction | Top Building Contractor in Sierra Leone",
    description:
      "Learn about HJ Construction Company SL Ltd. — Freetown's trusted construction and engineering company with over 10 years of experience building residential, commercial, and industrial projects across Sierra Leone.",
    canonical: `${BASE_URL}/about`,
    ogTitle: "About HJ Construction | Trusted Construction Company Sierra Leone",
    ogDescription:
      "Over 10 years of building excellence in Sierra Leone. Our mission is to deliver world-class construction solutions across Freetown and beyond.",
    ogImage: OG_IMAGE,
    keywords: "About HJ Construction, Construction Company Sierra Leone, Building Contractor Freetown Sierra Leone",
  },
  services: {
    title: "Construction Services | Residential, Commercial & Industrial | Sierra Leone",
    description:
      "HJ Construction offers a full range of construction services in Sierra Leone including residential construction, commercial building, gypsum ceiling installation, interior finishing, painting, electrical, plumbing, and renovation in Freetown.",
    canonical: `${BASE_URL}/services`,
    ogTitle: "Construction Services in Sierra Leone | HJ Construction",
    ogDescription:
      "Full-service construction company in Freetown offering residential, commercial, and industrial building, renovation, gypsum ceiling, painting, and interior finishing.",
    ogImage: OG_IMAGE,
    keywords:
      "Construction Services Sierra Leone, Gypsum Ceiling Freetown, Interior Finishing Sierra Leone, Painting Services Freetown",
  },
  projects: {
    title: "Our Projects | Construction Portfolio | HJ Construction Sierra Leone",
    description:
      "Browse HJ Construction's portfolio of completed construction projects in Freetown and Sierra Leone — from residential homes and commercial buildings to interior finishing and renovation work.",
    canonical: `${BASE_URL}/projects`,
    ogTitle: "Construction Projects Portfolio | HJ Construction Sierra Leone",
    ogDescription:
      "View our portfolio of completed residential, commercial, and interior finishing projects across Freetown and Sierra Leone.",
    ogImage: OG_IMAGE,
    keywords: "Construction Projects Sierra Leone, Building Projects Freetown, Construction Portfolio Sierra Leone",
  },
  gallery: {
    title: "Project Gallery | Construction Photos | HJ Construction Sierra Leone",
    description:
      "Explore HJ Construction's gallery of completed construction and interior finishing projects in Freetown and Sierra Leone. See the quality of our workmanship across all services.",
    canonical: `${BASE_URL}/gallery`,
    ogTitle: "Project Gallery | HJ Construction Freetown Sierra Leone",
    ogDescription:
      "High-quality construction and interior finishing project photos from HJ Construction — Freetown's premier building company.",
    ogImage: OG_IMAGE,
    keywords: "Construction Gallery Sierra Leone, Building Photos Freetown, Interior Finishing Gallery Sierra Leone",
  },
  contact: {
    title: "Contact HJ Construction | Get a Free Quote in Freetown, Sierra Leone",
    description:
      "Contact HJ Construction Company SL Ltd. for a free construction quote in Freetown or anywhere in Sierra Leone. Call us, WhatsApp us, or fill out our inquiry form.",
    canonical: `${BASE_URL}/contact`,
    ogTitle: "Contact HJ Construction | Free Quote Freetown Sierra Leone",
    ogDescription:
      "Get a free construction quote from Freetown's leading building contractor. Contact HJ Construction by phone, WhatsApp, or email.",
    ogImage: OG_IMAGE,
    keywords: "Contact Construction Company Freetown, Free Construction Quote Sierra Leone, Building Quote Freetown",
  },
  constructionCompanyFreetown: {
    title: "Construction Company in Freetown | HJ Construction SL Ltd.",
    description:
      "Looking for a construction company in Freetown? HJ Construction Company SL Ltd. is Sierra Leone's trusted building contractor, delivering residential, commercial, and industrial construction across Freetown and beyond.",
    canonical: `${BASE_URL}/construction-company-freetown`,
    ogTitle: "Best Construction Company in Freetown | HJ Construction",
    ogDescription:
      "HJ Construction is the leading construction company in Freetown, Sierra Leone. We build homes, offices, and industrial facilities with unmatched quality.",
    ogImage: OG_IMAGE,
    keywords:
      "Construction Company Freetown, Construction Company in Freetown Sierra Leone, Best Construction Company Freetown",
  },
  buildingContractorFreetown: {
    title: "Building Contractor in Freetown | HJ Construction Sierra Leone",
    description:
      "HJ Construction is Freetown's most trusted building contractor. We manage end-to-end residential, commercial, and renovation projects across Sierra Leone with guaranteed quality and on-time delivery.",
    canonical: `${BASE_URL}/building-contractor-freetown`,
    ogTitle: "Building Contractor Freetown | HJ Construction SL Ltd.",
    ogDescription:
      "Hire Freetown's top building contractor. HJ Construction delivers quality construction, renovation, and finishing services across Sierra Leone.",
    ogImage: OG_IMAGE,
    keywords: "Building Contractor Freetown, Building Contractor Sierra Leone, Construction Contractor Freetown",
  },
  houseRenovationFreetown: {
    title: "House Renovation in Freetown | HJ Construction Sierra Leone",
    description:
      "Expert house renovation services in Freetown and Sierra Leone. HJ Construction transforms existing properties into modern, beautiful spaces — on budget and on schedule.",
    canonical: `${BASE_URL}/house-renovation-freetown`,
    ogTitle: "House Renovation Freetown | HJ Construction SL Ltd.",
    ogDescription:
      "Freetown's trusted house renovation specialists. HJ Construction delivers full renovation and home upgrades across Sierra Leone.",
    ogImage: OG_IMAGE,
    keywords: "House Renovation Freetown, Home Renovation Sierra Leone, Property Renovation Freetown Sierra Leone",
  },
  gypsumCeilingFreetown: {
    title: "Gypsum Ceiling Installation in Freetown | HJ Construction",
    description:
      "Premium gypsum ceiling installation in Freetown and across Sierra Leone. HJ Construction installs flat, coffered, and designer gypsum ceilings for homes, offices, and commercial spaces.",
    canonical: `${BASE_URL}/gypsum-ceiling-installation-freetown`,
    ogTitle: "Gypsum Ceiling Installation Freetown | HJ Construction",
    ogDescription:
      "Expert gypsum ceiling installation in Freetown, Sierra Leone. HJ Construction delivers premium ceiling designs for residential and commercial spaces.",
    ogImage: OG_IMAGE,
    keywords:
      "Gypsum Ceiling Installation Freetown, Gypsum Ceiling Sierra Leone, False Ceiling Freetown, POP Ceiling Sierra Leone",
  },
  interiorFinishingFreetown: {
    title: "Interior Finishing in Freetown | HJ Construction Sierra Leone",
    description:
      "Professional interior finishing services in Freetown and Sierra Leone. HJ Construction delivers premium plastering, painting, flooring, cabinetry, and complete interior fit-outs.",
    canonical: `${BASE_URL}/interior-finishing-freetown`,
    ogTitle: "Interior Finishing Freetown | HJ Construction SL Ltd.",
    ogDescription:
      "Transform your interior with Freetown's premier interior finishing specialists. HJ Construction delivers premium fit-outs across Sierra Leone.",
    ogImage: OG_IMAGE,
    keywords:
      "Interior Finishing Freetown, Interior Finishing Sierra Leone, Interior Design Freetown, Interior Decoration Sierra Leone",
  },
  paintingServicesFreetown: {
    title: "Painting Services in Freetown | HJ Construction Sierra Leone",
    description:
      "Professional painting services in Freetown and Sierra Leone. HJ Construction delivers interior and exterior painting with premium paints and flawless finishes for homes and commercial properties.",
    canonical: `${BASE_URL}/painting-services-freetown`,
    ogTitle: "Painting Services Freetown | HJ Construction SL Ltd.",
    ogDescription:
      "Expert painting services in Freetown, Sierra Leone. Interior and exterior painting with premium materials by HJ Construction.",
    ogImage: OG_IMAGE,
    keywords:
      "Painting Services Freetown, Painting Contractors Sierra Leone, Exterior Painting Freetown, Interior Painting Sierra Leone",
  },
}

export const jsonLd = {
  organization: {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ConstructionCompany"],
    name: "HJ Construction Company SL Ltd.",
    alternateName: "HJ Construction",
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    image: OG_IMAGE,
    description:
      "HJ Construction Company SL Ltd. is Sierra Leone's leading construction company, delivering residential, commercial, and industrial construction, renovation, interior finishing, gypsum ceiling installation, and more across Freetown and Sierra Leone.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "12 Wilberforce Street",
      addressLocality: "Freetown",
      addressCountry: "SL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 8.4657,
      longitude: -13.2317,
    },
    telephone: "+23280100499",
    email: "info@hjconstruction.sl",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "16:00",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "Sierra Leone",
    },
    priceRange: "$$",
    sameAs: [
      "https://facebook.com/hjconstructionsl",
      "https://instagram.com/hjconstructionsl",
    ],
  },
}
