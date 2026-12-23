// The host serves the whole repository. Notes (*.md), scripts (*.mjs) and tool folders (.claude and friends) get the
// site's 404 page however the address is spelled: /CLAUDE%2Emd and //CLAUDE.md as well as /CLAUDE.md. _routes.json
// keeps the normal pages and /assets away from this function, so it only runs for odd addresses.
// It has to be a middleware: a [[path]] route is never matched for an address with a doubled slash.
const WORK_FILE = /\/\.(?!well-known\/)|\.(md|mjs)$|^\/CNAME$/i;

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  let path = url.pathname;
  try { path = decodeURIComponent(path); } catch {}
  if (!WORK_FILE.test(path.replace(/\/{2,}/g, "/").replace(/(.)\/$/, "$1"))) return next();
  const page = await env.ASSETS.fetch(new URL("/404", url));
  return new Response(page.body, { status: 404, headers: page.headers });
}
