/**
 * Resolves the deployment origin dynamically from hosting/environment variables
 * so no domain is ever hardcoded in source files.
 * Set NEXT_PUBLIC_SITE_URL (or SITE_URL) once a production domain is chosen.
 */
export function getSiteUrl(): string | null {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    process.env.URL ||
    process.env.CF_PAGES_URL ||
    "";

  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return null;

  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}
