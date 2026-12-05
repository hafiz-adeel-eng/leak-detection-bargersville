// Pages that were removed for good (cities outside Johnson County). They answer 410 Gone so search
// engines drop them faster than a 404. Every other request is served from the static site in dist/.
const GONE = [
  /^\/leak-detection(\/.*)?$/,
  /^\/services\/slab-leak-detection-and-repair-gainesville\/?$/,
  /^\/services\/gas-leak-detection-brighton\/?$/,
];

const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Page removed | Leak Detection Bargersville</title></head>
<body style="font-family:system-ui,sans-serif;max-width:640px;margin:60px auto;padding:0 16px;line-height:1.6">
<h1>This page has been removed</h1><p>We only serve Bargersville and nearby Johnson County, Indiana.</p>
<p><a href="/">Leak detection in Bargersville</a> · <a href="/service-area/">Service area</a></p></body></html>`;

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (GONE.some((re) => re.test(pathname))) {
      return new Response(body, {
        status: 410,
        headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex', 'cache-control': 'public, max-age=3600' },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
