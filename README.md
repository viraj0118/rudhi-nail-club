# Rudhi Nail Club website

A responsive static website for **Rudhi Nail Club**, Mulund West, Mumbai.

Live website: https://rudhinails.in/

## Hosting

This website is hosted for free with **GitHub Pages** using the custom domain `rudhinails.in`. It is not deployed with Netlify.

### How deployment works

1. The production website is served from the `main` branch, repository root (`/`).
2. Push or merge website changes into `main`.
3. GitHub Pages automatically builds and publishes the updated static files.
4. The repository's `CNAME` file points GitHub Pages to `rudhinails.in`.

GitHub Pages settings are available at:
https://github.com/viraj0118/rudhi-nail-club/settings/pages

Keep the custom domain and DNS records configured as they are unless a domain or hosting change is intentional. HTTPS should remain enabled in GitHub Pages.

## Project files

- `index.html` — page content, SEO metadata and salon structured data
- `styles.css` — responsive visual design
- `script.js` — mobile navigation and footer year
- `images/` — salon logo, nail-art and studio images
- `CNAME` — custom domain configuration for GitHub Pages

## Basic security and maintenance

This is a static website. It does not currently run a server, database, login system or custom booking form. Appointment enquiries are sent to WhatsApp.

- Keep GitHub account two-factor authentication (2FA) or a passkey enabled.
- Do not commit passwords, API keys, access tokens, private customer information or other secrets to this public repository.
- Give repository write access only to trusted collaborators; review access periodically.
- Keep HTTPS enabled and use the canonical `https://rudhinails.in/` address.
- Keep external links that open a new tab paired with `rel="noopener"`.
- Only add trusted third-party scripts, widgets or plugins. Review what data they collect before adding them.
- Keep local copies of the website files and images before major changes.
- Review GitHub security alerts if dependencies or workflows are added later.

Because GitHub Pages is static hosting, server-side protections such as login rate limiting, database access controls and server firewalls are not applicable to the current site. Do not add a form that collects personal data unless a trusted form provider and its privacy/security settings have been reviewed.

## Before making changes

Preview changes locally where possible, check the website on mobile and desktop, and verify that WhatsApp, Instagram, map, images and navigation links still work after deployment.
