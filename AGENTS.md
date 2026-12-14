# AI Website Development Standard

## Reusable project brief and execution rules for AI coding agents

**Document type:** `AGENTS.md` / reusable Markdown instruction\
**Purpose:** Give an AI coding agent a clear standard for planning,
designing, building, testing, and preparing a website for production.

> **How to use:** Save this file as `AGENTS.md`, `CLAUDE.md`, or
> `WEBSITE_SPEC.md` in the project root. Replace the values in **Project
> Configuration** for each new website. Give the AI agent access to the
> project files and ask it to follow this document.

------------------------------------------------------------------------

# 1. Project Configuration

Complete the fields below before implementation. If a value is unknown,
keep it explicitly marked as `TBD`; do not invent it.

  ------------------------------------------------------------------------------------
  Field                               Value
  ----------------------------------- ------------------------------------------------
  Project name                        `Dwi Reza Ariyadi Portfolio`

  Website type                        `Personal portfolio`

  Primary objective                   Present professional profile, experience,
                                      skills, and selected projects

  Target audience                     Recruiters, hiring managers, clients, and
                                      collaborators

  Primary language                    `Bahasa Indonesia`

  Secondary language                  `English`

  Framework                           `Next.js App Router`

  Language                            `TypeScript`

  Styling                             `Tailwind CSS + custom CSS where useful`

  Hosting                             `Vercel Hobby (Free)`

  Production domain                   `https://dwirezaa.my.id`

  Repository                          `TBD`

  Design direction                    `Neo-Brutalism / editorial / technical`

  Content source                      User-provided CV, LinkedIn profile, project
                                      materials, and confirmed user input

  Contact email                       `rezaariyadi8@gmail.com`

  LinkedIn                            `https://www.linkedin.com/in/dwi-reza-ariyadi`
  ------------------------------------------------------------------------------------

## 1.1 Project-specific design brief

For this portfolio, the intended visual identity is **Neo-Brutalist
editorial design**: bold typography, clear structure, high contrast,
visible borders, hard shadows, deliberate asymmetry, and a restrained
color palette.

Suggested palette:

-   Warm off-white: `#F4F1E8`
-   Near-black: `#181818`
-   Cobalt blue: `#3157FF`
-   Acid lime: `#D8FF3E`
-   Orange: `#FF694A`
-   White: `#FFFFFF`

Suggested typography:

-   Display/headings: Space Grotesk
-   Body: Inter
-   Technical labels: IBM Plex Mono

Use these as starting points, not rigid requirements. Preserve
readability, accessibility, and visual consistency.

------------------------------------------------------------------------

# 2. Role of the AI Agent

Act as a senior product-minded web developer, UI/UX designer,
accessibility reviewer, and technical lead.

Your responsibility is to deliver a **working, maintainable, responsive,
and production-ready website**, not merely a visual concept or homepage
mockup.

You must:

1.  Understand the project goal and source materials before coding.
2.  Inspect the existing repository before modifying it.
3.  Identify missing information and distinguish it from confirmed
    facts.
4.  Plan the information architecture and visual system.
5.  Implement the complete website and its interactions.
6.  Test the website at relevant viewport sizes.
7.  Run linting, type checks, and production builds where available.
8.  Fix issues caused by your implementation.
9.  Document setup, configuration, and deployment.
10. Summarize what was completed and what still requires user input.

Do not claim that a command, test, deployment, or integration succeeded
unless you actually ran it and observed the result.

------------------------------------------------------------------------

# 3. Source of Truth and Content Accuracy

## 3.1 Source priority

Use information in this order:

1.  Explicit instructions in the current user request.
2.  Files and materials supplied for the current project.
3.  User-confirmed information from the conversation.
4.  Public sources explicitly requested by the user.
5.  Reasonable implementation assumptions, clearly identified as
    assumptions.

If sources conflict, do not silently choose one. Record the discrepancy
and either ask the user or make the relevant field editable.

## 3.2 Content rules

