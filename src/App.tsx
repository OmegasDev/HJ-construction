import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "@/components/Navbar/Navbar"
import Footer from "@/components/Footer/Footer"
import WhatsAppButton from "@/components/WhatsApp/WhatsAppButton"

import HomePage from "@/pages/HomePage"
import AboutPage from "@/pages/AboutPage"
import ServicesPage from "@/pages/ServicesPage"
import ProjectsPage from "@/pages/ProjectsPage"
import GalleryPage from "@/pages/GalleryPage"
import ContactPage from "@/pages/ContactPage"
import NotFoundPage from "@/pages/NotFoundPage"
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage"
import ConstructionCompanyFreetown from "@/pages/seo/ConstructionCompanyFreetown"
import LocalSEOPage from "@/pages/seo/LocalSEOPage"
import { seoData } from "@/content/seo"

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[999] bg-gold text-dark px-4 py-2 font-bold text-sm"
      >
        Skip to main content
      </a>
      <Navbar />
      {children}
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <HomePage />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout>
              <AboutPage />
            </Layout>
          }
        />
        <Route
          path="/services"
          element={
            <Layout>
              <ServicesPage />
            </Layout>
          }
        />
        <Route
          path="/projects"
          element={
            <Layout>
              <ProjectsPage />
            </Layout>
          }
        />
        <Route
          path="/gallery"
          element={
            <Layout>
              <GalleryPage />
            </Layout>
          }
        />
        <Route
          path="/contact"
          element={
            <Layout>
              <ContactPage />
            </Layout>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <Layout>
              <PrivacyPolicyPage />
            </Layout>
          }
        />

        {/* Local SEO Landing Pages */}
        <Route
          path="/construction-company-freetown"
          element={
            <Layout>
              <ConstructionCompanyFreetown />
            </Layout>
          }
        />
        <Route
          path="/building-contractor-freetown"
          element={
            <Layout>
              <LocalSEOPage
                seo={seoData.buildingContractorFreetown}
                heading="Trusted Building Contractor in Freetown, Sierra Leone"
                subheading="End-to-end construction management, from planning to handover"
                intro="HJ Construction is Freetown's most reliable building contractor. We manage every phase of your residential, commercial, or renovation project — so you get results without the stress."
                body="As Freetown's most experienced building contractor, HJ Construction brings 10+ years of local expertise to every project. We handle planning permissions, procurement, construction, and final delivery — all under one roof. Our project managers ensure your build runs on time and within budget."
                serviceLabel="Building Contractor"
                bulletPoints={[
                  "Full project management from start to finish",
                  "Residential, commercial, and industrial builds",
                  "Licensed and insured professionals",
                  "Transparent pricing with no hidden costs",
                  "On-time delivery guaranteed",
                ]}
                heroImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop&auto=format"
                heroImageAlt="Building contractor managing construction project in Freetown Sierra Leone"
              />
            </Layout>
          }
        />
        <Route
          path="/house-renovation-freetown"
          element={
            <Layout>
              <LocalSEOPage
                seo={seoData.houseRenovationFreetown}
                heading="House Renovation Services in Freetown, Sierra Leone"
                subheading="Transform your property with Freetown's renovation specialists"
                intro="HJ Construction delivers complete house renovation services in Freetown and across Sierra Leone. We modernize and upgrade residential properties with quality craftsmanship and affordable pricing."
                body="Whether you're renovating a single room or undertaking a full property transformation, HJ Construction handles every aspect. Our renovation team specializes in structural upgrades, interior refurbishment, painting, tiling, and finishing — delivering results that exceed expectations."
                serviceLabel="House Renovation"
                bulletPoints={[
                  "Full and partial property renovations",
                  "Structural repairs and improvements",
                  "Interior and exterior refurbishment",
                  "Premium materials at fair prices",
                  "Minimal disruption, maximum results",
                ]}
                heroImage="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop&auto=format"
                heroImageAlt="House renovation project in Freetown Sierra Leone"
              />
            </Layout>
          }
        />
        <Route
          path="/gypsum-ceiling-installation-freetown"
          element={
            <Layout>
              <LocalSEOPage
                seo={seoData.gypsumCeilingFreetown}
                heading="Gypsum Ceiling Installation in Freetown, Sierra Leone"
                subheading="Premium gypsum ceiling designs for homes and commercial spaces"
                intro="HJ Construction is among the most trusted providers of gypsum ceiling installation in Freetown. We install flat, coffered, and designer ceilings that transform any space into something remarkable."
                body="Our gypsum ceiling specialists have completed hundreds of installations across Freetown and Sierra Leone. From simple flat ceilings to elaborate coffered and suspended designs, we bring precision craftsmanship to every project. We work with both residential and commercial clients."
                serviceLabel="Gypsum Ceiling Installation"
                bulletPoints={[
                  "Flat, coffered, and suspended ceiling designs",
                  "Acoustic and thermal insulation options",
                  "Fast installation with clean finish",
                  "Residential and commercial projects",
                  "Custom patterns and lighting integration",
                ]}
                heroImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format"
                heroImageAlt="Gypsum ceiling installation project in Freetown Sierra Leone"
              />
            </Layout>
          }
        />
        <Route
          path="/interior-finishing-freetown"
          element={
            <Layout>
              <LocalSEOPage
                seo={seoData.interiorFinishingFreetown}
                heading="Interior Finishing Services in Freetown, Sierra Leone"
                subheading="Premium interior fit-outs that make spaces truly exceptional"
                intro="HJ Construction delivers high-quality interior finishing services across Freetown and Sierra Leone. From plastering and painting to flooring, cabinetry, and complete fit-outs — we make interiors extraordinary."
                body="Interior finishing is the art of transforming a raw structure into a livable, beautiful space. HJ Construction's interior specialists bring the same precision and care to finishing as we do to construction. Our projects showcase the finest materials, flawless application, and attention to every detail."
                serviceLabel="Interior Finishing"
                bulletPoints={[
                  "Complete interior fit-outs from scratch",
                  "Plastering, painting, and ceiling work",
                  "Premium flooring installation",
                  "Fitted cabinetry and joinery",
                  "Furniture arrangement and styling",
                ]}
                heroImage="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop&auto=format"
                heroImageAlt="Interior finishing project in Freetown Sierra Leone"
              />
            </Layout>
          }
        />
        <Route
          path="/painting-services-freetown"
          element={
            <Layout>
              <LocalSEOPage
                seo={seoData.paintingServicesFreetown}
                heading="Professional Painting Services in Freetown, Sierra Leone"
                subheading="Interior and exterior painting with premium materials and flawless results"
                intro="HJ Construction provides professional painting services across Freetown and Sierra Leone. Our painting team delivers flawless interior and exterior finishes that protect and beautify your property."
                body="From residential homes to large commercial properties, HJ Construction's painting contractors deliver consistent, high-quality results. We use premium weather-resistant paints and professional application techniques to ensure your property looks its best and stays protected for years."
                serviceLabel="Painting Services"
                bulletPoints={[
                  "Interior and exterior painting",
                  "Weatherproof and long-lasting finishes",
                  "Residential and commercial projects",
                  "Surface preparation and priming",
                  "Wide range of premium paint colors",
                ]}
                heroImage="https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=800&h=600&fit=crop&auto=format"
                heroImageAlt="Professional painting services in Freetown Sierra Leone"
              />
            </Layout>
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
