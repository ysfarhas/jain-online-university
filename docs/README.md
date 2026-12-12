# 🎓 JAIN Online University — Front-End Web Architecture (Stage 1)

[![Institution](https://img.shields.io/badge/University-JAIN%20(Deemed--to--be%20University)-002b49.svg)](https://onlinejain.com)
[![Accreditation](https://img.shields.io/badge/NAAC-A%2B%2B%20(3.71%20CGPA)-d4af37.svg)](https://onlinejain.com)
[![Ranking](https://img.shields.io/badge/NIRF-Top%2065-2563eb.svg)](https://onlinejain.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An institutional, accessible front-end skeleton and UI system created for **JAIN (Deemed-to-be University)**, Bangalore, focusing on **JAIN Online** events, annual convocations, entrepreneurship fests, hackathons, academic milestones, and admission inquiries.

---

## 📑 Table of Contents

- [1. Architectural Overview](#1-architectural-overview)
- [2. Folder-Wise Routing Logic (Avoiding `/home.html`)](#2-folder-wise-routing-logic-avoiding-homehtml)
- [3. Complete Project Directory Structure](#3-complete-project-directory-structure)
- [4. Modular Component Architecture (`components/`)](#4-modular-component-architecture-components)
- [5. Official Branding & Asset Pipeline](#5-official-branding--asset-pipeline)
- [6. UI/UX Design System & Features](#6-uiux-design-system--features)
  - [Dark & Light Theme Mode](#dark--light-theme-mode)
  - [Hero Carousel Slider](#hero-carousel-slider)
  - [Interactive Milestones Timeline](#interactive-milestones-timeline)
  - [Important Dates Timetable](#important-dates-timetable)
  - [Filter Tabs & Lightbox Gallery](#filter-tabs--lightbox-gallery)
  - [Contact & Registration Form](#contact--registration-form)
- [7. Documentation Viewer (`/docs`)](#7-documentation-viewer-docs)
- [8. Getting Started & Running Locally](#8-getting-started--running-locally)
- [9. License & Disclosures](#9-license--disclosures)

---

## 1. Architectural Overview

This project has been structured according to enterprise web standards, separating source application pages (`src/app/`), stylesheets (`src/css/`), scripts (`src/js/`), and static media assets (`src/assets/`).

### Institution Highlights Built into the System:
- **Parent Institution**: JAIN (Deemed-to-be University), Bangalore, founded in 1990 by visionary educationist **Dr. Chenraj Roychand** (originally Sri Bhagawan Mahaveer Jain College - SBMJC).
- **Accreditation**: Highest **NAAC 'A++' Grade** with a **3.71 CGPA** out of 4.0.
- **Entitlements**: UGC-DEB recognized online undergraduate and postgraduate degrees (Online MBA, MCA, BBA, B.Com).
- **Scale**: Serving **50,000+ global learners** across 50+ countries.

---

## 2. Folder-Wise Routing Logic (Avoiding `/home.html`)

### ❓ The Problem with Traditional Flat Files:
In traditional web prototypes, files are often saved flatly as `home.html`, `about.html`, `events.html`, and `contact.html`. This leads to several issues:
1. **Unprofessional URLs**: The browser address bar displays `example.com/home.html` or `example.com/about.html`, which looks raw and amateurish.
2. **SEO & Indexing Disadvantages**: Search engines and directory routers penalize or treat `.html` file paths as brittle static endpoints rather than canonical RESTful resources.
3. **Web Server Mismatch**: Production web servers (Nginx, Apache, Cloudflare Pages, Netlify, Vercel, GitHub Pages) default to directory indexing. Exposing raw `.html` extensions complicates server rewrite rules and route matching.

### 💡 The Folder-Wise Directory Indexing Solution:
Every major page is encapsulated in its own dedicated directory containing an `index.html` file:

| Route Path | Physical File Path | Why This Is Better |
| :--- | :--- | :--- |
| **`/` or `/app/`** | `src/app/index.html` | Resolves cleanly to root without showing `/home.html`. |
| **`/about/`** | `src/app/about/index.html` | Clean URL: clean folder name without `.html` extension. |
| **`/events/`** | `src/app/events/index.html` | Canonical route for events, fests, and important dates. |
| **`/gallery/`** | `src/app/gallery/index.html` | Clean media gallery directory index. |
| **`/contact/`** | `src/app/contact/index.html` | Clean inquiry and event registration endpoint. |
| **`/docs/`** | `docs/index.html` | Integrated markdown reader showing this documentation. |

### 🔄 Multi-Environment Compatibility:
All links between pages use relative directory navigation (e.g., `../events/index.html` or `../about/index.html`). This ensures:
- **Zero Broken Links Offline**: Works locally directly from disk (`file:///`) without requiring a server setup.
- **Instant Web Server Deployment**: When hosted on any HTTP server, clean URL rewrite modules automatically serve `/about/` as the default directory index.

---

## 3. Complete Project Directory Structure

```
Farhas/
├── index.html                           # Root portal redirect to src/app/index.html
├── favicon.ico                          # Multi-resolution browser favicon (16x16, 32x32, 48x48)
├── favicon.png                          # High-res 256x256 PNG favicon
├── apple-touch-icon.png                 # Apple Touch Icon (180x180)
├── README.md                            # Comprehensive system documentation
├── LICENSE                              # MIT License
├── Jain_Online_University_Stage1.zip    # Submission zip package
│
├── docs/                                # Interactive Documentation Portal
│   ├── index.html                       # In-browser reader for README.md
│   └── README.md                        # Synced documentation copy
│
└── src/                                 # Main Source Directory
    ├── app/                             # Application Pages
    │   ├── index.html                   # Home Portal (Carousel, stats, flagship events, dates)
    │   ├── about/
    │   │   └── index.html               # About JAIN University & Milestones timeline
    │   ├── events/
    │   │   └── index.html               # Flagship Summits, Hackathons & Official Dates
    │   ├── gallery/
    │   │   └── index.html               # Life at JAIN photo gallery & lightbox modal
    │   ├── contact/
    │   │   └── index.html               # Registration & Admission Inquiry Form
    │   │
    │   └── components/                  # Modular Component Templates
    │       ├── navbar.html              # Sticky navigation & announcement bar component
    │       ├── footer.html              # 4-column global footer component
    │       ├── buttons.html             # Button styles, badges & switcher component
    │       ├── carousel.html            # Hero carousel component specification
    │       └── card.html                # Reusable event, milestone & stat card templates
    │
    ├── css/
    │   └── style.css                    # Unified CSS (CSS variables, responsive grid, animations)
    │
    ├── js/
    │   └── main.js                      # Core JavaScript (Theme switch, carousel, lightbox, validation)
    │
    └── assets/                          # Static Media Pipeline
        └── images/                      # All PNG imagery & official logos (zero SVGs used)
            ├── favicon.ico              # Standard multi-resolution favicon
            ├── favicon.png              # High-resolution favicon
            ├── favicon-32x32.png        # 32x32 standard browser tab icon
            ├── favicon-16x16.png        # 16x16 standard browser tab icon
            ├── apple-touch-icon.png     # iOS touch icon
            ├── Jain-online_logo.png     # Official JAIN Online logo (from CloudFront CDN)
            ├── campus.png               # JAIN Global Campus Bengaluru
            ├── founder.png              # Chancellor Dr. Chenraj Roychand
            ├── hero-slide1.png          # Convocation 2026 banner (1200x500)
            ├── hero-slide2.png          # JEFW Startup Festival banner (1200x500)
            ├── hero-slide3.png          # TechSynapse Hackathon banner (1200x500)
            ├── event-convocation.png    # Convocation card illustration
            ├── event-jefw.png           # Entrepreneurship card illustration
            ├── event-hackathon.png      # Tech coding hackathon card illustration
            ├── event-masterclass.png    # CXO masterclass series illustration
            ├── event-cultural.png       # Samanvaya Cultural Odyssey card
            ├── event-careerfair.png     # Placement drive card
            └── gallery-1.png..8.png     # Photo gallery items (800x550)
```

---

## 4. Modular Component Architecture (`components/`)

Reusable HTML partials are stored in `src/app/components/`:

1. **`navbar.html`**:
   - Announcement banner with NAAC A++ (CGPA 3.71) status and helpline hotline.
   - Sticky header with official university logo.
   - Responsive navigation menu with active page indicator pills.
   - Dark/Light mode toggle button and mobile hamburger trigger.

2. **`footer.html`**:
   - 4-column layout: Institutional overview, quick navigation links, degree programs, and newsletter registration.
   - Social icons (LinkedIn, Twitter/X, YouTube, Instagram).
   - UGC mandatory disclosure and copyright legal notice.

3. **`buttons.html`**:
   - `.btn-primary`: Gradient navy with elevation shadow.
   - `.btn-accent`: Gold CTA for high-conversion actions (e.g. *Apply / Join*).
   - `.btn-outline`: Clean secondary bordered action.
   - `.filter-btn`: Rounded capsule filters for categorizing events and gallery photos.
   - Badges: Status pills for `.badge-gold`, `.badge-blue`, and `.badge-green`.

4. **`carousel.html`**:
   - Full-width hero banner container with auto-sliding slides, previous/next controls, and indicator dots.

5. **`card.html`**:
   - Reusable card patterns for events, institutional stats, and timeline nodes.

---

## 5. Official Branding & Asset Pipeline

### Official Real University Logo
- Sourced directly from the official CDN endpoint:  
  `https://d9jmtjs5r4cgq.cloudfront.net/partner_organisation/1/olympus_logo/Jain-online_logo.png`
- Stored as `src/assets/images/logos/Jain-online_logo.png`.
- High-contrast CSS drop-shadow filters automatically adjust the logo when toggling between Light and Dark mode.

### High-Resolution PNG Photography
- 100% PNG image format across the entire codebase (zero SVGs used in `<img>` tags).
- High-DPI photographic assets curated specifically for higher education:
  - **Convocation**: Graduating scholars in cap and gowns celebrating academic excellence.
  - **JEFW**: Student founders pitching to angel investors and venture capital panels.
  - **TechSynapse**: Collaborative engineering teams coding in modern innovation labs.
  - **Campus & Leadership**: The Bengaluru campus and Chancellor Dr. Chenraj Roychand.

---

## 6. UI/UX Design System & Features

### 🌓 Dark & Light Theme Mode
- Fully implemented via CSS custom properties on `:root` and `[data-theme="dark"]`.
- The user's theme selection is stored in `localStorage` (`jain_theme`) and synced across all pages.
- Fallback support automatically detects system dark mode (`prefers-color-scheme: dark`).

### 🎠 Hero Carousel Slider
- Auto-advances every 5 seconds with a smooth cubic-bezier sliding transition.
- Automatically pauses on mouse hover to allow comfortable reading.
- Includes interactive navigation buttons (`❮` and `❯`) and indicator dots.

### 🏆 Interactive Milestones Timeline
- Present on `src/app/about/index.html`.
- Displays alternating timeline nodes tracing university history from 1990 (foundation of SBMJC) to 2008–2009 (Deemed University status), 2021 (JAIN Online launch), and 2024–2026 (NAAC A++ with 3.71 CGPA).

### 📅 Important Dates Timetable
- Academic calendar tracking Winter Admissions deadlines, CIA internal assessments, Term End Examination (TEE) registration windows, and convocation schedules.
- Formatted with clear status pills (**Closing Soon**, **Active**, **Scheduled**, **Upcoming**).

### 🖼️ Filter Tabs & Lightbox Gallery
- Categorized photo gallery filtering into: *All*, *Convocations*, *Hackathons & Labs*, *Entrepreneurship*, and *Student Community*.
- Interactive lightbox modal displays enlarged images with title and event description, supporting `Escape` key and backdrop-click to dismiss.

### 📝 Contact & Registration Form
- Comprehensive client-side form validation ensuring name, valid email regex format, phone number, and interest program are provided before submission.
- Supports pre-filling dropdown options via URL parameters (e.g. `contact/index.html?event=jefw` or `contact/index.html?event=convocation`).
- Inline feedback alert displays personalized confirmation upon submission.

---

## 7. Documentation Viewer (`/docs`)

To view this documentation within the browser:
- Navigate to [`docs/index.html`](./docs/index.html).
- Features a responsive in-browser Markdown document viewer styled with the JAIN University design system, complete with a table of contents, quick links to all application pages, and light/dark theme synchronization.

---

## 8. Getting Started & Running Locally

### Option A: Direct File Browser (Zero Installation)
Simply open [`index.html`](./index.html) or [`src/app/index.html`](./src/app/index.html) in any modern browser (Chrome, Edge, Firefox, Safari). All relative paths will resolve directly from disk.

### Option B: Local Python HTTP Server
```bash
# From the project root folder (Farhas)
python -m http.server 8000
```
Then navigate to:
- **Application Portal**: `http://localhost:8000/src/app/`
- **Documentation**: `http://localhost:8000/docs/`

### Option C: VS Code Live Server
Right-click on `src/app/index.html` in VS Code and select **Open with Live Server**.

---

## 9. License & Disclosures

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for more details.

*Disclaimer: This project was prepared for academic demonstration and front-end architectural assessment (Stage 1) for JAIN (Deemed-to-be University).*