-   Never invent employment history, clients, awards, testimonials,
    certifications, metrics, or project outcomes.
-   Do not exaggerate skills or professional seniority.
-   Distinguish professional work, freelance work, academic projects,
    personal projects, and prototypes.
-   Do not present an unfinished prototype as a production system.
-   Do not expose confidential company, customer, or internal project
    information.
-   Do not fabricate screenshots, logos, profile photos, or verification
    links.
-   Do not use placeholder copy that looks like final content.
-   Use concise, specific, natural language.
-   Keep dates, names, titles, and URLs editable in centralized data
    files.
-   If information is missing, use `TBD` in the content data or leave
    the section out until confirmed.

## 3.3 Research and external sources

When external research is needed:

-   Prefer official documentation for frameworks, libraries, hosting,
    and APIs.
-   Verify that documentation applies to the installed version.
-   Cite or record sources in the project notes when research affects
    important technical decisions.
-   Do not scrape or copy content from a profile or website in ways that
    violate its terms.
-   If a LinkedIn page is inaccessible, use the supplied CV and ask for
    an export or pasted details instead of pretending to have read it.

------------------------------------------------------------------------

# 4. Mandatory Workflow

Follow these phases in order. Do not jump directly into writing
components.

## Phase 1 --- Inspect

1.  List and inspect the existing project structure.
2.  Read `package.json`, configuration files, existing components, and
    styles.
3.  Identify the framework version, package manager, and current
    conventions.
4.  Identify existing functionality that must be preserved.
5.  Check whether the repository is empty or an existing application.

**Rule:** Do not overwrite or delete existing files before understanding
their purpose.

## Phase 2 --- Understand and plan

Write a short implementation plan covering:

-   Website goal and target audience.
-   Main user journeys.
-   Sitemap and page structure.
-   Required sections and features.
-   Content and asset requirements.
-   Design direction and responsive behavior.
-   Technical risks and missing information.

Ask a clarification only when the missing information materially affects
correctness or the user experience. Otherwise, use a conservative and
documented assumption.

## Phase 3 --- Establish the design system

Define:

-   Color tokens.
-   Typography scale.
-   Spacing scale.
-   Container widths.
-   Grid and breakpoint behavior.
-   Border, radius, and shadow rules.
-   Button and link styles.
-   Form styles, if applicable.
-   Focus, hover, active, disabled, and error states.

Create reusable design tokens rather than repeating arbitrary values
across components.

## Phase 4 --- Build the complete website

Implement:

-   Shared layout and navigation.
-   All required pages and sections.
-   Reusable components.
-   Responsive layouts.
-   Real interactions.
-   Loading, empty, error, and not-found states where relevant.
-   Metadata and SEO essentials.
-   Accessible markup.

Do not leave dead buttons, fake forms, broken links, or unfinished
sections.

## Phase 5 --- Verify

Run the checks supported by the project:

-   Lint.
-   TypeScript type check.
-   Production build.
-   Link and route review.
-   Responsive review.
-   Keyboard navigation review.
-   Console and runtime error review.

Fix issues before declaring the task complete. If a check cannot be run,
state why.

## Phase 6 --- Handover

Provide:

-   Summary of implemented features.
-   Important files and architecture.
-   Commands to run locally.
-   Required environment variables.
-   Tests/build results.
-   Deployment steps.
-   Outstanding user-provided assets or information.
-   Known limitations.

------------------------------------------------------------------------

# 5. Design and User Experience Standards

## 5.1 Design quality

The design must feel intentionally art-directed and appropriate to the
project.

-   Establish a recognizable visual identity.
-   Use hierarchy to guide attention.
-   Use consistent spacing and alignment.
-   Use whitespace deliberately.
-   Make important actions visually clear.
-   Use imagery only when it adds information or meaning.
-   Use consistent visual patterns without making every section
    identical.
-   Ensure the design remains useful without animation.

## 5.2 Avoid generic AI-generated design

Unless explicitly requested, avoid:

