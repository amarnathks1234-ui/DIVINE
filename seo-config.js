/*
 * Keep development mode until Divine Technologies explicitly approves public launch.
 * At launch, update the static tags in every HTML page, robots.txt, and hosting headers too.
 */
(() => {
    const config = {
        mode: "development",
        searchEngineSubmissionEnabled: false,
        sitemapSubmissionEnabled: false,
        directivesByMode: {
            development: "noindex, nofollow, noarchive, nosnippet, noimageindex",
            production: "index, follow"
        }
    };
    const directives = config.directivesByMode[config.mode];

    if (!directives) {
        throw new Error(`Unsupported SEO mode: ${config.mode}`);
    }

    const crawlers = ["robots", "googlebot", "bingbot"];

    crawlers.forEach(name => {
        let meta = document.head.querySelector(`meta[name="${name}"]`);

        if (!meta) {
            meta = document.createElement("meta");
            meta.name = name;
            document.head.appendChild(meta);
        }

        meta.content = directives;
    });
})();
