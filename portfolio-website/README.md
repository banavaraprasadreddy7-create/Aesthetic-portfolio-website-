# Bana Vara Prasad Reddy · Engineering portfolio

A React, TypeScript and Vite portfolio for an Electronics and Communication Engineering student. The opening plays the VARA retro intro video before showing the homepage.

## Local development

Use Node.js 24 LTS.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm run preview
```

Open the Vite URL printed by the terminal. The first root visit in a tab session plays the intro and opens the homepage when the video ends. Use **Replay intro** in the footer to watch it again. **Skip intro** and Escape open the homepage immediately. Reduced-motion preferences, links to a section and video playback failures also open the homepage directly.

## Entrance clip

`public/intro/vara-retro-intro.mp4` is a web-optimized 1080p copy of the supplied `VARA-Portfolio-Retro-Selective-Edit.mp4`. It contains the full 33-second edit and its original soundtrack. The video fits the viewport on desktop and mobile and starts muted. Visitors can select **Enable sound** during playback or **Play intro** if their browser blocks autoplay.

## Certifications

Add verified credentials to `src/data/certifications.ts` and place the public preview and downloadable PDF in `public/certificates/`. Use a copy with any private details permanently redacted. Add the issuer’s verification URL when one is available.

## Deployment

For Vercel, set the project Root Directory to `portfolio-website` and select the Vite preset. Use `npm ci` to install, `npm run build` to build, and `dist` as the output directory. Select Node.js 24. Vercel serves the `api/contact.ts` function alongside the site. [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)

Set `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD` and `CONTACT_TO_EMAIL` as server-side variables. Port 465 uses implicit TLS. Port 587 requires STARTTLS. The form confirms success after the configured SMTP server accepts the message and uses the visitor’s email for replies. Rate limits and duplicate-submission tracking are scoped to each running server instance. Review `.env.example` for variable names.

For Gmail, set `EMAIL_PASSWORD` to an [App Password](https://support.google.com/accounts/answer/185833) for `EMAIL_USER`. A `535` SMTP error means Gmail rejected the credentials. Restart the local server after changing `.env`, or redeploy after changing the hosted environment variables.

For a Node host, build first and start `npm run server`. Express serves both `dist` and `/api/contact`. Use `PORT` if the host assigns a port. If the frontend and Express use different origins, set `VITE_CONTACT_API` before building and `CONTACT_ALLOWED_ORIGIN` in the Express environment. The standalone Vite preview serves the frontend only.

If the site is deployed to a different public domain, update the canonical and social URLs in `index.html` and the domain in `public/robots.txt` and `public/sitemap.xml`.

## Assets and attribution

- The metallic rings, VARA letter outlines, energy shaders and VPR mark were made for this project.
- Inter and Space Grotesk use their Fontsource distributions and their SIL Open Font Licenses. The full-name meshes use a subset of Three.js’s bundled Helvetiker Bold, with its license included alongside the subset. Brand icons come from Simple Icons and retain the respective owners’ trademarks. GSAP uses its [standard license](https://gsap.com/community/standard-license/).
- The StudentPG and TransformAI images are screenshots from the two public project repositories running locally. The portfolio card uses a frame captured from this site’s live WebGL scene.
- The processor illustration was generated with the built-in ImageGen tool. It is saved as `public/work/processor.webp` and `public/work/processor-mobile.webp`, and reused in `public/work/social.jpg`. The prompt was:

  > Use case: product-mockup. Asset: decorative engineering portfolio hero, square composition. Create a photorealistic macro product photograph of one unbranded black integrated-circuit chip mounted on a dark, intricate black printed circuit board, viewed from a three-quarter overhead angle, package rotated diagonally, chip centered slightly right in a black frame. Pin legs and thin routed PCB traces radiate outward in violet and subtle electric blue. The center chip surface is dark textured graphite with a very restrained simple etched angular circuit symbol, no letters. Precise brushed metal leadframe details, thin lavender rim lighting, a few blue capacitors, shallow depth of field that preserves chip and nearby traces. The edges and all four corners fall away into nearly pure #050507 black for seamless webpage blending. Premium scientific editorial photography, believable materials, refined rather than flashy. No people, brand names, words, watermarks, frames, or layout. This image is for the main webpage, separate from its live 3D entrance.

See the [portfolio audit](../PORTFOLIO_AUDIT.md) for the redesign findings and verification results.