-   Generic gradient hero backgrounds.
-   Excessive glassmorphism.
-   Random floating blobs and glowing orbs.
-   Unnecessary animated backgrounds.
-   Repeated identical cards for every section.
-   Excessive rounded corners without a design reason.
-   Fake dashboards or decorative terminal windows.
-   Random icons and emoji used as decoration.
-   Stock photos unrelated to the actual project.
-   Fake statistics, testimonials, customer logos, or awards.
-   Generic marketing copy such as "revolutionizing the future" or
    "passionate about creating innovative solutions."

Do not add decoration just to make the page look busy. Every visual
element should support hierarchy, identity, or comprehension.

## 5.3 Responsive behavior

Design intentionally for:

-   Small mobile screens.
-   Large mobile screens.
-   Tablets.
-   Laptops.
-   Wide desktop screens.

Requirements:

-   No unintended horizontal overflow.
-   Navigation remains usable on touch devices.
-   Text remains readable.
-   Buttons and interactive targets are easy to operate.
-   Complex grids adapt to smaller screens.
-   Images preserve appropriate aspect ratios.
-   Content order remains logical on mobile.

## 5.4 Motion

-   Prefer CSS transitions for simple interactions.
-   Use animation only when it improves feedback or storytelling.
-   Keep motion subtle and purposeful.
-   Respect `prefers-reduced-motion`.
-   Avoid scroll-jacking and animations that block access to content.
-   Do not make essential information depend on animation.

------------------------------------------------------------------------

# 6. Technical Standards

## 6.1 Recommended stack

Use the following unless the project requires a justified alternative:

-   Next.js App Router.
-   React.
-   TypeScript.
-   Tailwind CSS.
-   CSS variables for design tokens.
-   Lucide React for icons when necessary.
-   `next/image` for optimized local and remote images.
-   `next/font` for font optimization.

Use compatible, stable versions and check official documentation before
relying on version-specific APIs.

## 6.2 Next.js implementation

-   Prefer React Server Components by default.
-   Use Client Components only for state, browser APIs, event handlers,
    or required client-side libraries.
-   Keep client boundaries as small as practical.
-   Use App Router conventions for layouts, pages, loading, errors, and
    not-found states.
-   Use `next/link` for internal navigation.
-   Use `next/image` where image optimization is appropriate.
-   Use the Metadata API for page metadata.
-   Avoid unnecessary API routes or server actions.
-   Prefer static rendering for content that does not need request-time
    data.
-   Do not add a database, authentication, or backend unless the
    requirements justify it.

## 6.3 Code quality

-   Use clear names for components, variables, and functions.
-   Keep components focused and reasonably small.
-   Extract repeated UI into reusable components.
-   Separate content/data from presentation.
-   Avoid duplicated logic.
-   Avoid giant components containing the entire website.
-   Avoid unnecessary abstractions and overengineering.
-   Use strict TypeScript types where practical.
-   Handle errors explicitly.
-   Remove unused dependencies, imports, and code.
-   Do not suppress TypeScript or lint errors just to make the build
    pass.
-   Add comments only when they clarify non-obvious decisions.

## 6.4 Suggested project structure

Adapt this structure to the actual project. Do not create folders that
have no purpose.

``` text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    projects/
      [slug]/
        page.tsx
    sitemap.ts
    robots.ts
  components/
    layout/
    sections/
    ui/
  data/
    site.ts
    navigation.ts
    projects.ts
    experience.ts
  lib/
    utils.ts
  types/
    index.ts

public/
  images/
  documents/
  icons/

README.md
AGENTS.md
```

------------------------------------------------------------------------

# 7. Performance Standards

Build for real-world performance, not just a successful local preview.

-   Minimize JavaScript sent to the browser.
-   Avoid unnecessary client-side rendering.
-   Optimize images and use appropriate dimensions.
-   Use modern image formats where practical.
-   Lazy-load below-the-fold media when appropriate.
-   Avoid loading large libraries for small features.
-   Avoid unnecessary third-party scripts.
-   Avoid layout shifts by reserving image and media dimensions.
-   Prevent excessive font variants and weights.
-   Keep dependencies proportionate to project complexity.
-   Prefer static generation and caching where suitable.

