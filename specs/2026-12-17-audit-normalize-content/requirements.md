# Phase 2 Requirements: Audit and Normalize Stakeholder Content

## Feature Goal

Audit and normalize all stakeholder-facing copy for the Anrics AI marketing website, then produce the implementation-ready content in `index.html`.

The result must preserve the README's information architecture and reconcile it with the existing prototype, while replacing placeholder or inconsistent messaging with credible final copy.

## Scope

Create or update `index.html` so it includes normalized content for:

- Sticky header and navigation.
- Hero value proposition and calls to action.
- About and company promise.
- Four-stage modernization pipeline.
- Six service cards.
- Four solution cards.
- Traditional agency versus AI tool versus Anrics AI advantage comparison.
- Target industries.
- Land-and-expand engagement model.
- Three insight topics.
- CTA band and enquiry section.
- Hyderabad and Bengaluru presence.
- Footer and dynamic copyright behavior.

## Content Authority

Use the following priority:

1. `README.md` for stakeholder requirements and section structure.
2. `anrics-ai-website-prototype.html` for existing wording and visual intent.
3. `specs/mission.md` for positioning and brand principles.
4. `specs/tech-stack.md` for implementation constraints.

When sources conflict, reconcile inconsistencies toward the README and documented mission without silently inventing unsupported claims.

## Messaging Decisions

- Primary brand message: "Modernize. Operate. Evolve."
- Position Anrics AI as a specification-led engineering partner.
- Preserve the four-stage pipeline sequence exactly.
- Describe the six services and four solutions consistently across headings, summaries, and calls to action.
- Keep claims credible and avoid unsupported customer, certification, or outcome statistics.
- Use clear, concise language suitable for enterprise buyers.
- Preserve the prototype's visual tone unless it conflicts with the mission or source requirements.

## Section-by-Section Messaging Checklist

- Header: brand, principal navigation, and one clear contact CTA.
- Hero: problem, proposition, primary action, secondary action, and credible proof points.
- About: company context, mission, and client ownership promise.
- How It Works: reverse-engineer and specify, generate and verify, deploy to client cloud, and continuously evolve.
- Services: discovery, modernization, app and test engineering, migration and deployment, managed operations, and change-as-a-service.
- Solutions: legacy monolith, internal tools, portals, and managed application evolution.
- Advantage: comparison that is specific and avoids disparaging competitors.
- Industries: manufacturing, logistics, healthcare, financial services, retail, B2B services, GCCs, and enterprise operations.
- Engagement: one-time modernization sprint followed by a recurring managed cloud and change subscription.
- Insights: three proposed editorial topics that support the positioning.
- Contact: clear CTA, Hyderabad and Bengaluru engagement summary, and enquiry form.
- Footer: brand, navigation, and automatically updated copyright year.

## Out of Scope

- Framework migration or dependency installation.
- Responsive layout implementation beyond content containers already in scope.
- New backend or external form submission integration.
- Mobile navigation implementation.
- New analytics, tracking, or third-party integrations.
- New visual assets or brand redesign.

## Constraints

- Keep the implementation static and self-contained as HTML, embedded CSS, and vanilla JavaScript.
- Use `index.html` as the actual webpage deliverable.
- Do not introduce external frameworks or CDNs.
- Preserve semantic headings and section IDs.
- Do not present prototype placeholder text as final stakeholder-approved copy.
