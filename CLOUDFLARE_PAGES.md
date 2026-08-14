# Cloudflare Pages deployment

This repository supports two hosting modes. The original application is a full-stack Express, tRPC, MySQL, OAuth, and S3 application, which needs a standard Node host and is documented in `SELF_DEPLOY.md`. Cloudflare Pages can instead publish the full **public landing-page experience** as a static Vite build. In static mode, the interactive lead-routing simulation, ROI calculator, navigation, language switcher, styling, and bundled workflow video remain available. Owner sign-in and permanent video uploads are clearly disabled because the Express/tRPC API is not deployed on Pages.

## Pages build settings

Configure the Pages project after the complete repository has been pushed with Git. Set the repository root directory to the repository root, then use the following settings.

| Cloudflare Pages setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | None or React (Vite) |
| Build command | `pnpm install --frozen-lockfile && pnpm run build:cloudflare` |
| Build output directory | `dist/public` |
| Node.js version variable | `NODE_VERSION=22` |

The `build:cloudflare` command runs Vite only and emits the static site to `dist/public`. Do **not** use the default `pnpm build` command in Pages because it also bundles the Express server, which is for a Node host rather than a static Pages deployment. Cloudflare Pages requires the output directory to match the build command's generated assets.[1]

## Important: remove the large MP4 before Pages deployment

`client/public/assets/lead-qualification-n8n-workflow.mp4` is about 71.6 MB. Cloudflare Pages limits a single site asset to 25 MiB, so that file would block the static deployment.[3] The included `build:cloudflare` command automatically excludes this MP4 from the Pages artifact.

For the Pages branch, move that one video to Cloudflare R2, Cloudflare Stream, or another video CDN, then update this fallback in `client/src/components/LeadQualification.tsx`:

```tsx
src={workflowVideo?.storageUrl ?? "https://your-video-cdn.example/lead-qualification-n8n-workflow.mp4"}
```

Set the following Pages environment variable after uploading the supplied MP4 to a video host: `VITE_WORKFLOW_VIDEO_URL=https://your-video-cdn.example/lead-qualification-n8n-workflow.mp4`. The static build displays the video from that URL. Keep the local MP4 in the repository/package for Node hosting and as a backup; it is automatically excluded from the Pages artifact.

## Custom domain checklist

First deploy successfully to the generated `*.pages.dev` address. Only then add the custom domain under **Workers & Pages → your project → Custom domains**. For an apex domain such as `example.com`, the domain must be a Cloudflare zone in the same account and its nameservers must point to Cloudflare. For a subdomain such as `www.example.com`, create a CNAME at the DNS provider pointing to the exact `your-project.pages.dev` address shown by Cloudflare.[2]

Remove conflicting A, AAAA, or CNAME records for the same host name before enabling the domain. If Cloudflare reports a certificate problem, inspect existing CAA DNS records: restrictive CAA records can prevent certificate issuance until Cloudflare's permitted issuers are added.[2]

## References

[1] [Cloudflare Pages — Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)

[2] [Cloudflare Pages — Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)

[3] [Cloudflare Pages — Platform limits](https://developers.cloudflare.com/pages/platform/limits/)
