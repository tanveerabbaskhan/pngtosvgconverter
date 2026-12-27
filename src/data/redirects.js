// Redirects from the old site's URLs to the new Astro site, by semantic rule.
// Old locales: en (no prefix), de, es, fr, ja, nl. Dutch (nl) has no counterpart on the new site, so /nl/* goes to the English target.
// New site: tools at /<slug>/, statics at /about-us/ /contact-us/ /privacy/ /terms/ /sitemap/, locales under /<loc>/.

const OLD_LOCALES = ['', 'de', 'es', 'fr', 'ja', 'nl'];       // '' = English
const NEW_LOCALES = new Set(['', 'de', 'es', 'fr', 'ja']);   // locales that still exist on the new site

// old path (without locale, with leading and trailing slash) -> new path (same form). Rules:
//  /convert/<fmt>-to-svg/  -> /<fmt>-to-svg-converter/        (same tool, new slug)
//  hub pages (/convert/, /compare/, /guides/, /svg/) -> /sitemap/ (the directory of all converters and tools)
//  guides and explainers -> the tool that does what the article explains (except restored guide/compare pages, identity-mapped)
//  blog hub + posts -> the home page (the live site already 301s every /blog/* URL to its locale home; /nl/* -> English home)
const RULES = {
  '/blog/': '/',                                                 // live site 301s /blog/* to the locale home; keep that behaviour
  '/blog/best-png-to-svg-converters/': '/',
  '/blog/common-png-to-svg-mistakes/': '/',
  '/blog/svg-vs-png-for-icons/': '/',
  '/blog/vinyl-decal-from-photo-tutorial/': '/',
  '/blog/why-is-my-svg-blurry/': '/',
  '/bulk-png-to-svg/': '/bulk-png-to-svg/',                      // real bulk tool page since 2026-12-22 (identity = no redirect; nl -> English page)
  '/text-to-svg-converter/': '/text-to-svg-converter/',          // real text tool since 2026-12-22 (identity; nl -> English)
  '/image-to-stencil-generator/': '/image-to-stencil-generator/', // real stencil tool since 2026-12-22
  '/compare/': '/sitemap/',
  '/compare/png-vs-svg/': '/compare/png-vs-svg/',                // restored as a real page 2026-12-21 (identity = no redirect; nl -> English page)
  '/compare/raster-vs-vector/': '/raster-to-vector-converter/',
  '/contact/': '/contact-us/',
  '/convert/': '/sitemap/',
  '/convert/avif-to-svg/': '/avif-to-svg-converter/',
  '/convert/bmp-to-svg/': '/bmp-to-svg-converter/',
  '/convert/gif-to-svg/': '/gif-to-svg-converter/',
  '/convert/image-to-svg/': '/image-to-svg-converter/',
  '/convert/jpg-to-svg/': '/jpg-to-svg-converter/',
  '/convert/webp-to-svg/': '/webp-to-svg-converter/',
  '/guides/': '/guides/',                                        // real guides hub since 2026-12-26 (identity; nl -> English hub)
  '/guides/how-to-convert-png-to-svg/': '/guides/how-to-convert-png-to-svg/',   // restored real page 2026-12-21
  '/guides/how-to-reduce-svg-nodes/': '/guides/how-to-reduce-svg-nodes/',       // restored real page 2026-12-21
  '/guides/how-to-vectorize-an-image/': '/image-to-svg-converter/',
  '/guides/png-vs-svg/': '/compare/png-vs-svg/',                // old guide slug seen in GSC 404s 2026-12-21
  '/guides/convert-logo-to-svg/': '/logo-to-svg-converter/',    // GSC 404 fr/ja 2026-12-21
  '/guides/how-image-tracing-works/': '/image-to-svg-converter/', // GSC 404 fr 2026-12-21
  '/svg/': '/sitemap/',
  '/svg/what-is-image-tracing/': '/image-to-svg-converter/',    // tracing is what the converter does
  '/svg/what-is-image-vectorization/': '/raster-to-vector-converter/',
  '/svg/what-is-svg/': '/svg-viewer/',                          // inspect an SVG
  // /privacy/ and /terms/ keep the same path; /<loc>/ homes keep the same path, except /nl/ below
};

const withLoc = (loc, p) => (loc ? '/' + loc : '') + p;

// -> [{from, to, status}] ; entries whose from === to are skipped
function build() {
  const out = [];
  for (const loc of OLD_LOCALES) {
    const target = NEW_LOCALES.has(loc) ? loc : '';
    for (const [from, to] of Object.entries(RULES)) out.push({ from: withLoc(loc, from), to: withLoc(target, to), status: 301 });
    if (!NEW_LOCALES.has(loc)) {
      out.push({ from: withLoc(loc, '/'), to: '/', status: 301 });
      out.push({ from: withLoc(loc, '/privacy/'), to: '/privacy/', status: 301 });
      out.push({ from: withLoc(loc, '/terms/'), to: '/terms/', status: 301 });
    }
  }
  return out.filter((r) => r.from !== r.to);
}

// Wildcard rules for the host _redirects file only (not Astro pages): old WordPress
// install under /news/ (wp-admin, feeds, plugins) seen in GSC 404s 2026-12-21.
const WILDCARDS = [['/news/*', '/', 301], ['https://www.pngtosvgconverter.com/*', 'https://pngtosvgconverter.com/:splat', 301]];

module.exports = { build, RULES, WILDCARDS, OLD_LOCALES, NEW_LOCALES: [...NEW_LOCALES] };
