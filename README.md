# Jayashri J — Portfolio

A responsive React portfolio built with Vite, modern CSS, and Lucide icons.

## Run locally

Install Node.js 22.13 or newer, then run:

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite. To create a production build, run `pnpm build`.

## Personalize

- Replace the `contactEmail` value in `src/main.jsx` with Jayashri’s real email address. The contact form then opens a prefilled email in the visitor’s mail app; it does not send mail from a server.
- Replace the portrait placeholder in the hero with a real photo when one is available.
- Add an original certificate image in place of each designed preview as images become available.
- Fill in the confirmed course or degree in the education card.
- Add project cards when titles, descriptions, technologies, and links are ready. No projects or personal details have been made up.

The contact links, certificate detail popups, mobile navigation, section links, and form fields are implemented in the app.

## Original certificates

The Certifications section serves the five uploaded, unmodified PDFs from `public/certificates/`. Vite copies these assets to `dist/certificates/` for deployment. Each certificate card opens an in-page PDF preview and links to the original PDF.

## Deploy to Vercel

Import this GitHub repository into Vercel and use the Vite defaults: build command `pnpm build`, output directory `dist`, and install command `pnpm install`. No server-side functions are required for the certificate files.
