# Vista Garden

Vista Garden's bilingual residential website and interactive masterplan.

## Current experience

- Vista Garden landing page using the original day/night masterplan artwork.
- Interactive masterplan at `/en/masterplan` and `/ar/masterplan`.
- Building selection, home selection, floor-plan previews and original selector map/list interactions.
- Bilingual English and Arabic website shell.
- Property discovery platform adapted from [New-Real-Estate](https://github.com/Eslamraafat1/New-Real-Estate): listings, development pages, favorites, comparison, saved searches, contact forms and admin UI.
- Typed API layer with demo and remote-backend modes.

## Run locally

Requirements: Node.js 20.9+.

```bash
npm ci
npm run dev
```

The original selector assets are synchronized from the Vista Garden WIP source automatically before development and production builds. To refresh them manually:

```bash
npm run sync:selector
```

Production build:

```bash
npm run build
npm start
```

## Configuration

See `.env.example`. Set `NEXT_PUBLIC_SITE_URL` to the final public domain. The API layer supports `DATA_SOURCE=remote`, `BACKEND_API_URL`, `BACKEND_API_KEY`, and `INQUIRY_WEBHOOK_URL` for a real backend.

## Data and production readiness

The interactive selector contains the original Vista Garden masterplan geometry and floor-plan assets. The imported property-platform catalog is still illustrative sample data. Do not publish sample prices, availability, addresses, agent identities, or development facts as real Vista Garden information. Replace them with approved project data before enabling sales use. Form submissions are simulated unless a real backend or webhook is configured. Authentication and admin authorization also require production integration.

No accurate 3D apartment model was found in the available Vista Garden selector assets. Accurate 3D apartment walkthroughs require approved architectural model files (for example GLB/GLTF, FBX, or equivalent) and camera/material specifications.

## Upstream attribution

The property-platform architecture and UI are adapted from [Eslamraafat1/New-Real-Estate](https://github.com/Eslamraafat1/New-Real-Estate). Its MIT license and original copyright notice are retained in `LICENSE`.
