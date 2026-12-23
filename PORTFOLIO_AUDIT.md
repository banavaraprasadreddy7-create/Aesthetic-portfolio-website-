# Portfolio audit

## Findings and changes

| Finding | Implemented change |
| --- | --- |
| The homepage used a template title, generic motion, dense glass panels and overlapping decorative canvases. | Rebuilt the portfolio around an original obsidian and purple palette, a VPR monogram, a responsive engineering hero and restrained section motion. Removed the inactive workbench, video, template assets and unused UI dependencies. |
| Résumé and portfolio content did not support the employers, performance claims and skill percentages shown. | Removed those claims and kept the résumé-backed education and student identity. Skills use Learning and Practiced. The public résumé copy keeps the verified education, skills, languages and email while omitting private biographical details. |
| The linked cane repository returned HTTP 404 and its measured outcomes could not be verified. | Featured StudentPG, TransformAI and this portfolio with source links, actual application screenshots, technology lists, documented status and case studies. Retained the projects API and aligned its catalogue with the website. |
| Contact could report success after delivery failed, used two delivery paths and exposed a message log through one endpoint. | Consolidated the API, added validation, a honeypot and per-instance rate limits, kept SMTP TLS verification enabled and required an SMTP acceptance before returning success. |
| Navigation, metadata and accessibility needed a consistent baseline. | Added keyboard-friendly mobile navigation, scroll tracking, focus states, semantic landmarks, accessible form feedback, reduced motion, canonical and social metadata, a sitemap, robots and a custom favicon. |

Project sources are the [portfolio repository](https://github.com/banavaraprasadreddy7-create/Aesthetic-portfolio-website-), [StudentPG documentation](https://github.com/banavaraprasadreddy7-create/pg-booking/blob/main/README.md) and [TransformAI source](https://github.com/banavaraprasadreddy7-create/transformAI). The Pinterest pin could not be opened. The orbit follows the written formation specification.

## Cinematic implementation

| Approximate playback time | On screen |
| --- | --- |
| 0–4 s | Four uploaded images fade in sequentially on the faces of the extruded VARA letters as the camera crosses their surfaces. |
| 4–12 s | The camera pulls back to all four image-textured letters. VARA reaches its final framing at eight seconds and holds for four. |
| 12–17.7 s | Blue lightning and particles transition into the supplied lightning clip. |
| 17.3–19.5 s | Ten separate metallic rings enter from staggered positions and depths, then settle at 36° intervals. |
| 19.7–23.3 s | The beveled metallic name BANA VARA / PRASAD REDDY forms and holds for three seconds. The rings continue orbiting and rotating on their own axes. |
| 23.3–25.2 s | The formation expands and the camera passes through the portal. The homepage mounts with the full name and professional identity. |

The scene loads in its own JavaScript chunks and uses bloom, depth of field and tone mapping. Compact devices use fewer particles and lower resolutions, and sustained slow frames lower the device pixel ratio. The four WebP textures retain the upload order with the repeated image counted once. The intro starts muted. The original Web Audio score uses the same onset times as the scene, including the lightning clip, ten ring arrivals, name reveal and portal fade.

## Main files

| Area | Files |
| --- | --- |
| Entrance | `src/components/Entrance/`, `public/legacy/`, `public/intro/` |
| Site | `src/App.tsx`, `src/index.css`, `src/data/portfolio.ts`, `public/work/`, `public/resume.pdf` |
| Contact | `src/components/Contact/ContactForm.tsx`, `api/contact.ts`, `server/routes/contact.ts`, `server/index.ts`, `vite.config.ts` |
| Metadata and deployment | `index.html`, `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`, `.env.example`, `README.md` |

Deployment and the asset provenance are documented in the [website README](portfolio-website/README.md).

## Verification

- ESLint, TypeScript and the Vite production build passed for the redesign baseline.
- Chromium browser checks passed at 320, 390, 768, 1024, 1440 and 1920 px. They covered horizontal overflow, navigation, case-study disclosures, images and the résumé download. Axe found zero WCAG A/AA violations in the desktop and mobile checks.
- WebGL inspection verified the four uploaded textures on separate VARA letter faces, ten visible ring groups with hollow centers and exact 36° spacing, and two lines of extruded name geometry. The full name appears in the ring sequence and on the homepage. The professional role remains on the homepage.
- The four optimized public WebP copies total 242,572 bytes and contain no EXIF, IPTC or XMP metadata. The file order is controlled by the media manifest.
- Audio probes verified all ten individual ring-arrival cues, audible score sections and the portal fade. Gesture-activated audio started within 9 ms of the visual timeline offset in the measured runs. Mute, mid-scene re-enable, Skip cleanup and denied audio permission were exercised.
- Automatic handoff, once-per-session behavior, Replay, Skip, Escape, reduced motion, disabled WebGL and WebGL context loss passed. Edge also verified direct section links and keyboard menu dismissal.
- The contact flow returned success against a loopback SMTP sink and showed an error with the submitted text preserved when the SMTP port was unavailable. Field validation, the honeypot and the POST-only endpoint were exercised. Delivery to the production inbox remains unverified.

### Lighthouse baseline from the previous entrance

| Scenario | Performance | Accessibility | Best practices | SEO | LCP |
| --- | ---: | ---: | ---: | ---: | ---: |
| Desktop, fresh visit with WebGL | 63 | 100 | 100 | 100 | 0.6 s |
| Emulated mobile, fresh visit with WebGL | 33 | 100 | 100 | 100 | 5.9 s |
| Emulated mobile, direct homepage link | 93 | 100 | 100 | 100 | 3.1 s |

The historical baseline predates the clip. Shader setup accounted for a substantial share of main-thread time. Mobile figures use browser emulation. Live deployment and real-device mobile performance were outside these checks. The original résumé remains in Git history.
