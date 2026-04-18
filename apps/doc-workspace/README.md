# Doc Workspace

Production-minded MVP for document parsing on top of Firecrawl Document Parsing.

## Stack

- Next.js App Router
- Prisma + Postgres
- Cloudflare R2-compatible storage
- Firecrawl for parsing
- Optional AI provider layer for summaries and Q&A

## Local setup

1. Copy `.env.example` to `.env`.
2. Install dependencies: `npm install`
3. Start local Postgres: `npm run db:up`
4. Generate Prisma client: `npm run prisma:generate`
5. Apply migrations: `npm run prisma:migrate`
6. Start dev server: `npm run dev`
7. Open `http://localhost:3000/auth/register` and create the first local account.

## Local MVP mode

- When `DEV_USE_MOCK_SERVICES=true`, document parsing still works without Firecrawl/AI keys.
- URL mode works immediately in mock mode.
- File uploads also work in mock mode using a local fallback storage path.

## Free deploy path

The cheapest production-minded setup is:

- App: Vercel free tier
- Database: Neon Postgres free tier
- Storage: Cloudflare R2 free tier limits are usually enough for early MVP usage

### Vercel setup

1. Import the GitHub repository into Vercel.
2. Set the project Root Directory to `apps/doc-workspace`.
3. Keep the framework as `Next.js`.
4. Add env vars:
   - `DATABASE_URL`
   - `FIRECRAWL_API_KEY`
   - optional `OPENAI_*`
   - optional `ANTHROPIC_*`
   - optional `R2_*`
5. Redeploy after env vars are saved.

### Database note

- Run Prisma migrations against the production database before first use:
  - `npx prisma migrate deploy`
- `postinstall` already runs `prisma generate`, so Vercel build does not need an extra Prisma step.

## Notes

- File uploads require R2-compatible env vars.
- URL parsing works as soon as `FIRECRAWL_API_KEY` is configured.
- Local auth uses password hashing plus a signed session cookie.
- Parse and summary are queued into DB-backed background jobs and processed by the in-process runner in local mode.
- AI is optional. If no `OPENAI_*` or `ANTHROPIC_*` keys are set, parsing still works and AI features are simply unavailable.
- `OPENAI_BASE_URL` is optional. Leave it empty for OpenAI, or point it to an OpenAI-compatible provider.
- Example for Qwen via DashScope compatible mode:
  - `OPENAI_BASE_URL="https://dashscope-intl.aliyuncs.com/compatible-mode/v1"`
  - `OPENAI_MODEL="qwen-plus"` or another compatible Qwen model
- Example for Claude:
  - `ANTHROPIC_API_KEY="your_key"`
  - `ANTHROPIC_MODEL="claude-3-5-sonnet-20241022"`
