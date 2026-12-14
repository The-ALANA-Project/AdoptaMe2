// Only social-preview bots get the OG proxy. Search engine bots (googlebot,
// bingbot, applebot) must NOT be listed here — the OG endpoint returns noindex
// HTML intended for link previews, which would block search indexing.
const CRAWLER_USER_AGENTS = [
  "linkedinbot",
  "facebookexternalhit",
  "facebookcatalog",
  "twitterbot",
  "slackbot",
  "telegrambot",
  "whatsapp",
  "discordbot",
  "pinterestbot",
];

// Search engine bots get real 404s for unknown URLs (the SPA fallback would
// otherwise answer 200 and Google reports them as "soft 404").
const SEARCH_BOT_USER_AGENTS = ["googlebot", "bingbot", "duckduckbot", "yandexbot", "applebot"];

const KNOWN_PATHS = new Set([
  "/", "/animales", "/enviar", "/adiestradores", "/sobre-mi", "/terminos", "/privacidad", "/admin",
]);

const NOT_FOUND_HTML = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8" />
<meta name="robots" content="noindex" /><title>Pagina no encontrada | AdoptaMe</title></head>
<body><h1>Pagina no encontrada</h1><p><a href="https://adoptame.pe/animales">Ver animales en adopcion</a></p></body></html>`;

const notFound = () =>
  new Response(NOT_FOUND_HTML, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
  });

const ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR0Y2JrYnRpeHRjYmxiaWRuZmpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcwOTIyNzYsImV4cCI6MjA3MjY2ODI3Nn0.N7wkX64KMqfPVe5TUUmLtP_xal5v-ydq3HsEX6dayCU";

const OG_ENDPOINT =
  "https://ttcbkbtixtcblbidnfjh.supabase.co/functions/v1/make-server-ba60542a/og";

export default async function handler(request: Request) {
  const ua = (request.headers.get("user-agent") || "").toLowerCase();
  const isCrawler = CRAWLER_USER_AGENTS.some((bot) => ua.includes(bot));

  const url = new URL(request.url);
  const path = url.pathname;

  // Let robots.txt and sitemap.xml pass through directly (served by Netlify static/redirect)
  if (path === "/robots.txt" || path === "/sitemap.xml") {
    return;
  }

  const isSearchBot = SEARCH_BOT_USER_AGENTS.some((bot) => ua.includes(bot));
  if (isSearchBot && !/\.[a-z0-9]+$/i.test(path)) {
    const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
    const animalMatch = clean.match(/^\/animales\/([^/]+)$/);
    if (animalMatch) {
      // Ask the OG endpoint whether this animal exists (it answers 404 if not)
      try {
        const check = await fetch(`${OG_ENDPOINT}?path=${encodeURIComponent(clean)}`, {
          headers: { Authorization: `Bearer ${ANON_KEY}` },
        });
        if (check.status === 404) return notFound();
      } catch (_) {
        // On error, fall through and let the SPA serve normally
      }
    } else if (!KNOWN_PATHS.has(clean)) {
      return notFound();
    }
    return;
  }

  if (!isCrawler) {
    // Not a crawler — let Netlify serve the SPA normally
    return;
  }

  // It's a crawler — proxy to the Supabase /og endpoint
  const ogUrl = `${OG_ENDPOINT}?path=${encodeURIComponent(path)}`;

  try {
    const response = await fetch(ogUrl, {
      headers: {
        Authorization:
          `Bearer ${ANON_KEY}`,
      },
    });

    const html = await response.text();

    return new Response(html, {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=300, s-maxage=600",
      },
    });
  } catch (error) {
    console.error("OG proxy error:", error);
    // Fall through to normal SPA on error
    return;
  }
}

export const config = {
  path: "/*",
};