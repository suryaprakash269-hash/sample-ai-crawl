# Phase 1 Plan: Establish the Standalone Document

## 1. Reconcile Source Requirements

- Compare `README.md` section requirements with `anrics-ai-website-prototype.html`.
- Record the prototype sections that can be retained as-is.
- Identify missing, renamed, or structurally incomplete sections.
- Confirm that `anrics-ai-website.html` is the only implementation target for this phase.

## 2. Establish the HTML Shell

- Create or restore `anrics-ai-website.html`.
- Add the HTML5 doctype and language declaration.
- Add UTF-8 and responsive viewport metadata.
- Add a product-specific title and concise meta description.
- Add embedded style and script containers without introducing dependencies.

## 3. Add Semantic Page Landmarks

- Add a top-level header containing the brand and navigation shell.
- Add `main` with section elements for every README-listed area.
- Add stable IDs for navigation and future call-to-action targets.
- Add a footer landmark.

## 4. Define a Consistent Heading Hierarchy

- Use one page-level `h1` in the hero.
- Give each major section a semantic `h2`.
- Use `h3` for cards, stages, industries, or supporting subsections.
- Avoid heading levels that skip or repeat unnecessarily.

## 5. Preserve Prototype Content Where Appropriate

- Port accurate stakeholder content from the prototype.
- Preserve existing navigation and brand treatment where it is consistent with the README.
- Mark incomplete or unclear content clearly for later content audit work.
- Do not add external assets or framework dependencies.

## 6. Confirm Standalone Delivery

- Inspect the final file for external runtime and stylesheet dependencies.
- Verify that it can open directly in a browser.
- Verify that all section anchors resolve to existing elements.
- Complete the merge checks in `validation.md`.
