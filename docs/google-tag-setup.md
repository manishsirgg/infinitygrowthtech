# Google tag setup
Container: GTM-TNH25GQ3. The current Next.js layout loads the Google tag only after analytics opt-in. Advertising consent remains denied. No second direct GA4 snippet is installed. No noscript iframe is included because it would bypass the consent choice.

## Before enabling measurement
- In Google Analytics / Google tag settings, verify this container has the intended Infinity Growth Tech GA4 destination. Confirm its G- measurement ID; a container ID alone does not prove a connected destination.
- Inspect and publish the container configuration if necessary. Configure consent checks on all tags; no marketing or custom tags should fire on analytics-only consent. Restrict tracking to public website routes, never /admin or /api. Do not collect personal data or sensitive URL parameters. Review automatic enhanced measurement and disable form interaction collection until audited.
- Run typecheck and build. On production test fresh browser: no GTM network request before choice or after reject; Allow analytics loads one script. Check Tag Assistant and GA4 Realtime; check client-side navigation for exactly one page view per navigation. Test withdrawal and direct admin page access. A loaded container may see an SPA navigation before reload, so also enforce private-route exclusions in the container.
- Check cookie policy and privacy notice for actual configuration. Do not activate advertising tags without separate consent handling.
- Conversion events will be implemented in a subsequent change after GA4 destination and container are verified.
