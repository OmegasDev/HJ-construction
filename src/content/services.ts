export interface Service {
  id: string
  slug: string
  title: string
  shortTitle: string
  description: string
  longDescription: string
  icon: string
  keywords: string[]
  features: string[]
  image: string
}

export const services: Service[] = [
  {
    id: "residential-construction",
    slug: "residential-construction",
    title: "Residential Construction",
    shortTitle: "Residential",
    description:
      "Building beautiful, durable homes tailored to your lifestyle and budget across Freetown and Sierra Leone.",
    longDescription:
      "From single-family homes to multi-unit developments, HJ Construction delivers residential construction that stands the test of time. We handle every phase from foundation to finishing, ensuring your dream home becomes a reality — on schedule and within budget.",
    icon: "home",
    keywords: ["Residential Construction Freetown", "Home Building Sierra Leone", "House Construction Freetown"],
    features: ["Custom home design", "Foundation to finish", "Premium materials", "On-time delivery"],
   image: "/images/post-1.jpg",
},
  {
    id: "commercial-construction",
    slug: "commercial-construction",
    title: "Commercial Construction",
    shortTitle: "Commercial",
    description:
      "Functional and innovative commercial spaces built for businesses, retail, and organizations across Sierra Leone.",
    longDescription:
      "We build commercial spaces that drive business success. From office complexes to retail centers, HJ Construction understands that commercial properties must be durable, functional, and designed to impress clients and employees alike.",
    icon: "building2",
    keywords: ["Commercial Construction Sierra Leone", "Office Building Freetown", "Retail Construction SL"],
    features: ["Office complexes", "Retail centers", "Warehouses", "Mixed-use developments"],
    image: "/images/commercial.jpg",
  },
  {
    id: "industrial-construction",
    slug: "industrial-construction",
    title: "Industrial Construction",
    shortTitle: "Industrial",
    description:
      "Heavy-duty industrial facilities engineered for performance, safety, and long-term operational efficiency.",
    longDescription:
      "HJ Construction has the expertise and equipment to deliver complex industrial construction projects across Sierra Leone. Our team manages factories, processing plants, warehouses, and other heavy infrastructure with precision engineering and strict safety compliance.",
    icon: "factory",
    keywords: ["Industrial Construction Sierra Leone", "Factory Construction Freetown", "Warehouse Building SL"],
    features: ["Factories & plants", "Warehouses", "Processing facilities", "Heavy infrastructure"],
    image: "/images/industrial.jpg",
  },
  {
    id: "house-renovation",
    slug: "house-renovation",
    title: "House Renovation",
    shortTitle: "Renovation",
    description:
      "Transforming existing properties into modern, efficient, and beautiful living and working spaces.",
    longDescription:
      "Whether you are renovating an aging family home or modernizing a commercial property, HJ Construction delivers renovation projects that breathe new life into existing structures. We specialize in full-scale renovations that respect budget while maximizing transformation.",
    icon: "hammer",
    keywords: ["House Renovation Freetown", "Home Renovation Sierra Leone", "Property Renovation SL"],
    features: ["Full-scale renovation", "Partial upgrades", "Structural repairs", "Modern upgrades"],
    image: "/images/renovate.jpg",
  },
  {
    id: "gypsum-ceiling-installation",
    slug: "gypsum-ceiling-installation",
    title: "Gypsum Ceiling Installation",
    shortTitle: "Gypsum Ceiling",
    description:
      "Premium gypsum ceiling installations that add elegance, insulation, and acoustic comfort to any space.",
    longDescription:
      "HJ Construction is among the most trusted providers of gypsum ceiling installation in Freetown and across Sierra Leone. Our team installs flat, coffered, suspended, and designer ceilings that transform ordinary rooms into premium spaces with superior finish quality.",
    icon: "layers",
    keywords: [
      "Gypsum Ceiling Installation Freetown",
      "Gypsum Ceiling Sierra Leone",
      "False Ceiling Freetown",
      "POP Ceiling Sierra Leone",
    ],
    features: ["Flat & coffered designs", "Suspended ceilings", "Acoustic panels", "Custom patterns"],
    image: "/images/ceiling.jpg",
  },
  {
    id: "painting-services",
    slug: "painting-services",
    title: "Painting Services",
    shortTitle: "Painting",
    description:
      "Professional interior and exterior painting using premium paints to beautify and protect every surface.",
    longDescription:
      "Our painting team delivers flawless finishes for both interior and exterior surfaces. Using premium weather-resistant paints and expert application techniques, we ensure lasting color, protection, and beauty for homes and commercial properties across Sierra Leone.",
    icon: "paintbrush",
    keywords: [
      "Painting Services Freetown",
      "Painting Contractors Sierra Leone",
      "Exterior Painting Freetown",
      "Interior Painting Sierra Leone",
    ],
    features: ["Interior painting", "Exterior painting", "Decorative finishes", "Weatherproof coatings"],
    image: "/images/paint.jpg",
  },
  {
    id: "electrical-installation",
    slug: "electrical-installation",
    title: "Electrical Installation",
    shortTitle: "Electrical",
    description:
      "Safe, certified electrical installations and systems for residential, commercial, and industrial projects.",
    longDescription:
      "HJ Construction provides comprehensive electrical installation services across Sierra Leone. Our certified electricians handle everything from basic wiring to advanced electrical systems, solar integration, generator installations, and smart lighting solutions.",
    icon: "zap",
    keywords: [
      "Electrical Installation Sierra Leone",
      "Electrician Freetown",
      "Wiring Services Sierra Leone",
      "Solar Installation Freetown",
    ],
    features: ["Full wiring", "Solar systems", "Generator installation", "Smart lighting"],
    image: "images/electric.jpg",
  },
  {
  id: "building-contractor",
  slug: "building-contractor",
  title: "Building Contractor",
  shortTitle: "Contractor",
  description:
    "Professional building contracting services delivering residential, commercial, and industrial projects from planning to completion.",
  longDescription:
    "HJ Construction is a trusted building contractor in Freetown and across Sierra Leone, managing every stage of construction with precision and professionalism. From project planning and site preparation to structural work, finishing, and project delivery, we ensure every build meets the highest standards of quality, safety, and durability while staying on schedule and within budget.",
  icon: "hard-hat",
  keywords: [
    "Building Contractor Sierra Leone",
    "Building Contractor Freetown",
    "Construction Company Sierra Leone",
    "General Contractor Freetown",
  ],
  features: [
    "Project management",
    "Residential construction",
    "Commercial construction",
    "Quality assurance",
  ],
  image: "/images/building-contractor.jpg",
},
  {
    id: "tiling",
    slug: "tiling",
    title: "Tiling",
    shortTitle: "Tiling",
    description:
      "Expert tiling for floors, walls, and bathrooms using premium ceramic, porcelain, and stone materials.",
    longDescription:
      "Our tiling experts bring precision and artistry to every project. Whether you need floor tiling, wall cladding, bathroom tiling, or decorative stone finishes, HJ Construction delivers installations that are perfectly aligned, beautifully finished, and built to last.",
    icon: "grid3x3",
    keywords: ["Tiling Services Freetown", "Floor Tiling Sierra Leone", "Wall Tiling Freetown", "Stone Cladding SL"],
    features: ["Floor tiling", "Wall cladding", "Bathroom tiling", "Stone & porcelain"],
    image: "/images/tile.jpg",
  },
  {
    id: "interior-finishing",
    slug: "interior-finishing",
    title: "Interior Finishing",
    shortTitle: "Interior",
    description:
      "Premium interior finishing that transforms raw structures into elegant, livable, and functional spaces.",
    longDescription:
      "Interior finishing is where construction meets craftsmanship. HJ Construction handles all aspects of interior completion — from plastering and painting to fitted cabinetry, flooring, light fixtures, and bespoke furniture arrangement — delivering spaces that are truly move-in ready.",
    icon: "sparkles",
    keywords: [
      "Interior Finishing Sierra Leone",
      "Interior Finishing Freetown",
      "Interior Design Freetown",
      "Interior Decoration Sierra Leone",
    ],
    features: ["Plastering & painting", "Fitted cabinetry", "Premium flooring", "Complete fit-out"],
    image: "/images/decor.jpg",
  },
  {
    id: "general-maintenance",
    slug: "general-maintenance",
    title: "General Maintenance",
    shortTitle: "Maintenance",
    description:
      "Comprehensive building maintenance programs to protect, preserve, and enhance your property value.",
    longDescription:
      "HJ Construction offers structured maintenance programs for residential and commercial properties across Sierra Leone. From routine inspections and repairs to emergency call-outs, our maintenance teams ensure your property remains safe, functional, and well-presented year-round.",
    icon: "wrench",
    keywords: [
      "Building Maintenance Sierra Leone",
      "Property Maintenance Freetown",
      "Facility Management Sierra Leone",
    ],
    features: ["Scheduled maintenance", "Emergency repairs", "Property inspections", "Full facility management"],
    image: "/images/general.jpg",
  },
]
