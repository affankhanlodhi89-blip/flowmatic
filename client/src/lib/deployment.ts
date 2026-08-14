/**
 * True only for the static Cloudflare Pages build. The public landing page
 * remains interactive, while server-only features (auth and video uploads)
 * are intentionally disabled because Pages does not run this Express API.
 */
export const isStaticDeployment = import.meta.env.VITE_STATIC_DEPLOY === "true";