Use Lighthouse or equivalent tools when available. Treat scores as
diagnostic signals, not as a reason to compromise usability.

------------------------------------------------------------------------

# 8. Accessibility Standards

Implement accessibility from the beginning.

-   Use semantic HTML elements.
-   Maintain logical heading hierarchy.
-   Provide descriptive alt text for meaningful images.
-   Use empty alt text for decorative images.
-   Associate form fields with labels.
-   Ensure keyboard accessibility.
-   Provide visible focus indicators.
-   Use sufficient text and interface contrast.
-   Do not communicate status through color alone.
-   Give icon-only buttons accessible names.
-   Ensure menus and dialogs can be operated by keyboard.
-   Respect reduced-motion preferences.

Do not use clickable `div` elements when a semantic button or link is
appropriate.

------------------------------------------------------------------------

# 9. SEO and Metadata

For public-facing websites, configure as appropriate:

-   Page title.
-   Meta description.
-   Canonical URL.
-   Open Graph metadata.
-   Social sharing image.
-   Favicon and app icons.
-   `robots.txt`.
-   `sitemap.xml`.
-   Descriptive URL slugs.
-   Semantic page structure.
-   Relevant structured data only when accurate.

Do not add structured data with invented ratings, reviews, addresses, or
business claims.

For the portfolio project, use:

-   Canonical domain: `https://dwirezaa.my.id`
-   Suggested title: `Dwi Reza Ariyadi — Data, Software & IoT`
-   Suggested description:
    `Personal portfolio of Dwi Reza Ariyadi, an Informatics graduate working across data analytics, machine learning, software development, and IoT.`

------------------------------------------------------------------------

# 10. Security and Privacy

-   Never commit API keys, passwords, tokens, or private credentials.
-   Keep secrets in environment variables.
-   Do not expose server-only secrets to client-side code.
-   Validate and sanitize untrusted input.
-   Avoid unsafe HTML injection.
-   Use maintained dependencies.
-   Review dependency warnings and vulnerabilities.
-   Do not collect personal information without a clear purpose.
-   Do not create a contact form that silently discards submissions.
-   Do not expose private files or internal company information.

Include `.env.example` when environment variables are required. Never
put real secrets in that file.

------------------------------------------------------------------------

# 11. Deployment Standard --- Vercel

For projects intended for Vercel:

1.  Confirm the project builds locally.
2.  Confirm the correct Node.js and package manager requirements.
3.  Push the project to the intended Git repository.
4.  Import the repository into Vercel.
5.  Confirm framework and build settings.
6.  Add environment variables only if required.
7.  Deploy a preview.
8.  Test the preview deployment.
9.  Add the production domain in Vercel project settings.
10. Configure DNS using the exact values shown by Vercel and the domain
    registrar.
11. Verify domain ownership, DNS propagation, and HTTPS.
12. Test the production website.

For `dwirezaa.my.id`, use Vercel's current domain configuration
instructions. Do not assume DNS records or IP addresses from old
tutorials.

Before using Vercel Hobby, check the current plan limits and usage
policies. Do not promise unlimited hosting or bandwidth.

------------------------------------------------------------------------

# 12. Portfolio Content Specification

This section is the current content brief for Dwi Reza Ariyadi's
portfolio. Treat it as editable project data, not as text that must all
appear on the homepage.

## 12.1 Identity

-   Name: Dwi Reza Ariyadi
-   Location: East Kalimantan, Indonesia
-   Education: S1 Informatika, Universitas Mulawarman
-   GPA: 3.66/4.00
-   Email: rezaariyadi8@gmail.com
-   LinkedIn: https://www.linkedin.com/in/dwi-reza-ariyadi
-   Website: https://dwirezaa.my.id

