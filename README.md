# Shidin Shyju’s engineering notebook

A responsive Next.js portfolio built with React, TypeScript, Tailwind CSS utilities, custom CSS, Motion, local fonts, SVG illustrations and server-side API routes. The site includes seven portfolio sections, thirteen project case studies, a public CV, a portfolio assistant and an SMTP contact form.

## Run locally

Use Node.js 22 LTS and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open [the local portfolio](http://localhost:3000). Basic browsing, downloads and local assistant answers work immediately. The contact page includes the approved professional email and LinkedIn profile.

## Production deployment

Deploy as a **Node.js service**. API routes require a running server. On a managed Next.js host, import this project, select Node 22, install with `npm ci`, and use `npm run build`. On a single-instance Node host behind an HTTPS reverse proxy, run the following commands with the deployment environment set.

```sh
npm ci
npm run build
npm run start -- -H 127.0.0.1 -p 3000
```

Have the service manager restart the Node process on failure. Route the public HTTPS origin to that port. Set `NEXT_PUBLIC_SITE_URL` to the canonical origin **before building**, so page metadata, sitemap and robots.txt use the public URL. For a container, bind to its internal interface and use the platform’s assigned port. Public environment values are embedded at build time. Rebuild after changing them.

### Contact delivery

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `CONTACT_FROM` and `CONTACT_TO` in the host’s secret settings. Use a verified sender for `CONTACT_FROM` and your receiving mailbox for `CONTACT_TO`. The public contact email and the delivery mailbox can differ. The SMTP transport supports implicit TLS on port 465 and requires STARTTLS for other remote SMTP connections. A loopback mail sink can run without TLS for testing.

A successful form submission requires acceptance by the configured SMTP relay. The visitor’s address goes into Reply-To. Honeypot, input length, field allowlist, origin and request frequency checks run server-side. Transport errors show a direct-email fallback. At deployment, check a message in the receiving inbox and verify its Reply-To address. [Nodemailer SMTP transport](https://nodemailer.com/smtp)

### Portfolio assistant

The assistant retrieves curated answers from `lib/assistant.ts` and structured public records in `lib/portfolio.ts`. Its local mode works without credentials. Optional AI-assisted intent selection uses `OPENAI_API_KEY` and `OPENAI_MODEL` on the server. For ambiguous matches, the classifier receives a vocabulary-checked question and candidate intent IDs. The application accepts an ID only if it belongs to that candidate list. Response text and links always come from the public catalog. Provider failure falls back to local matching. [Chat Completions API reference](https://developers.openai.com/api/reference/resources/chat)

There are no model tools, browsing or file-retrieval functions. Raw CVs and contact submissions are outside the knowledge base. Chat messages stay in component memory. Closing the panel preserves the conversation until it is cleared or the page is reloaded.

Contact requests are limited to five per ten minutes per address. Chat requests are limited to thirty per minute. The bounded in-memory limiter targets a single Node process. For replicas or serverless deployments, use a shared limiter or enforce equivalent limits at the edge. Enable `TRUST_PROXY` only when the application is reachable exclusively through a proxy that overwrites X-Real-IP.

## Content and assets

| Item | Location |
| --- | --- |
| Approved profile, roles, skills, project records and contact links | `lib/portfolio.ts` |
| Curated answers and question matching | `lib/assistant.ts` |
| Header, navigation, cards, footer and metadata | `components/Notebook.tsx` |
| Original SVG project drawings and icons | `components/Ink.tsx` |
| Browser chat interface | `components/Chat.tsx` |
| Site pages and API handlers | `pages/` |
| Notebook styling and reduced-motion rules | `styles/globals.css` |
| Responsive portrait illustration | `public/art/shidin-workspace-*.webp` |
| Public, redacted CV | `public/shidin-shyju-cv.pdf` |

The ERP and AI CVs supplied the role and project details. Shidin confirmed Kannur University, March 2025–present for Odox Soft Hub, and June–December 2024 for Competitive Cracker. The downloadable CV contains those corrections. The four-page PDF includes all public projects. After editing the content, regenerate it with `python3 scripts/build-cv.py` using Node 22.6+ on PATH and Python with ReportLab installed. The generator checks each page for footer overflow. A public GitHub URL can be enabled through the environment example. Repository and demo links, project screenshots and certificate previews need corresponding approved assets before publication.

The workspace portrait uses the built-in ImageGen tool and the headshot embedded in the ERP CV. The original reference layout was unavailable. The final portrait direction was “Preserve the three-quarter desk composition, laptop, plant, books, coffee, database and gear annotations. Draw Shidin from the CV portrait in rich blue ballpoint cross-hatching on white paper, with rolled sleeves and no glasses.” Four WebP sizes provide responsive delivery. The source PDFs and extracted headshot are outside the website.

## Verification

```sh
npm run typecheck
npm run build
npm test
npx playwright install --with-deps chromium firefox webkit
npm run test:browser
```

The API suite starts a production server and local SMTP sink on ephemeral loopback ports. The browser suite starts its own production server on port 3417. To use an installed Chrome executable, set `CHROME_BIN`. See [the testing report](TESTING.md) for measured outcomes and deployment checks.
