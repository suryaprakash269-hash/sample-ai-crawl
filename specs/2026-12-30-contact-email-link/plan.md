# Contact Email Link Plan

## 1. Confirm the Static-Site Constraint

- Keep the implementation within the existing static website.
- Do not add a backend, email provider, runtime dependency, or secret configuration.

## 2. Replace the Demo Form

- Remove the non-submitting form from the contact section.
- Display `anricsinc@gmail.com` as readable contact information and a `mailto:` link.
- Preserve existing contact context and responsive layout.

## 3. Remove Form-Only Behavior

- Remove the JavaScript submit handler that only displayed a misleading delivery notice.
- Remove form-only CSS that is no longer used by the active page.
- Retain styles used elsewhere, including the shared form-note style.

## 4. Align Project Documentation

- Update the README contact-section description to state that visitors contact the team by email.
- Record the scope, `mailto:` decision, and delivery limitations in this feature specification.

## 5. Validate the Change

- Check the contact section for the visible recipient and correct `mailto:` target.
- Confirm the form and its submit/status behavior are absent.
- Check that page scripts no longer reference removed form elements.
- Review the diff for unrelated changes.