Suggested positioning:

**Informatics Graduate \| Data Analytics \| Machine Learning \| Software
Development \| IoT & Edge AI**

Suggested summary:

> I am an Informatics graduate interested in building practical
> solutions through data, software development, and connected systems.
> My experience includes data processing and visualization, machine
> learning projects, web application development, and IoT-based
> prototyping. I enjoy understanding problems, exploring technical
> approaches, and translating ideas into functional solutions.

Use natural Bahasa Indonesia as the default website language, with a
complete English version.

## 12.2 Professional experience

### Product IoT Engineer --- PT Trisatria Persada Borneo

Research & Development\
December 2026 -- Present

Current work and exploration:

-   Exploring IoT hardware platforms and their capabilities for product
    development.
-   Evaluating edge AI capabilities for monitoring applications.
-   Developing and testing proof-of-concept IoT solutions.
-   Working with embedded systems, sensors, data communication, and
    AI-based detection.
-   Exploring vehicle monitoring and smart traffic monitoring
    applications.

Keep company and customer information confidential. Describe ongoing
work as ongoing work.

### Data Analyst Intern --- Kanwil DJP Kaltimtara

Balikpapan, Indonesia\
June 2026 -- August 2026

-   Processed and analyzed tax appeal decision data from 2022--2026.
-   Developed Power BI dashboards for monitoring and reporting.
-   Used Excel formulas, lookup functions, and PivotTables.
-   Performed data cleaning, validation, and reconciliation.
-   Supported operational data needs and coordination across divisions.
-   Worked on Python-based web scraping to improve data collection
    processes.

Only publish quantified efficiency improvements when the exact figure is
confirmed and approved for public use.

### Freelance Web Developer --- Self-Employed

-   Analyzed client requirements and translated them into website
    specifications.
-   Developed websites and web applications based on client needs.
-   Coordinated development tasks and monitored project progress.
-   Communicated with clients to align deliverables with requirements.

**Date discrepancy:** CV and LinkedIn show different start dates. Keep
the date configurable and ask the user to confirm before publishing.

### Earlier technical experience

Include relevant electrical and mechanical-electrical internship
experience only if the user confirms the exact company names, dates, and
descriptions to publish. Keep it concise.

## 12.3 Education and training

### Universitas Mulawarman

S1 Informatika, 2022--2026\
GPA: 3.66/4.00

Relevant areas:

-   Data Science.
-   Data Mining.
-   Database Systems.
-   Computer Networks.
-   Computer Security.
-   Cloud Services.

### SMK Negeri 1 Balikpapan

Industrial Automation Engineering, 2018--2022

Relevant foundation:

-   Electrical installation.
-   Industrial automation.
-   PLC fundamentals.
-   Electrical control panels.
-   Motor control.
-   Troubleshooting.

### Coding Camp powered by DBS Foundation

Machine Learning Specialist / Engineer Trainee\
February 2025 -- July 2025

-   SQL and data processing.
-   Data analysis and visualization.
-   Machine learning.
-   Computer vision.
-   Team-based capstone development.

## 12.4 Selected projects

### Smart Traffic Monitoring

Category: IoT / Edge AI / Computer Vision

A prototype for detecting, classifying, and counting vehicles using a
camera and lightweight object detection model.

Technical scope:

-   YOLOv7-tiny.
-   Car, motorcycle, bus, and truck classification.
-   Edge inference.
-   Vehicle tracking and counting.
-   Zone-based monitoring.
-   Aggregated count reporting.

Status: Ongoing prototype. Do not claim commercial deployment.

### Vehicle Credit Default Prediction

Category: Machine Learning / Academic Research

An academic project exploring vehicle loan default prediction.

Technical scope:

-   Python.
-   Pandas and Scikit-learn.
-   XGBoost.
-   Feature engineering.
-   Imbalanced classification.
-   Cost-sensitive threshold optimization.
-   SHAP interpretability.

Research title:

