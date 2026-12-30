# Hamza Uzzaman — ML Engineer Portfolio

A responsive React + TypeScript portfolio with a restrained matte-black, white and graphite visual system. The home hero pairs a concise introduction with the supplied high-contrast manga profile artwork, cropped into a circle. Project pages, GitHub activity, contact links and a local portfolio assistant share the same design language.

## Stack
- React + TypeScript + Vite
- React Router
- Framer Motion
- Lucide React
- Custom responsive CSS

## Run
```bash
npm install
npm run dev
```

Build and preview:
```bash
npm run build
npm run preview
```

## Pages
- **Home:** introduction, circular profile artwork, skills and selected projects.
- **Projects:** project catalogue with individual case-study pages.
- **Activity:** recent public GitHub events, repositories and curated technical reading.
- **Contact:** direct contact links and a mailto-based message form.

Project content is maintained in `src/projects.ts`; profile details and the local assistant's knowledge are in `src/content.ts`.

## Ask About Me
The floating assistant is a client-side portfolio knowledge assistant. It uses keyword matching against `assistantFacts` in `src/content.ts`; it is not a generative LLM and requires no API key.

## Contact messages
The contact form opens a prefilled `mailto:` draft addressed to `zaman.yushey@gmail.com`. It does not persist submissions.

## GitHub activity
The Activity page fetches public events and recent repositories from GitHub's public API at runtime. Anonymous requests may be rate-limited.

## Resume
The Download Resume links point to `/resume.pdf`. Add your own PDF at `public/resume.pdf` when ready; the buttons are already wired to that path.

## Image assets
- `public/images/profile-art-upscaled.webp` — optimized enhanced monochrome profile artwork used in the circular home-hero frame. The high-resolution PNG source is retained alongside it.
- `public/images/layout-reference.webp` and `type-reference.webp` — retained visual references.
