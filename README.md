# sample-ai-crawl
Practice AI coding assistance development using copilot and preparing one static web app using spec driven development

# Anrics AI — Marketing & Landing Page

A single-file, zero-dependency static landing page for **Anrics AI Technologies Private Limited** ("Modernize. Operate. Evolve."), presenting its spec-driven AI software modernization, managed cloud operations, and Change-as-a-Service positioning.

## Overview

`anrics-ai-website.html` is a self-contained HTML5 document with embedded CSS3 and vanilla JavaScript. It requires no build step, package manager, or external framework dependencies to view or deploy.

### Page Sections

* **Header & Navigation:** Sticky top bar with brand mark, anchor links (`#about`, `#services`, `#solutions`, `#industries`, `#insights`, `#contact`), CTA button, and responsive mobile drawer toggle.
* **Hero (`#home`):** Value proposition, primary and secondary CTAs, key proof points, and a decorative orbital graphic with floating callout badges (`SPEC.md`, `AI + Engineering`, `AWS / Azure`).
* **About (`#about`):** Company background, mission, and a promise panel highlighting business logic preservation, traceability, client ownership, and continuous post-launch change.
* **How It Works (`#how`):** Four-stage modernization pipeline (*Reverse-engineer & specify*, *Generate & verify*, *Deploy to your cloud*, *Continuously evolve*)[cite: 1].
* **Services (`#services`):** Six-card grid covering Legacy Application Discovery, Spec-Driven Modernization, AI App & Test Engineering, Cloud Migration & Deployment, Managed Cloud Operations, and Change-as-a-Service[cite: 1].
* **Solutions (`#solutions`):** The Alchemy by Anrics AI solution family: Alchemy Legacy Modernization, Alchemy Workflow Renewal, Alchemy Digital Portals, and Alchemy Managed Evolution. These offerings describe the company's documented specification-led modernization, portal/workflow renewal, and managed evolution capabilities; no proprietary platform or unverified IP is claimed.
* **Why Anrics AI (`#advantage`):** Comparison table contrasting traditional IT agencies, raw AI coding tools, and the Anrics AI specification-led approach[cite: 1].
* **Industries (`#industries`):** Target verticals including Manufacturing, Logistics, Healthcare, Financial services, Retail, B2B services, Global Capability Centres, and Enterprise operations[cite: 1].
* **Engagement Model (`#engagement`):** Two-phase land-and-expand structure comparing a one-time modernization sprint with a recurring managed cloud and change subscription[cite: 1].
* **Insights (`#insights`):** Ten proposed editorial topic cards—two each for BFSI, government, manufacturing, logistics, and healthcare. Each focuses on one operational pain and describes qualitative benefits from specification-led modernization or managed evolution; no numerical ROI is promised.
* **CTA Band & Contact (`#contact`):** Callout banner, Hyderabad / Bengaluru engagement summary, and a direct email link to `anricsinc@gmail.com`. The static site does not submit contact forms or send email through a backend.
* **Footer:** Brand mark, dynamically updated copyright year, and quick navigation links[cite: 1].

## Deploy on Render

This site is served directly from the repository root; it has no build step or `build/` output directory. The Render Blueprint in `render.yaml` leaves the build command empty and publishes `.` (the directory containing `index.html`, `styles.css`, and `script.js`).

For an existing Render service that is not managed by a Blueprint, update **Settings > Build & Deploy** to use a blank build command and `.` as the publish directory. A `render.yaml` file does not automatically replace settings on a dashboard-managed service.

## Project Structure

```text
.
└── anrics-ai-website.html    # Complete markup, styles, and inline scripts
