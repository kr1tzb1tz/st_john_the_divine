# St. John the Divine — Parish Website

Static parish website built with Next.js, deployed to Cloudflare Pages with a Cloudflare Worker for contact form handling.

## Stack

- **Frontend**: Next.js 16, React 19, MUI, react-big-calendar
- **Worker**: Cloudflare Worker (TypeScript) for contact form → Pushover notifications
- **Hosting**: Cloudflare Pages (frontend) + Cloudflare Workers (API)
- **Calendar**: Google Calendar API (fetched at build time)

## Structure

```
├── frontend/          # Next.js site
│   ├── components/    # React components with hardcoded content
│   ├── pages/         # Next.js pages
│   ├── public/images/ # Static images (webp format)
│   └── api.ts         # Calendar fetch & form submission
├── worker/            # Cloudflare Worker
│   └── src/
│       ├── index.ts      # Router
│       ├── types.ts      # Shared types
│       ├── inquiries.ts  # Contact form handler
│       └── sermon.ts     # Sermon audio handler (R2)
└── .github/workflows/ # Auto-deploy worker on push
```

## Local Development

Use Node.js 24 and pnpm 10 to match the worker deployment workflow. To test
the frontend with the worker, run both dev servers in separate terminals.

### Frontend

Set `NEXT_PUBLIC_WORKER_URL=http://localhost:8787` in `frontend/.env.local`.
Restart the frontend dev server if it was already running when you changed this file.

```bash
cd frontend
pnpm install   # First-time setup
pnpm dev
```

Open `http://localhost:3000`.

### Worker

For local contact form notifications, copy `worker/.dev.vars.example` to
`worker/.dev.vars` if it doesn't already exist, then fill in the Pushover credentials.

```dotenv
PUSHOVER_API_TOKEN=your_token_here
PUSHOVER_USER_KEYS=key1,key2,key3
```

Valid Pushover credentials can send real notifications when you submit the
contact form locally. From the repo root, start the worker in a separate terminal.

```bash
cd worker
pnpm install   # First-time setup
pnpm run dev
```

Wrangler serves the worker at `http://localhost:8787`. Press Ctrl+C to stop it.
If Wrangler logs `GET /sermon 404`, the worker is running and the local R2 bucket
is missing `current.mp3`. The local MP3 is only needed for sermon playback.
Follow the [local sermon upload instructions](#sermon-audio-r2) below.

## Deployment

Commit frontend and worker changes in this repo and push them together.
When they land on `main`, GitHub Actions deploys the worker if the push includes
changes under `worker/`. Cloudflare Pages handles the frontend build when its
Git integration is configured to deploy from `main`.

### Frontend (Cloudflare Pages)
1. Connect repo to Cloudflare Pages
2. Build command: `cd frontend && pnpm install && pnpm build`
3. Output directory: `frontend/.next`
4. Environment variables:
   - `NEXT_PUBLIC_WORKER_URL` - Worker URL
   - `NEXT_PUBLIC_GOOGLE_API_KEY` - Google Calendar API key

### Worker (Auto-deploy)
The `.github/workflows/deploy-worker.yml` workflow installs dependencies from
`worker/pnpm-lock.yaml` and runs `pnpm run deploy`. Check the Deploy Worker run
in GitHub Actions after pushing.

**Required GitHub secret 1**: `CLOUDFLARE_API_TOKEN`
**Required GitHub secret 2**: `CLOUDFLARE_ACCOUNT_ID`

**Worker secrets** (set via wrangler):
```bash
cd worker
npx wrangler secret put PUSHOVER_API_TOKEN
npx wrangler secret put PUSHOVER_USER_KEYS  # comma-separated for multiple recipients
```

### Sermon Audio (R2)

The sermon audio is served from Cloudflare R2 for range request support (seeking).

**Initial setup:**
```bash
cd worker
npx wrangler r2 bucket create stjohns-sample-sermon
```

**Upload sermon (production):**
```bash
cd worker
pnpm exec wrangler r2 object put stjohns-sample-sermon/current.mp3 --file="path/to/sermon.mp3" --remote
```

**Upload sermon (local testing):**
```bash
cd worker
pnpm exec wrangler r2 object put stjohns-sample-sermon/current.mp3 --file="path/to/sermon.mp3" --local
```

The `--local` upload writes only to Wrangler's local R2 storage and leaves the
production sermon intact. The local copy persists in `worker/.wrangler/state`
across dev server restarts until you replace it or delete the local state.
Refresh the frontend after uploading. Git ignores the local R2 state.

Use the production command with `--remote` to replace the live sermon. The
upload takes effect without a code deployment.

## Content Updates

Content is hardcoded in components. To modify:
- Edit files in `frontend/components/`
- Add images to `frontend/public/images/` (use webp format)
- For seasonal sales, uncomment nav items in `Navbar.tsx`

## Seasonal Themes

Themes are centrally managed in `frontend/theme.ts`:
- Change `DEFAULT_ACTIVE_THEME` between `"default"` and `"nativity"` (or add new liturgical themes to `THEMES` in `frontend/theme.ts`).
- You can also override the theme at build time in Cloudflare Pages via the `NEXT_PUBLIC_SITE_THEME` environment variable (e.g. `default` or `nativity`).

## Scripts

- `node frontend/scripts/convert_to_webp.js <path>` - Convert images to webp format
  - Accepts a single file or directory
  - Options: `-q <quality>` (1-100, default 80), `-d` (delete originals)

- `node frontend/scripts/compress_webp.js <path>` - Compress webp files under a target size
  - Reduces quality and/or dimensions until file is under target size
  - Options: `-s <size>` (max size in KB, default 500)

## License

Private for St. John the Divine Greek Orthodox Church.
