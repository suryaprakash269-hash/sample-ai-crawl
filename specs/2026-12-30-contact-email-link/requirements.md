# Contact Email Link Requirements

## Goal

Give website visitors a clear way to contact Anrics AI at `anricsinc@gmail.com` without adding a backend or presenting a non-functional enquiry form.

## Scope

- Replace the contact form in the active static page with a visible email address.
- Make the address a `mailto:` link so visitors can start a message in their configured email application.
- Keep the existing contact context, location information, and page navigation.
- Remove JavaScript that only supports the deleted form and update the README to describe the actual contact behavior.

## Decisions

- The site remains a static HTML/CSS/vanilla JavaScript website with no backend or external form/email service.
- A `mailto:` link is the selected contact method for now. It invokes the visitor's configured email application; it does not send an email directly from the website or guarantee delivery.
- Do not collect contact details in browser fields or display a success state for an email that the site cannot send.
- Backend form submission can be considered later if a backend and email service are selected.

## Context

The existing contact form is a front-end demo: its JavaScript only displays a notice and does not deliver submissions. Project guidance favors a dependency-free static implementation, and no backend/email provider is configured.

## Out of Scope

- Backend endpoints, SMTP configuration, API keys, or email-provider integration.
- CRM, analytics, spam protection, or form submission.
- Changes to other sections of the website.
