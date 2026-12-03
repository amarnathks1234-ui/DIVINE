# DIVINE
website : https://amarnathks1234-ui.github.io/DIVINE/index.html

## SEO launch mode

The website is intentionally in **DEVELOPMENT / NO-INDEX** mode. Keep
`mode: "development"` in `seo-config.js` until Divine Technologies explicitly
approves the public launch. The configuration disables search-engine and
sitemap submission; no automated submission or social-promotion integration is
configured.

All HTML pages include static `noindex, nofollow, noarchive, nosnippet,
noimageindex` directives for generic crawlers, Googlebot and Bingbot.
`robots.txt` allows crawling so bots can read those directives and contains no
sitemap URL. There is no sitemap to submit.

### Before an explicitly approved production launch

1. Change the mode in `seo-config.js` to `production` and update the static
   robots meta tags in every HTML page to `index, follow`.
2. Update `robots.txt`, add and validate canonical URLs, and generate and
   validate the production XML sitemap.
3. Configure and verify the host's `X-Robots-Tag` response header.
4. Review titles, descriptions and structured data, then prepare Google Search
   Console and Bing Webmaster Tools setup. Do not submit anything automatically.

The live site is hosted on GitHub Pages, which does not support custom
`X-Robots-Tag` response headers from repository files. Search directives are
therefore provided by the HTML meta tags. If staging on Hostinger before launch,
enable hosting-level password protection; crawler directives are not access
control.
