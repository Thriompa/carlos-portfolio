# Carlos Mansour — Portfolio

A responsive portfolio for Carlos Mansour, a Dubai-based software developer and AI expert. The implementation preserves the supplied template&apos;s visual language while moving it to a maintainable Next.js, TypeScript, Tailwind CSS, and shadcn/ui codebase.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact email delivery

The template-style contact form posts to the private `/api/contact` backend. Gmail sends Carlos the complete enquiry and sends the visitor an automatic confirmation without leaving or redirecting away from the portfolio.

The deployed project requires these server-only environment variables:

- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`

## Live website likes

The footer like control persists its count in Upstash Redis. A long-lived,
HTTP-only device cookie allows one like per browser profile while keeping the
device identifier inaccessible to page scripts.

## Quality checks

```bash
npm run lint
npm run build
```

## Project structure

- `src/app` — page, metadata, global styles, and favicon
- `src/components` — portfolio sections, navigation, and animations
- `src/components/ui` — shadcn-compatible UI primitives and visual components
- `public` — supplied brand assets, project visuals, technology marks, and local font

The shadcn configuration includes the React Bits, KokonutUI, and MagicUI registries. The interface uses a single dark visual theme.
