# Marvin Little | Raleigh Mobile Auto Repair

A mobile-first service site for Raleigh customers. The homepage is statically rendered. Choosing a service opens an intake form with that service selected. Saving a request returns a reference number. Marvin reviews requests and confirms availability manually.

## Local setup

Use Node.js 22 LTS, npm, and a reachable PostgreSQL 14+ database with an account that can run the initial migration. From the extracted project directory:

1. Copy `.env.example` to `.env` and set `DATABASE_URL` to your database.
2. Set `BUSINESS_PHONE` and `BUSINESS_EMAIL`. The defaults are the contact placeholders printed on the supplied cards.
3. Run `npm ci`, then `npm run db:deploy` and `npm run dev`.
4. Open http://localhost:3000, select a service, and submit a test request.
5. For a production build, run `npm run build` and `npm start`. Apply migrations once per release. Use HTTPS for the public form.

## Design

The front card supplies the oversized white headline, tracked gold lettering, navy planes, and metallic edge. The back card supplies the service list and contact hierarchy. Both pages share one vector recreation of the shield, gear, wrench, and circuit mark. Replace `public/brand-mark.svg` with final vector artwork to update the masthead, hero, and favicon together. Tailwind owns the solid palette. CSS supplies the metallic gradients. Fonts resolve locally without remote font requests.

## API and database boundary

React renders a fixed four-service catalog. The request form passes its data to `src/lib/api-client.ts`. Only the route and server persistence module handle the database operation. The schema in `src/lib/contracts.ts` validates both the form payload and the route input. Wire fields use camelCase. The initial SQL migration creates snake_case identifiers and database-generated UUIDs and timestamps.

### POST /api/v1/repair-requests

Content-Type is application/json. All fields are required. The service codes are listed in `src/lib/catalog.ts`.

```json
{
  "submissionId": "35ffc273-90df-44a9-a254-a375ecde7f95",
  "service": "brake_service",
  "fullName": "Example Customer",
  "email": "customer@example.com",
  "vehicle": "2018 Honda Accord",
  "city": "Raleigh"
}
```

| Status | Meaning |
| --- | --- |
| 201 | Saved. Returns `{ "id": "<uuid>", "createdAt": "<UTC ISO timestamp>" }`. |
| 200 | Retry with the same submission ID and normalized fields. Returns the original receipt. |
| 400 / 415 / 422 | Malformed JSON, unsupported content type, or invalid fields respectively. |
| 409 | Submission ID already exists with different fields. |
| 503 | Persistence failed. Retry the same submission. |

Errors return `{ "error": "message" }`. A unique database constraint protects concurrent submissions using the same key. The form keeps its key in memory while the page stays open. A new visit begins a new request. Staff can review rows through authorized database access during development. Public routes expose no customer list.

### Go handoff

Route the same-origin path `/api/v1/*` to Go at the reverse proxy when ready. Preserve the wire types, input validation, status codes, and retry behavior above. Go can use the same PostgreSQL enum, UUID defaults, timestamp precision, and unique index. Keep one migration owner across both applications during the transition.

The typed deposit, staff identity, and notification interfaces in `src/server/providers.ts` reserve integration points. Customer follow-up is manual. Before public intake, configure request-body and rate limits at the proxy and verify a successful submission against the deployment database.

## Source tree


```text
raleigh-mobile-repair/
├── prisma/
│   ├── migrations/
│   │   ├── 202612040001_initial/
│   │   │   └── migration.sql
│   │   └── migration_lock.toml
│   └── schema.prisma
├── public/
│   └── brand-mark.svg
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   │       └── repair-requests/
│   │   │           └── route.ts
│   │   ├── request/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── request-form.tsx
│   │   └── service-list.tsx
│   ├── lib/
│   │   ├── api-client.ts
│   │   ├── catalog.ts
│   │   └── contracts.ts
│   └── server/
│       ├── business.ts
│       ├── db.ts
│       ├── providers.ts
│       └── requests.ts
├── .env.example
├── .gitignore
├── README.md
├── next-env.d.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```
