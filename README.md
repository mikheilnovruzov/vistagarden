# Vista Garden Website

A multilingual marketing website for Vista Garden, built with Next.js App Router, React, TypeScript and Tailwind CSS v4.

## Features
- English, Georgian, Russian and Arabic language selector
- Right-to-left layout direction for Arabic
- Responsive sections for vision, lifestyle, residences, location and contact
- Metadata and Open Graph defaults
- Enquiry form prepared for a confirmed sales inbox

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables
- `NEXT_PUBLIC_SITE_URL`: canonical website URL.
- `NEXT_PUBLIC_SALES_EMAIL`: official sales inbox used by the enquiry form. Set this only after confirming the correct address.

## Content verification
Project address, property inventory, availability, floor plans, prices, payment plans, amenities and official contact details have not been fabricated. Add verified project information before publishing those details as factual claims.

## Deploy
Import this repository into Vercel and use the default Next.js build settings. Add the environment variables above in Project Settings.
