// The host serves the whole repository. Notes (*.md), scripts (*.mjs) and tool folders (.claude and friends) get the
// site's 404 page however the address is spelled: /CLAUDE%2Emd as well as /CLAUDE.md. _routes.json keeps the normal
// pages and /assets away from this function, so it only runs for odd addresses.
const WORK_FILE = /\/\.(?!well-known\/)|\.(md|mjs)$|^\/CNAME$/i;

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  let path = url.pathname;
  try { path = decodeURIComponent(path); } catch {}
  if (!WORK_FILE.test(path.replace(/\/{2,}/g, "/").replace(/(.)\/$/, "$1"))) return env.ASSETS.fetch(request);
  const page = await env.ASSETS.fetch(new URL("/404", url));
  return new Response(page.body, { status: 404, headers: page.headers });
}