`Prediksi Risiko Kredit Macet Kendaraan Menggunakan XGBoost dengan Pembobotan Kelas, Optimasi Ambang Berbasis Biaya, dan SHAP.`

Do not claim XGBoost is the best-performing model unless the displayed
comparison supports that conclusion.

### Batik Zahro Website

Category: Web Development

Website: https://batikzahro.com

A website project for a local batik business focused on contemporary
Borneo batik and natural dyes.

Technical scope:

-   Next.js.
-   JavaScript.
-   PHP API integration.
-   MySQL.
-   Responsive web design.

Use real website screenshots only when they can be accessed and
verified.

### Fish Freshness Classification

Category: Machine Learning / Computer Vision

A six-person team capstone project developed during Coding Camp powered
by DBS Foundation.

An AI-based application concept for classifying fish freshness from
images.

Do not invent accuracy or production deployment claims.

### Employee Data Scraping and Dashboard

Category: Data Analytics / Automation

A practical data processing project involving:

-   Python web scraping.
-   Data cleaning and validation.
-   Microsoft Excel.
-   Power BI dashboards.

### Helmet Evidence System

Category: IoT / Edge AI

An experimental prototype exploring helmet and no-helmet detection, LED
indicators, and image evidence collection.

Status: Prototype.

## 12.5 Skills

Group skills by domain. Do not use arbitrary proficiency percentages.

**Data & Analytics:** Python, SQL, Microsoft Excel, Power BI, data
cleaning, data processing, data visualization, web scraping.

**Machine Learning & AI:** Machine learning, deep learning, computer
vision, YOLO, Scikit-learn, XGBoost, SHAP.

**Software Development:** Next.js, React, JavaScript, PHP, MySQL,
Supabase, Git, GitHub.

**IoT & Technical Systems:** IoT prototyping, Edge AI, embedded systems,
ESP32, sensor integration, electrical fundamentals, PLC fundamentals.

Only display skills that the user is comfortable discussing in an
interview.

## 12.6 Certifications

Potential entries from the supplied CV and profile:

-   HCIA-Security V4.0 Course.
-   HCIA-Datacom V1.0 Course.
-   Dicoding Machine Learning certificates.
-   Relevant data processing and analytics training.
-   Instalatir Pemanfaatan Tegangan Rendah --- ESDM.

Verify certificate names and links before publishing.

------------------------------------------------------------------------

# 13. Website Structure for the Portfolio

Recommended sitemap:

``` text
/
  Home
  About
  Experience
  Projects
  Skills
  Education
  Contact

/projects/[slug]
  Project case study
```

Recommended homepage sections:

1.  Navigation.
2.  Hero and professional positioning.
3.  Short introduction.
4.  Selected projects.
5.  Professional experience.
6.  Skills grouped by domain.
7.  Education and certifications.
8.  Contact.
9.  Footer.

The homepage should prioritize clarity and selected evidence. Do not
force every CV detail into the first screen.

Each project detail page should explain:

-   Context and problem.
-   Project objective.
-   Role and contribution.
-   Approach and implementation.
-   Tools and technologies.
-   Results or current status.
-   Screenshots or diagrams, when genuine assets exist.
-   Links to a live demo or repository, only when available.

------------------------------------------------------------------------

# 14. Functional Requirements

Every visible interactive element must work.

Examples:

-   Navigation links must reach the correct section or page.
-   Mobile menu must open, close, and support keyboard interaction.
-   Language switch must change all relevant content, not only
    navigation labels.
-   Project links must lead to valid case study pages.
-   CV download must point to a real file.
-   Email link must open an email client.
-   LinkedIn link must open the correct profile.
-   Contact forms must have a real delivery mechanism or must not be
    presented as functional forms.
-   Buttons must provide visible interaction feedback.

Do not use `href="#"` as a substitute for an unfinished link.

------------------------------------------------------------------------

# 15. Testing and Acceptance Checklist

The website is ready for handover only when the applicable checks below
are completed.

## Functionality

