# Portfolio verification

## Build and public content

The optimized Next.js build and TypeScript checks passed. The sitemap lists 20 public routes, including all 13 case studies. The integration suite fetched every route, verified page headings and checked the missing-project 404, robots.txt and PDF download.

The four-page combined CV was rendered for a visual check and checked with a text extractor. All 13 project titles, three roles and their dates, seven skill groups and the certification appear in the PDF. All 13 production case-study pages were also checked for their implementation descriptions. It contains Kannur University, the corrected Odox and Data Analyst dates, the professional email and LinkedIn URL. The original CVs, phone number, date of birth and personal details are outside the public directory. The portfolio design reference and certificate scan were unavailable. Project diagrams are illustrations of the workflows.

## Backend

Seven integration tests passed against a production server.

| Area | Verification |
| --- | --- |
| Public routes | Twenty distinct sitemap URLs returned HTTP 200. An unknown project returned 404. |
| Approved answers | All eight suggested questions, the university and a named project returned matching public information. |
| Optional AI integration | A local provider fixture selected a permitted answer. Arbitrary provider text was discarded. |
| Scope and privacy | Unrelated questions, instruction overrides, confidential information requests and unpublished facts received the appropriate fixed response. |
| Request boundaries | Invalid payloads, empty and oversized questions, unknown fields, wrong HTTP methods, foreign origins and unsupported content types were rejected. |
| Mail delivery | A local SMTP receiver accepted a submitted message. The test verified the body and Reply-To, rejected invalid addresses and the honeypot, then stopped the receiver and verified the failure response. |
| Rate limiting | Repeated chat requests reached HTTP 429, including requests with changing untrusted proxy headers. |

## Release configuration

The deployment needs its public origin, SMTP relay and receiving mailbox. Actual inbox delivery, sending-domain authentication and deliverability require those credentials. The optional live AI provider also needs a server-side key. The local portfolio assistant works independently.

The email and LinkedIn anchors were compared with the public contact data taken from the CV. An automated external request could not access LinkedIn’s profile page. GitHub, project repositories, live demos and certificate previews have no supplied public targets.

## Browser verification

The final Playwright run passed 13 checks across Chromium, Firefox and WebKit. Two duplicate screenshot captures were skipped by design. All functional tests ran in all three engines.

Every public page was requested at 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels. All 420 page-and-width combinations loaded, displayed a heading and fit horizontally. No browser exceptions or console errors were recorded in those route sweeps. These checks used desktop browser engines with resized viewports. Physical iPhone and Android hardware were outside this test environment.

The interactive checks covered mobile navigation, all project filters, case-study navigation, CV download, the email and LinkedIn destinations, loading the portrait, the assistant’s opening, sending, clearing and Escape focus return, unrelated-question rejection, contact delivery error feedback, project-card hover and reduced motion.

The first interaction run identified a moving chatbot click target. Moving the animation onto the robot illustration kept its button stationary. The final suite passed with that change. [Desktop capture](docs/verification/desktop.webp) · [Mobile capture](docs/verification/mobile.webp)

## Lighthouse

Lighthouse 12.8.2 audited the production homepage three times using its default simulated mobile throttling on localhost.

| Category | Median score | Observed range |
| --- | ---: | ---: |
| Performance | 74 | 50–78 |
| Accessibility | 100 | 100–100 |
| Best practices | 100 | 100–100 |
| SEO | 100 | 100–100 |

Mobile performance fell below the requested 90 target in these runs. The largest content element was the responsive portrait. Main-thread blocking during initial document rendering and JavaScript startup remains the principal performance gap. The accessibility, best-practices and SEO checks each scored 100. All three runs measured zero cumulative layout shift. Scores apply to this local build and test host.

## The Developer’s Sketchbook

The production homepage was checked at desktop, phone and tablet viewport sizes. A 768 × 1024 Chromium capture measured 7.63 seconds from the opening dialog to dismissal. The complete signature fit within its SVG bounds, and the responsive hero image had loaded before the transition. With JavaScript disabled, the homepage remained visible.

The opening checks exercise progressive SVG drawing, Python text entry, gear motion, interactive illustration groups, touch activation, both entry controls, the timed transition, reload and back navigation, reduced motion and failed artwork requests. Timing was measured on the local test host.
