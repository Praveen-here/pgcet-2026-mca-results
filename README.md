# PGCET 2026 MCA Result

**Live:** [pgcet-2026-mca-results.vercel.app](https://pgcet-2026-mca-results.vercel.app)

An unofficial result and rank checker for Karnataka PGCET 2026 MCA — enter a register number to see marks and rank, computed by an independent OMR-processing pipeline ([pgcet-processor](https://github.com/Praveen-here/pgcet-processor)) while waiting on KEA's official publication.

## Features

- **Register number lookup** — instant marks, rank, and a correct/wrong/grace/unanswered breakdown
- **Shareable results** — a "Copy link"/"Share" action produces a URL that deep-links straight back to that result
- **Feedback collection** — a short prompt after each result asks whether it looked accurate, stored separately for tracking real-world extraction accuracy

## Tech stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** components
- **Framer Motion** — animated result numbers
- **MongoDB Atlas** — `results` and `feedback` collections, queried via Next.js API routes

## Project structure

```
src/
├── app/
│   ├── page.tsx              Register number search + result display
│   ├── layout.tsx
│   ├── globals.css
│   └── api/
│       ├── result/route.ts    GET  ?registerNumber= → single result lookup
│       └── feedback/route.ts  POST → stores accuracy feedback
├── components/
│   ├── result-card.tsx        Marks/rank/breakdown display
│   ├── feedback-form.tsx      Post-result accuracy prompt
│   ├── animated-number.tsx    Spring-animated count-up
│   └── ui/                    shadcn primitives (button, card, input, label, textarea)
└── lib/
    ├── mongodb.ts              Cached MongoDB client (serverless-safe connection reuse)
    └── constants.ts            Cohort-wide stats (total students, average marks)
```

## Local setup

```bash
git clone https://github.com/Praveen-here/pgcet-2026-mca-results.git
cd pgcet-2026-mca-results
npm install
cp .env.example .env.local   # fill in your MongoDB URI
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string (database: `pgcet-2026-mca-results`) |

Set in `.env.local` — gitignored, never committed.

## Data source

Results are computed by [pgcet-processor](https://github.com/Praveen-here/pgcet-processor), a separate OpenCV-based OMR pipeline that extracts and ranks results directly from scanned answer sheets, then publishes the final ranked list into the `results` collection this app queries.

## Disclaimer

This is an **unofficial, independently computed** result checker, not affiliated with KEA. It's provided for students' reference while awaiting the official result — always confirm against KEA's official publication.
