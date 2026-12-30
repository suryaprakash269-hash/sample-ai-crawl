# Contact Email Link Validation

## Contact Behavior

- [ ] The contact section displays `anricsinc@gmail.com` as readable text.
- [ ] The address is linked with `mailto:anricsinc@gmail.com`.
- [ ] The contact section does not contain an enquiry form, submit button, or false submission-success notice.
- [ ] The surrounding contact information and navigation remain present.

## Static-Site Constraints

- [ ] No backend, email service, package, API key, or external dependency was added.
- [ ] The page does not claim that an email is sent by the website; the link starts a message in the visitor's configured email application.
- [ ] JavaScript has no references to removed form controls or submission notices.
- [ ] CSS rules used only by the removed form are removed without deleting shared styles still in use.

## Merge Readiness

- [ ] README contact behavior matches the implementation.
- [ ] `index.html` loads without a build step.
- [ ] The diff contains only contact behavior, directly related styling/script cleanup, README text, and this feature specification.
