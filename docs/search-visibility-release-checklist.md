# Search visibility release checklist

## Before merging
- Run npm run typecheck and npm run build.
- Check root, services, packages, about, contact, FAQ, card, each service and project page.
- Verify title, description, canonical, og:url and logo OG image for each public route.
- Validate Organization and breadcrumb JSON-LD using Google Rich Results Test or Schema Markup Validator.
- Verify www redirects, sitemap URLs, robots.txt and publicly accessible image assets.
- Confirm office addresses and GBP ownership/current NAP details with the business.
- Check admin authentication and noindex; robots.txt is not a security control.

## After deployment
- Submit https://www.infinitygrowthtech.com/sitemap.xml in Google Search Console and Bing Webmaster Tools.
- Inspect homepage, priority services and Lexus Biomedics project URLs; request indexing when appropriate.
- Verify CDN/WAF access for Googlebot, Bingbot and OAI-SearchBot. Wildcard robots allowance is not proof of successful crawler access.
- Establish a baseline for organic impressions, clicks, enquiries, indexed pages, Core Web Vitals and sampled AI brand mentions/citations.
- Verify social preview caching and test lead capture; no analytics tags added without confirmed IDs.
- Publish original case studies, useful guides and documented project evidence; maintain accurate business listings. No fabricated reviews, traffic or ranking claims.
- Treat AI visibility as sampled, variable and non-guaranteed. Do not mistake llms.txt or FAQ markup for an indexing requirement.
