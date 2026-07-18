HJ CONSTRUCTION COMPANY LTD – PRODUCTION-READY WEBSITE PROMPT

I am designing a production-ready, premium website for HJ Construction Company Ltd, a construction and engineering company based in Freetown, Sierra Leone.

I will upload:

The company logo
Brand assets
An approved homepage/hero design that the client has already accepted
Project images

Do NOT redesign the approved hero. Use it as the visual foundation and extend it into a complete website while maintaining the exact design language, typography, spacing, colors, and premium feel.

The final output should look like a website built by a world-class digital agency—not a generic AI template.

Design Philosophy

The website should communicate:

Trust
Strength
Professionalism
Luxury craftsmanship
Engineering excellence
Modern construction
Reliability

The design should feel timeless and premium.

Avoid:

Random AI gradients
Generic layouts
Glassmorphism
Cartoon illustrations
Cheap-looking components
Overly colorful sections
Stock template appearance

Use:

Plenty of whitespace
Strong visual hierarchy
Large, bold headings
Premium cards
Clean layouts
Elegant transitions
Consistent spacing
Professional iconography

Every section should have its own visual identity while remaining cohesive.

Typography

Use modern premium fonts such as:

Geist
Inter
Manrope
Plus Jakarta Sans
Satoshi (or similar)

Typography should feel like Apple, Stripe, Linear, or Vercel.

Maintain consistent spacing, font weights, and readable line heights throughout.

Color Palette

Primary:
Black

Secondary:
Luxury Gold

Background:
White

Supporting colors:
Neutral greys

The website should immediately communicate a premium construction company.

Icons

Use modern, minimal icons that accurately represent each service.

Examples:

Building Construction
Engineering
Renovation
Interior Finishing
Painting
Electrical
Plumbing
Tiling
Gypsum Ceiling
Maintenance

Each icon must match its section.

Website Structure

Build a complete professional website.

Include:

Home
About
Services
Projects
Project Details
Gallery
Testimonials
FAQ
Contact
Privacy Policy
404 Page

Navigation should work correctly between every page.

Component Architecture (Very Important)

Design the project as if it will immediately be exported into React + Vite.

Every section must exist as an independent reusable component.

Example:

components/

Navbar/

Hero/

About/

Services/

Projects/

Gallery/

WhyChooseUs/

Testimonials/

FAQ/

CTA/

Contact/

Footer/

SEO/

Do NOT generate one massive page.

Everything must be modular.

Easy to edit.

Easy to replace.

Easy to maintain.

Content Management (Extremely Important)

Separate all content from components.

Create a dedicated folder for structured content.

Example:

src/

content/

company.js

services.js

projects.js

faq.js

testimonials.js

navigation.js

statistics.js

seo.js

Components should simply map over these data files.

No hardcoded text inside components.

The website should be easy to update by editing a single content file instead of JSX.

Think like a senior React developer building a scalable production application.

Automatic Project Gallery

This is a non-negotiable requirement.

The Projects section and Gallery page must be designed so they can later connect to a local folder.

Example structure:

public/

projects/

project1.jpg

project2.jpg

project3.jpg

...

or

assets/

projects/

The gallery should automatically display every image placed inside the folder.

Prepare the layout so I can later implement it using:

import.meta.glob()

or another automatic image-mapping approach.

No manually listing images.

No hardcoded gallery.

Gallery Layout

Desktop:

Modern masonry gallery.

Variable image heights.

Construction portfolio style.

Beautiful spacing.

Mobile:

DO NOT stack every image vertically.

Use a responsive Pinterest-style masonry layout with two columns where appropriate.

Maintain balanced spacing and visual rhythm.

Include:

Lazy loading
Image optimization
Smooth hover animations
Lightbox-ready design
Fast performance
Images

Use the client's supplied project photos wherever possible.

Especially for:

Hero
Featured Projects
Gallery
Services
Portfolio

If placeholders are required, use realistic African construction imagery that matches Sierra Leone.

Avoid unrealistic AI-generated architecture.

Website Sections

Include:

Hero
Company Overview
About HJ Construction
Mission
Vision
Core Values
Services
Featured Projects
Complete Gallery
Construction Process
Why Choose Us
Industries Served
Statistics
Testimonials
Frequently Asked Questions
Contact
Footer

Each section should feel unique and premium.

About Section

The client wants his personal photograph displayed in the About section.

Important:

Display his professional portrait alongside the company story.
Do NOT include biography text about him.
Do NOT create a "Meet the CEO" section.
The image should simply reinforce trust and professionalism while the text focuses entirely on HJ Construction Company Ltd, its mission, values, experience, and commitment to quality.
Services

Include:

Residential Construction
Commercial Construction
Industrial Construction
House Renovation
Gypsum Ceiling Installation
Painting Services
Electrical Installation
Plumbing
Tiling
Interior Finishing
General Maintenance

Each service should include:

Premium icon
Brief description
Learn More button
Call-to-action
SEO

The website must be fully SEO-ready.

Generate:

Meta Titles
Meta Descriptions
Canonical URLs
Open Graph Tags
Twitter Cards
JSON-LD Structured Data
Organization Schema
Local Business Schema
Service Schema
Breadcrumb Schema
Proper H1-H6 hierarchy
Semantic HTML structure
Internal linking strategy
Optimized image alt text
SEO-friendly URLs

Optimize naturally for keywords such as:

Construction Company in Freetown
Building Contractor Sierra Leone
Construction Company Sierra Leone
House Renovation
Gypsum Ceiling Installation
Painting Services
Interior Finishing
Commercial Construction
Residential Construction
Electrical Installation
General Maintenance
Construction Engineering

Avoid keyword stuffing.

Performance

Target:

Lighthouse Performance 100
Accessibility 100
Best Practices 100
SEO 100

Use:

Lazy loading
Code splitting
Responsive images
Optimized assets
Minimal JavaScript
Semantic HTML
Accessible components
Mobile First

Design mobile-first.

Do NOT simply stack desktop layouts.

Redesign each section intelligently for mobile while preserving the premium look.

Animations

Use tasteful animations only.

Examples:

Fade
Reveal
Slide
Hover elevation
Smooth scrolling
Micro interactions

No excessive animations.

Accessibility

Ensure:

WCAG compliance
Keyboard navigation
Focus states
Proper contrast
Screen-reader friendly markup
ARIA labels where appropriate
Google Business Integration

Prepare sections for:

Google Business Profile
Embedded Google Map
Business Hours
Phone
WhatsApp
Email
Office Address
Directions
Contact Section

Include:

Inquiry Form
Phone Number
WhatsApp
Email
Office Address
Embedded Map
Business Hours
Floating Action Button

Create a floating WhatsApp button that is visible across the entire website.

Requirements:

Fixed to the bottom-right corner.
Modern rounded design with WhatsApp branding.
Include both the WhatsApp icon and the text "Contact HJ" (not just the icon).
On desktop, display the full button with icon + text.
On mobile, keep it compact but still show "Contact HJ" if space allows.
Add a subtle pulse or hover animation to draw attention without being distracting.
Clicking the button should open a WhatsApp conversation using the company's WhatsApp number.
Code Quality

Write the project as if another senior developer will maintain it.

Avoid duplicated code.

Keep components reusable.

Use scalable naming conventions.

Separate UI, content, and assets.

Everything should be organized, clean, and production-ready.