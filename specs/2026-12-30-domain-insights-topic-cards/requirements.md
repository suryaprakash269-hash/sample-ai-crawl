# Domain Insights Topic Cards Requirements

## Goal

Expand the website's Insights section to show at least ten domain-relevant article topics that connect real operational pains to Anrics AI's documented modernization and managed-application approach.

## Scope

- Add ten concise insight topic cards to `index.html`.
- Cover BFSI, government/public sector, manufacturing, logistics, and healthcare, with two topics per domain.
- Make each card focus on one distinct pain, such as unclear accountability, slow time to production, undocumented workflows, maintenance burden, or regression risk.
- Explain how specification-led discovery, human-reviewed requirements, traceability, automated tests, staged deployment, and/or managed evolution can address that particular pain.
- Relate the approach to qualitative business value such as clearer ownership, less avoidable rework, lower maintenance effort, better cost visibility, or a more repeatable path to production.
- Update the README section summary.

## Decisions

- Deliver topic cards with summaries, not full published articles.
- Use two topics each for BFSI, government/public sector, manufacturing, logistics, and healthcare.
- Keep each card to one principal pain and a targeted explanation; avoid combining unrelated problems in one card.
- Discuss ROI qualitatively only. Do not invent percentages, savings, timelines, case studies, or guaranteed outcomes.
- Present these as proposed editorial topics, not as published research or proof of results.
- Avoid unsupported claims about sector-specific regulations, customer deployments, or product capabilities.
- Retain the existing `#insights` section, card design, and contact CTA behavior.

## Context

The current website has three general insight cards. The user requested at least ten topics across several domains, especially BFSI and government, focused on challenges such as accountability, maintenance overhead, poor maintainability, and time to production. The user selected topic cards and qualitative ROI statements.

## Out of Scope

- Writing full article bodies or adding article pages.
- Adding statistics, ROI calculators, or customer case studies.
- Introducing external research claims, regulatory advice, or sector-specific product claims.
- Adding new frameworks, dependencies, or backend behavior.
