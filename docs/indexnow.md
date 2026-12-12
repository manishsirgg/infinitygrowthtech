# IndexNow production notifications

The GitHub Actions workflow **IndexNow production notifications** runs on successful production deployment status events and can also be run manually from main. It reads the live canonical sitemap and public HTML, not preview deployments. The public key file is intentionally public; no private API token is needed.

## First deployment
1. Merge the PR and wait until the Vercel production deployment is Ready.
2. Confirm https://www.infinitygrowthtech.com/b57e0f2a93dc4ce6a18f754fb5ad21c8.txt returns the key and https://www.infinitygrowthtech.com/sitemap.xml returns the canonical sitemap.
3. In GitHub Actions, inspect the IndexNow workflow. If no automatic run appears, select Run workflow on main. A first run submits the public sitemap URLs.
4. Check logs for HTTP 200 or 202. A 202 is accepted pending verification, not confirmation of indexing.
5. Confirm future production deployments trigger the workflow; if Vercel does not emit production deployment status events, use the manual action until that integration is configured.

## Change detection and limits
Successful runs cache a snapshot of public page content hashes. Later runs notify new and changed URLs, and previously known URLs removed from the sitemap only after an observed redirect or 404/410. A missing cache (including cache eviction) causes an initial full submission. Failed fetches or rejected IndexNow responses do not save the new snapshot. Content fingerprints are approximate; generated HTML differences may count as changes. Public canonical URLs only, no admin/API routes, query strings or preview domains. Notifications do not guarantee crawling, indexing, ranking or AI citation. Google continues to use Search Console and its sitemap.

Existing Vercel cron and CRM settings are unchanged.
