# Design Document: txtpls Landing Page

## 1. Project Overview
**txtpls** is a B2B SaaS platform designed for the hospitality and service industry. It replaces traditional in-room phones and service bells with a frictionless, QR-code-based chat system.

- **Objective:** Drive B2B leads via "Book a Demo" and "Start Free Trial" CTAs.
- **Key Value Prop:** No app downloads, no registrations, and real-time AI translation for seamless guest-staff communication.

## 2. Design & Brand Identity

### Aesthetic: "Boutique Hospitality meets Frictionless Tech"
- **Vibe:** Warm, inviting, earthy, and modern.
- **Visual Language:** Soft rounded corners (2rem+), subtle shadows, and breathable white space using warm off-white instead of pure white.

### Color Palette (STRICT)
- **Primary:** `#E67E5F` (Warm Coral/Terracotta) - Main CTAs, Icons, Accents.
- **Secondary:** `#FFBF69` (Golden Yellow) - Highlights, Secondary accents.
- **Tertiary/Surface:** `#FEF9EF` (Warm Cream) - Page and Card backgrounds.
- **Neutral/Text:** `#4A4442` (Dark Charcoal) - Typography, Inverted buttons, Dark sections.

### Typography
- **Headings:** Modern, clean sans-serif (e.g., Figtree or Inter) with bold weights for high-impact headlines.
- **Body:** Highly legible sans-serif with a focus on high contrast (`#4A4442` on `#FEF9EF`).

## 3. Technical Stack
- **Framework:** React 19 (TypeScript)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (with custom theme configuration for brand colors)
- **Routing:** React Router v7
- **Animations:** Framer Motion (for subtle fade-ins and interactive transitions)
- **Icons:** Lucide React & Material Symbols (rounded variant)

## 4. Architecture & Component Structure

### Pages
1.  **Home (`/`):** Comprehensive landing page following the architecture in `Gemini.md`.
2.  **Blog List (`/blog`):** Grid of hospitality insights and trends.
3.  **Blog Post (`/blog/:slug`):** Individual article view with focused reading experience.

### Core Components
- **`Layout`:** Global wrapper containing the glass-morphism navigation bar and the deep-charcoal rounded footer.
- **`Hero`:** Split-screen or centered section with the primary "Book a Demo" trigger.
- **`Comparison`:** Two-column "Problem vs. Solution" layout.
- **`StepCard`:** 3-step "How it Works" guide.
- **`FeatureGrid`:** 2x2 or 3x1 grid of core platform capabilities.
- **`TestimonialCarousel`:** Social proof cards using the Tertiary background.

## 5. Implementation Details

### Responsive Strategy
- **Mobile-First:** Prioritize the mobile experience, specifically the QR-scan simulation and guest interface mockups.
- **Navigation:** Mobile drawer for links; fixed "glass" header for desktop.

### SEO & Performance
- **Semantic HTML:** Proper use of `<header>`, `<main>`, `<footer>`, and heading hierarchies (H1-H4).
- **Metadata:** Dynamic titles and descriptions per page (handled via `metadata.json` or React-specific hooks).
- **Images:** Placeholder lifestyle imagery with descriptive `alt` tags focusing on keywords like "Hospitality Guest Messaging."

## 6. Key Features to Implement
- [x] **Hero Section:** High-impact headline and dual CTAs.
- [x] **The Problem vs. Solution:** Contrast between outdated tech and txtpls.
- [x] **How It Works:** Simple 3-step visual guide.
- [x] **Real-Time AI Translation Demo:** Interactive or animated mockup showing language conversion.
- [x] **Insights Hub:** Functional blog routing and list view.
- [ ] **Contact/Demo Form:** Lead generation form with validation (Planned).
