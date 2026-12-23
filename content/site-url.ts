// Vercel sets this to the custom domain once one is attached.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "usualketchup-site.vercel.app";

export const siteUrl = `https://${host}`;
