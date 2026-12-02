/**
 * /build-info.json: which Git commit the live site was built from.
 * scripts/netlify-ignore.mjs reads it to decide whether a new push changes
 * anything visitors can see (and skips the rebuild, saving credits, if not).
 * Netlify sets COMMIT_REF during builds; locally it's null.
 */
import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ commit: process.env.COMMIT_REF ?? null }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
