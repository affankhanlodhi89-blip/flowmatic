# Flowmatic — Self-Deployment Guide

This package contains the full Flowmatic application source, every landing-page section and component, the production visual assets, the fallback Lead Qualification workflow video, database schema and migrations, styling, animations, responsive behavior, and the owner-only demo-video upload feature.

The portable copy has been adjusted for external hosting. Public images and the bundled workflow video are served from `client/public/assets/`, while permanent replacement uploads use standard **S3-compatible object storage** rather than the platform-specific storage service used by the original deployment.

> **Start here:** Copy `environment.template` to `.env`, set your MySQL, OAuth, and S3 values, run the migrations, then build and start the application.

## 1. Prerequisites

Use Node.js 22 or newer, Corepack with pnpm 10, MySQL 8 or a compatible managed MySQL provider, and a public S3-compatible bucket or CDN origin for persistent demo videos. Docker is optional; a working `Dockerfile` and `docker-compose.yml` are included.

| Requirement | Purpose |
|---|---|
| Node.js 22+ | Runs the Vite build and Express application. |
| pnpm 10 | Installs the lockfile-pinned project dependencies. |
| MySQL 8+ | Stores users and durable video metadata. |
| S3-compatible storage | Stores videos uploaded from the owner controls. |
| HTTPS domain | Required for secure cookies and the OAuth callback in production. |

## 2. Install and configure

Create the production environment file, then replace every placeholder. Do not commit `.env` to a repository.

```bash
cp environment.template .env
corepack enable
corepack pnpm install --frozen-lockfile
```

The application listens on `PORT` when it is set by a hosting platform. For local deployment, the default is `3000`.

### Environment variables

| Variable | Required | Description |
|---|---:|---|
| `DATABASE_URL` | Yes | MySQL connection string used by Drizzle ORM and the server. |
| `JWT_SECRET` | Yes | Long, random key used to sign application sessions. |
| `VITE_APP_ID` | For included OAuth | OAuth client/application ID exposed to the frontend build. |
| `OAUTH_SERVER_URL` | For included OAuth | OAuth server base URL used by the backend callback handler. |
| `VITE_OAUTH_PORTAL_URL` | For included OAuth | Browser sign-in portal URL. |
| `OWNER_OPEN_ID` | For owner uploads | Authenticated identity that should receive the `admin` role. |
| `OWNER_NAME` | Recommended | Owner name stored during sign-in. |
| `S3_BUCKET` | For new video uploads | Bucket that receives permanent video objects. |
| `S3_REGION` | For new video uploads | Bucket region; use `us-east-1` when your provider does not require another value. |
| `S3_ACCESS_KEY_ID` | For new video uploads | Server-side S3 access key. |
| `S3_SECRET_ACCESS_KEY` | For new video uploads | Server-side S3 secret key. |
| `S3_PUBLIC_BASE_URL` | For new video uploads | Public bucket or CDN origin without a trailing slash. |
| `S3_ENDPOINT` | Optional | Custom endpoint for R2, B2, MinIO, or another S3-compatible provider. |
| `S3_FORCE_PATH_STYLE` | Optional | Set `true` when your provider requires path-style S3 URLs. |

## 3. Set up the database

First create an empty MySQL database and a restricted database user. After adding the `DATABASE_URL` value to `.env`, apply the included schema migration.

```bash
corepack pnpm drizzle-kit generate
corepack pnpm drizzle-kit migrate
```

The migration creates the `users` table for authenticated accounts and the `demoVideos` table for durable video metadata. The database only stores video details and URLs; the actual video bytes live in object storage.

## 4. Build and run

After configuration and migration, build and launch the production server.

```bash
corepack pnpm build
corepack pnpm start
```

The build generates the React client in `dist/public` and bundles the Express/tRPC server as `dist/index.js`. The server serves both from one process, so this package works on a standard Node host, a container service, or a virtual machine.

## 5. Deploy with Docker

The included Dockerfile uses Node 22, installs the lockfile-pinned dependencies, builds both client and server, and starts `dist/index.js`. Build the image after you have created `.env`.

```bash
docker compose up --build -d
```

Use your host's secret manager instead of shipping a `.env` file in a production image. Set the same values from `environment.template` in the host's runtime environment. Configure the host to route traffic to the `PORT` supplied to the application.

## 6. Assets included in this package

All static assets that were previously served from the original hosted environment have been bundled under `client/public/assets/`. No public page source still depends on the original hosted asset paths.

| File | Used by |
|---|---|
| `hero-bg.png` | Hero background. |
| `flowmatic-logo.png` | Favicon, sticky navigation, and footer. |
| `founder-hq.png` | Affan Khan founder card. |
| `about-visual.png` | About-section background. |
| `dashboard-mockup.png` | Automation showcase background. |
| `workflow-illustration.png` | Automation showcase workflow illustration. |
| `lead-qualification-n8n-workflow.mp4` | Default Lead Qualification video fallback. |

