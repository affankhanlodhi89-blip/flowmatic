# Cloudflare deployment audit

## Observed state

On 15 August 2026, the Cloudflare account dashboard showed **no Workers or Pages projects**. The prior custom-domain/build issue therefore cannot be repaired in an existing Pages project; a new Pages deployment must be created from the repaired GitHub repository.

The GitHub repository was replaced with the complete source tree at commit `4656b2a60fc8acbcf8696f7b049cf7b7a2a32823`, including the required `patches/wouter@3.7.1.patch` and `pnpm-workspace.yaml` files.

Cloudflare’s current creation wizard defaults to **Create a Worker**. Use its **Looking to deploy Pages? Get started** link rather than creating a Worker; the Flowmatic repair package targets a static **Pages** deployment.

## Required Cloudflare Pages settings

| Field | Value |
|---|---|
| Repository | `affankhanlodhi89-blip/flowmatic` |
| Production branch | `main` |
| Build command | `pnpm install --frozen-lockfile && pnpm run build:cloudflare` |
| Build output directory | `dist/public` |
| Environment variable | `NODE_VERSION=22` |

Cloudflare assigned the pending Pages project the temporary URL `flowmatic-e3a.pages.dev`. The build setup screen exposes the expected **Build command**, **Build output directory**, **Root directory**, and **Environment variables** fields.

The Pages deployment was started from `affankhanlodhi89-blip/flowmatic` using `pnpm run build:cloudflare`, output directory `dist/public`, and `NODE_VERSION=22`. At the time of this note, Cloudflare reports **Building and deploying** and has begun initializing its build environment.

The build has been verified locally. `build:cloudflare` keeps the static landing page and intentionally excludes the 68.25 MiB workflow MP4, which exceeds the static asset limit. To present that video on Pages, upload it to a video/CDN service and set `VITE_WORKFLOW_VIDEO_URL` to its public URL.

## Domain order

Create a successful Pages deployment first, confirm its generated `*.pages.dev` URL, and only then add the desired custom domain in the project’s **Custom domains** page. Remove any conflicting DNS record for the same host name before the domain is attached.
