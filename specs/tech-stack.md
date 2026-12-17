# Anrics AI Website Tech Stack

## Approved Stack

Use the existing single-file static architecture:

- HTML5 for semantic document structure.
- Embedded CSS3 for all layout and visual styling.
- Embedded vanilla JavaScript for interactions and client-side behavior.
- No external framework or runtime dependency.
- No build step for normal preview or deployment.

The primary implementation target is a standalone `anrics-ai-website.html` file containing all markup, styles, and scripts.

## Constraints

- Do not introduce React, Vue, Angular, TypeScript, Tailwind, bundlers, package managers, or server-rendering frameworks unless the project scope is formally changed.
- Do not depend on external CDNs, fonts, icons, or image services for core rendering.
- Prefer embedded SVG, CSS shapes, or local assets for visual elements.
- Keep the document self-contained when a standalone artifact is required.
- Preserve the existing prototype's visual tone unless stakeholder feedback requests a material change.

## Interaction Targets

- Sticky header behavior.
- Mobile navigation drawer and menu state.
- Smooth section navigation.
- Interactive enquiry form.
- Client-side required-field, email, and status validation.
- Dynamic copyright year.
- Appropriate form and navigation feedback for keyboard and assistive technology users.

## Accessibility Baseline

- Use semantic landmarks and heading hierarchy.
- Add descriptive labels to interactive controls.
- Provide visible focus indicators.
- Maintain readable text contrast and touch target sizes.
- Respect `prefers-reduced-motion`.
- Do not use color alone to communicate state.
- Verify navigation and form behavior with keyboard-only input.

## Responsive Baseline

Support:

- Mobile portrait and landscape layouts.
- Tablet layouts.
- Standard desktop layouts.
- Narrow navigation and long content states.
- No horizontal page overflow.

## Asset Guidelines

- Use optimized, locally available assets.
- Use vector formats for brand marks and interface graphics where possible.
- Add meaningful alternative text for informative images.
- Mark decorative images and graphics as decorative.

## Performance Guidelines

- Avoid blocking third-party scripts.
- Keep the page reasonably lightweight.
- Avoid layout shifts from interactive navigation or content expansion.
- Lazy-load optional media only when implementing media introduces a clear benefit.
- Minimize unused CSS and JavaScript.

## Verification

Before completion, verify:

- Valid or semantically clean HTML.
- Embedded CSS and JavaScript syntax.
- Anchor and call-to-action destinations.
- Form validation and success/error states.
- Mobile and desktop rendering.
- Keyboard navigation.
- No console errors.
