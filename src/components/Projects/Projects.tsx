import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, MapPin, Tag } from "lucide-react"
import { projects, projectCategories } from "@/content/projects"

interface ProjectsProps {
  limit?: number
  showFilters?: boolean
  showTitle?: boolean
}

export default function Projects({ limit, showFilters = false, showTitle = true }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered =
    activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory)
  const displayed = limit ? filtered.slice(0, limit) : filtered

  return (
    <section
      className="bg-dark-surface py-20 lg:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p
              className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="w-8 h-px bg-gold" />
              recent projects
              <span className="w-8 h-px bg-gold" />
            </p>
              <h2
                id="projects-heading"
                className="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Our Latest Projects
              </h2>
            </div>
            {!showFilters && (
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-gold hover:text-gold-light text-sm font-semibold tracking-wide transition-colors duration-200 group shrink-0"
                aria-label="View all construction projects"
              >
                View All Projects
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            )}
          </div>
        )}

        {/* Category filters */}
        {showFilters && (
          <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter projects by category">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-xs font-semibold tracking-wide border transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-gold text-dark border-gold"
                    : "bg-transparent text-white/70 border-dark-border hover:border-gold/50 hover:text-white"
                }`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {displayed.map((project) => (
            <article
              key={project.id}
              className="group relative overflow-hidden bg-dark-card border border-dark-border hover:border-gold/40 transition-all duration-300"
              aria-label={project.title}
            >
              <div className="aspect-4/3 overflow-hidden bg-dark">
                <img
                  src={project.image}
                  alt={`${project.title} — HJ Construction project in ${project.location}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <p className="text-gold text-[10px] font-bold tracking-widest uppercase mb-1">
                  {project.category}
                </p>
                <h3
                  className="text-white font-bold text-sm mb-2 leading-snug"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.title}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed mb-3 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex items-center gap-3 text-[10px] text-white/50">
                  <span className="flex items-center gap-1">
                    <MapPin size={10} />
                    {project.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Tag size={10} />
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Static bottom label */}
              <div className="p-4 border-t border-dark-border group-hover:opacity-0 transition-opacity duration-300">
                <p className="text-[10px] text-gold font-bold tracking-widest uppercase mb-0.5">
                  {project.category}
                </p>
                <h3
                  className="text-white text-sm font-semibold leading-snug"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