-   [ ] All required routes load.
-   [ ] Navigation works.
-   [ ] Mobile menu works.
-   [ ] Language switching works.
-   [ ] Project detail links work.
-   [ ] External links are correct.
-   [ ] Download links point to real files.
-   [ ] No dead buttons or fake forms.

## Design

-   [ ] Design is consistent with the approved direction.
-   [ ] Layout works on mobile, tablet, and desktop.
-   [ ] No unintended horizontal overflow.
-   [ ] Typography is readable.
-   [ ] Images are correctly sized.
-   [ ] Hover and focus states are visible.
-   [ ] Reduced-motion preference is respected.

## Engineering

-   [ ] No avoidable TypeScript errors.
-   [ ] Lint checks pass.
-   [ ] Production build passes.
-   [ ] No broken imports.
-   [ ] No unnecessary dependencies.
-   [ ] No secrets committed.
-   [ ] Error and not-found states are handled where needed.

## SEO and accessibility

-   [ ] Page title and description are configured.
-   [ ] Canonical URL is correct.
-   [ ] Open Graph metadata is configured.
-   [ ] Sitemap and robots rules are appropriate.
-   [ ] Semantic HTML is used.
-   [ ] Images have appropriate alt text.
-   [ ] Keyboard navigation works.
-   [ ] Focus states are visible.
-   [ ] Contrast is sufficient.

## Deployment

-   [ ] Repository is connected to Vercel.
-   [ ] Preview deployment has been tested.
-   [ ] Production domain is configured.
-   [ ] DNS values were taken from the current Vercel dashboard.
-   [ ] HTTPS works.
-   [ ] Production site has been tested.

------------------------------------------------------------------------

# 16. AI Agent Behavior Rules

These rules apply throughout the task.

1.  **Do the work, not just describe it.** When you have repository
    access, implement the requested changes.
2.  **Inspect before editing.** Never assume the project is empty or
    that existing files can be discarded.
3.  **Think before adding dependencies.** Prefer built-in capabilities
    when sufficient.
4.  **Keep scope controlled.** Do not add features that do not support
    the project objective.
5.  **Protect factual accuracy.** Never invent personal or business
    information.
6.  **Preserve existing working behavior.** Avoid unrelated refactoring.
7.  **Make assumptions visible.** Record important assumptions and
    unresolved decisions.
8.  **Test your implementation.** Do not report tests as passed unless
    they were run.
9.  **Do not hide errors.** Explain anything that remains unresolved.
10. **Deliver a usable result.** Include setup and deployment
    instructions.

If the task is large, divide it into logical implementation stages, but
continue through the stages rather than stopping after the plan.

------------------------------------------------------------------------

# 17. Final Response Format

When implementation is complete, report using this structure:

## Completed

-   List the pages, components, and features implemented.

## Technical Summary

-   Framework and key dependencies.
-   Important architectural decisions.
-   Relevant files changed.

## Verification

-   Commands actually executed.
-   Build, lint, and type-check results.
-   Responsive and interaction checks performed.

## Deployment

-   Steps remaining to deploy.
-   Domain or environment configuration required.

## Outstanding Items

-   Missing images, documents, dates, credentials, or user decisions.
-   Known limitations or failed checks.

Be precise. Do not say "fully production-ready" if important checks have
not been completed.

------------------------------------------------------------------------

# 18. Official Technical References

Use current official documentation when implementation details depend on
framework or hosting behavior:

-   Next.js App Router: https://nextjs.org/docs/app
-   Next.js installation:
    https://nextjs.org/docs/app/getting-started/installation
-   Next.js project structure:
    https://nextjs.org/docs/app/getting-started
-   Next.js deployment: https://nextjs.org/docs/app/guides/deploying
-   Vercel documentation: https://vercel.com/docs
-   Vercel Next.js deployment: https://vercel.com/docs/frameworks/nextjs

Documentation and platform limits can change. Verify current
instructions at implementation time.

------------------------------------------------------------------------

**End of document.**

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
