# Waymark Transport & Logistics

A responsive Next.js website with a canvas-based truck image sequence, scroll-controlled with GSAP ScrollTrigger, and server-side quote/enquiry handling.

## Run locally

1. Install Node.js 20.9+ and MongoDB.
2. Copy `.env.example` to `.env.local` and set `MONGODB_URI`.
3. Optionally configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, and `COMPANY_EMAIL` to email enquiry notifications.
4. Run `npm install`, `npm run dev`, then open `http://localhost:3000`.

The API persists accepted submissions in MongoDB. Configure SMTP to send a notification after a submission is stored. The API returns a service error if the database cannot be reached; it does not pretend the submission succeeded.

## Company setup before publishing

- Replace the Waymark sample identity, company email, phone and address in `app/page.tsx`, `app/layout.tsx` and `components/site-header.tsx`.
- Review the draft [privacy policy](app/privacy/page.tsx) and [terms](app/terms/page.tsx) with the operating company before publishing.
- Replace the clearly unverified metrics in `app/page.tsx` only with approved company figures.
- Review the service copy, external photography, and the company’s transport, safety and operating claims.
- Configure production database, email provider, monitoring, retention policy and rate limiting for the deployment platform.

The service and industry collections are defined near the top of `app/page.tsx` and can be extended without changing the section rendering. Inquiry status is modeled for future private administrative tooling; no public admin API is provided.

The supplied 78 JPEG animation frames are served from `public/frames`. On smaller screens the canvas requests a sampled subset; reduced-motion users are not pinned into the scroll sequence.