The source now references these files as `/assets/<file-name>`. You may keep them in the app bundle exactly as delivered, or move them to a CDN. If you move them, update the corresponding source references in `client/src/components/` and the favicon reference in `client/index.html`.

## 7. Persistent demo video uploads and S3 configuration

The components under `client/src/components/DemoVideos.tsx` and `LeadQualification.tsx` provide the permanent replacement upload controls. The server records an uploaded video's object key, public URL, title, MIME type, and file name in MySQL. The portable `server/storage.ts` uses the AWS SDK and works with AWS S3 as well as compatible providers.

The configured `S3_PUBLIC_BASE_URL` must map directly to object keys in `S3_BUCKET`. For example, if a bucket or CDN origin is public at `https://media.example.com`, a new object with key `demo-videos/lead-qualification/workflow_a1b2c3d4.mp4` must be retrievable at:

```text
https://media.example.com/demo-videos/lead-qualification/workflow_a1b2c3d4.mp4
```

Give the storage credential only the object permissions it needs for the target bucket. Do not expose `S3_SECRET_ACCESS_KEY` to the browser. The app keeps this value server-side and only returns the public asset URL needed for playback.

The supplied Lead Qualification MP4 plays immediately from `/assets/lead-qualification-n8n-workflow.mp4` after a fresh deployment. Once an owner uploads a replacement, the saved S3 URL takes precedence. A fresh database will not contain prior externally uploaded files because the original storage account and database are deliberately not copied into this package.

## 8. Authentication and the owner-only upload controls

The application source includes the existing OAuth session flow. Its backend callback is in `server/_core/oauth.ts`, request authentication is in `server/_core/context.ts`, and the owner-only video mutation is protected by `adminProcedure` in `server/routers.ts`. The original identity becomes an administrator by matching `OWNER_OPEN_ID`.

### Option A — retain a compatible OAuth flow

Use a compatible OAuth service, set the OAuth variables in `.env`, and register this callback URL with the provider:

```text
https://YOUR_DOMAIN/api/oauth/callback
```

On the first successful sign-in, confirm that the account matching `OWNER_OPEN_ID` receives the `admin` role in the `users` table. The public site and existing layout do not require visitors to sign in; only the video upload controls do.

### Option B — integrate another authentication provider

To use Auth.js, Clerk, Supabase Auth, or another provider, preserve the server-side user shape expected by `adminProcedure`: an authenticated user must have an `openId`, `name`, and `role`, with `role: "admin"` for the site owner. Replace the login action in `client/src/const.ts`, the callback handling in `server/_core/oauth.ts`, and the request-to-user resolution in `server/_core/context.ts`. Keep the `demoVideos.upload` router procedure protected by an equivalent server-side admin check. Do not rely on a client-only role check for upload security.

### Option C — remove the upload feature

If you only need the marketing site, remove the uploader buttons and local file handlers from `DemoVideos.tsx` and `LeadQualification.tsx`, then remove `demoVideos.upload` from `server/routers.ts`. The supplied Lead Qualification MP4 remains available as a static asset. This option eliminates the OAuth and S3 requirements for a static demo site, but it also eliminates the permanent owner upload feature.

## 9. Hosting notes

Choose a host that can run a long-lived Node process and connect to MySQL. Set every secret in the host's environment-variable interface, use a managed MySQL service or secured private database network, and terminate HTTPS at your hosting provider or reverse proxy. Point your domain to the deployment, ensure the OAuth callback uses that exact HTTPS domain, and configure the object's public CDN or bucket URL before enabling uploads.

| Deployment stage | Verification |
|---|---|
| Build | `corepack pnpm build` finishes without errors. |
| Database | `corepack pnpm drizzle-kit migrate` applies the schema. |
| Static assets | `/assets/flowmatic-logo.png` and the fallback MP4 return HTTP 200. |
| Public site | Homepage loads, language toggle works, ROI calculator reacts to sliders, and navigation anchors scroll correctly. |
| Owner upload | Admin sign-in succeeds, a valid MP4/WebM/MOV upload persists to S3, and playback works after refresh. |

## Reference files

| File | Purpose |
|---|---|
| `environment.template` | Safe placeholder template for every external configuration value. |
| `Dockerfile` | Production Node 22 container build. |
| `docker-compose.yml` | Local/container-run convenience configuration. |
| `drizzle/schema.ts` and `drizzle/*.sql` | MySQL schema and migration history. |
| `server/storage.ts` | Standard S3-compatible permanent upload adapter. |
| `client/public/assets/` | Complete local public images and workflow video. |
| `package.json` | Exact commands and dependency versions. |

## References

[1] [Docker documentation — Compose](https://docs.docker.com/compose/)

[2] [AWS SDK for JavaScript v3 — Amazon S3 examples](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/javascript_s3_code_examples.html)

[3] [Drizzle ORM — MySQL migrations](https://orm.drizzle.team/docs/kit-overview)
