
export interface Project {
  id: string
  title: string
  category: string
  location: string
  year: string
  description: string
  image: string
  featured: boolean
  tags: string[]
}

export const projects: Project[] = [
  {
    id: "stone-wall-cladding",
    title: "Premium Stone Wall Cladding",
    category: "Interior Finishing",
    location: "Freetown, Sierra Leone",
    year: "",
    description:
      "Precision-installed natural stone wall cladding delivering a sophisticated and timeless aesthetic for a commercial interior space.",
    image: "/images/stone.jpg",
    featured: true,
    tags: ["Tiling", "Stone Cladding", "Interior Finishing"],
  },
  {
    id: "commercial-outdoor-lighting",
    title: "Commercial Outdoor & Lighting Design",
    category: "Commercial Construction",
    location: "Freetown, Sierra Leone",
    year: "",
    description:
      "Full outdoor construction and ambient lighting installation for a commercial property, creating a dramatic and secure nighttime environment.",
    image: "/images/lights.jpg",
    featured: true,
    tags: ["Commercial", "Electrical", "Outdoor Design"],
  },
  {
    id: "residential-exterior",
    title: "Residential Exterior Construction",
    category: "Residential Construction",
    location: "Freetown, Sierra Leone",
    year: "",
    description:
      "Complete residential construction including rendered exterior walls, professional painting, drainage channels, and architectural detailing.",
    image: "/images/out-door.jpg",
    featured: true,
    tags: ["Residential", "Painting", "Exterior"],
  },
  {
    id: "luxury-interior-finishing-1",
    title: "Luxury Living Room Fit-Out",
    category: "Interior Finishing",
    location: "Freetown, Sierra Leone",
    year: "",
    description:
      "High-end interior finishing and luxury furniture arrangement for a premium residential living space, achieving an elegant and sophisticated atmosphere.",
    image: "/images/post-1.jpg",
    featured: true,
    tags: ["Interior Finishing", "Luxury", "Residential"],
  },
  {
    id: "executive-interior-suite",
    title: "Executive Interior Suite",
    category: "Interior Finishing",
    location: "Freetown, Sierra Leone",
    year: "",
    description:
      "Contemporary interior fit-out with designer furniture and refined finishes for a high-end residential property.",
    image: "/images/executive.jpg",
    featured: false,
    tags: ["Interior Finishing", "Contemporary", "Residential"],
  },
  {
    id: "premium-lounge-design",
    title: "Premium Lounge & Reception Design",
    category: "Interior Finishing",
    location: "Freetown, Sierra Leone",
    year: "",
    description:
      "Complete lounge and reception area finishing with premium upholstery selection, lighting, and porcelain floor installation.",
    image: "/images/loung.jpg",
    featured: false,
    tags: ["Interior Finishing", "Lounge Design", "Flooring"],
  },
  {
    id: "modern-furniture-installation",
    title: "Modern Residential Furniture Installation",
    category: "Interior Finishing",
    location: "Freetown, Sierra Leone",
    year: "",
    description:
      "Modern residential interior finishing with bespoke furniture arrangement, creating a cohesive and elegant living environment.",
    image: "/images/furniture.jpg",
    featured: false,
    tags: ["Interior Finishing", "Furniture", "Modern Design"],
  },
  {
  id: "modern-bedroom-interior",
  title: "Modern Bedroom Interior",
  category: "Interior Finishing",
  location: "Freetown, Sierra Leone",
  year: "",
  description:
    "Elegant bedroom interior finishing featuring a premium gypsum ceiling, modern lighting, stylish wall finishes, and high-quality craftsmanship for a comfortable and contemporary living space.",
  image: "/images/bed-room.jpg",
  featured: false,
  tags: ["Bedroom", "Interior Finishing", "Gypsum Ceiling"],
},
{
  id: "gypsum-ceiling-project",
  title: "Custom Gypsum Ceiling Installation",
  category: "Interior Finishing",
  location: "Freetown, Sierra Leone",
  year: "",
  description:
    "Installation of a premium gypsum ceiling with recessed lighting, decorative moldings, and a modern finish to enhance the interior space.",
   image: "/images/gypsum.jpg",
  featured: false,
  tags: ["Gypsum Ceiling", "Interior Finishing", "Lighting"],
},

]

export const projectCategories = [
  "All",
  "Residential Construction",
  "Commercial Construction",
  "Interior Finishing",
  "Renovation",
]
