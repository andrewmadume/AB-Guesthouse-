# AB Guesthouse

Luxury presentation website built with React, TypeScript, Vite and organised CSS. No booking database, reservation workflow or payment integration is included. All reservations belong to MfaroBooking.

## Develop

Use Node 22 or later. Run `npm ci`, `npm run dev`, `npm test`, then `npm run build`. Production output is `dist/`.

## Business configuration

Edit `src/config/site.ts`:

- Replace `YOUR_MFAROBOOKING_URL` with the official HTTPS booking URL. All booking links use the shared Booking component and open the external platform in a new tab. Until then, they lead to an informative local page with no reservation workflow.
- Fill telephone, international WhatsApp number, email, address, opening hours, social links and Google Maps embed URL. Empty entries stay unpublished; WhatsApp appears only with a valid international number.
- Populate rooms, facilities, experiences and authorised testimonials with verified information. Room detail routes are generated from room slugs. Do not infer offerings from the illustrative images.
- Replace the temporary Unsplash gallery with actual approved photographs. Stock photos are explicitly labelled in the UI. Source: https://unsplash.com/license. Remote photos are resized and compressed through the Unsplash image CDN.
- Set `siteUrl` to the final HTTPS origin and update SEO generation for any new room routes. `SITE_URL` can override the build-time origin. Indexing is disabled until an origin is provided. No fake analytics or Search Console identifiers are present.
- Configure `enquiryEndpoint` only after deploying a secure service with server-side validation, origin restrictions, rate limiting, spam filtering and mail credentials stored as server secrets. It must accept JSON (name, email, phone, subject, message, website) and return 2xx only after accepting the enquiry. Client validation, consent, a honeypot and a minimum completion time are present; these are not a substitute for backend protections. Delivery is explicitly unavailable until configured.
- Confirm the privacy controller/contact, retention period and final legal text before enabling enquiries.

## Hosting

Cloudflare Pages: connect this GitHub repository, main branch, build command `npm run build`, output `dist`, Node 22. Keep the default root base path. `_redirects` provides SPA fallback; `_headers` adds security headers. No secrets are needed for presentation pages.

GitHub Pages alternative: `.github/workflows/pages.yml` builds and deploys main automatically after Pages is configured with GitHub Actions as the source. The workflow sets `/AB-Guesthouse-/` as the Vite base. Known routes have individual index entrypoints and a custom 404. Set `siteUrl` to the deployed origin including the repository path for this host.

## Verification

`npm test` checks invalid booking URLs and WhatsApp formatting. `npm run build` includes strict TypeScript compilation and generates route entrypoints. Manual browser checks should cover every route, gallery filters, keyboard-accessible modal, Escape/previous/next controls, responsive menu, form validation, truthful unavailable states, and real external booking/contact links after configuration.

## Launch dependencies

The framework and content templates are ready, but real room data, actual property photographs, contact information, a verified booking URL and an email service are required for a complete commercial launch. LodgingBusiness structured data must use verified address and contact details; do not add invented local SEO claims or ratings.
