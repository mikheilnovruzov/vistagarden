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

## Upstream attribution

The property-platform architecture and UI are adapted from [Eslamraafat1/New-Real-Estate](https://github.com/Eslamraafat1/New-Real-Estate). Its MIT license and original copyright notice are retained in `LICENSE`.

## Uploading 2D / 3D apartment architecture

Open /en/admin (or /ar/admin) and select the Architecture files tab. Sign in with the VISTA_ADMIN_PASSWORD environment variable, choose the building and apartment, choose 2D floor plan or 3D model, then upload. Files are stored in the project's Vercel Blob store and associated with the selector's building/unit IDs. Uploaded links appear in that apartment's selector detail panel.

- 2D: PDF, PNG, JPG, WEBP; DWG and DXF can be attached as source files. Maximum 250 MB.
- 3D: GLB is the recommended packaged format, with model and materials/textures together. Maximum 1 GB.
- Uploaded files are public by URL so they can be displayed on the public website. Do not upload confidential source material.
- To change the panel password, update VISTA_ADMIN_PASSWORD under Vercel Project Settings -> Environment Variables and redeploy. VISTA_ADMIN_SESSION_SECRET is a separate signing secret and should remain private.

The selector currently links uploaded GLB models as apartment assets; interactive in-page 3D viewing is a separate next step.

## Data and production readiness

The interactive selector contains the original Vista Garden masterplan geometry and floor-plan assets. The imported property-platform catalog is still illustrative sample data. Do not publish sample prices, availability, addresses, agent identities, or development facts as real Vista Garden information. Replace them with approved project data before enabling sales use. Form submissions are simulated unless a real backend or webhook is configured. The architecture-file manager has its own password-protected upload/delete endpoints; the imported admin console and catalog are not a complete production CRM.

The original selector did not contain accurate 3D apartment models. Upload the approved GLB model through the Architecture files panel to associate it with a home.
