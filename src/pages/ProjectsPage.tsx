import { useEffect } from "react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/SEO/SEOHead";
import Projects from "@/components/Projects/Projects";
import CTA from "@/components/CTA/CTA";
import { seoData } from "@/content/seo";

export default function ProjectsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <>
      <SEOHead seo={seoData.projects} />
      <main id="main-content">
        {/* Hero */}
        <section className="relative bg-dark pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0">
           <img
  src="/images/project.jpg"
  alt="HJ Construction completed projects portfolio"
  className="w-full h-full object-cover opacity-20"
  loading="eager"
/>
            <div className="absolute inset-0 bg-linear-to-r from-dark to-dark/60" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs text-text-muted">
                <li>
                  <Link to="/" className="hover:text-gold transition-colors">
                    Home
                  </Link>
                </li>
                <li className="text-dark-border">/</li>
                <li className="text-gold">Projects</li>
              </ol>
            </nav>
            <p
              className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="w-8 h-px bg-gold" />
              Our Portfolio
            </p>
            <h1
              className="text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight max-w-3xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Construction Projects Across Sierra Leone
            </h1>
          </div>
        </section>

        <Projects showFilters limit={undefined} showTitle={false} />
        <CTA />
      </main>
    </>
  );
}
