# WAR CIRCUS Website

Static bilingual website (German / English), prepared for GitHub Pages.

## Identity
- Public-facing name: WAR CIRCUS
- Gaming focus: CoDM

## Structure
- `index.html` detects the browser language and redirects to DE or EN; a manually selected language is remembered in the browser.
- `de/` German pages, including Gallery, Wallpaper and Poster
- `en/` English pages, including Gallery, Wallpapers and Posters
- `assets/` approved initial Clan logo and Master Clown artwork only
- `css/`, `js/` shared styling and interactions
- `legal/` separate legal notice and privacy template pages

## Current state
- The website represents the WAR CIRCUS CoDM community.
- A clearly separated external SHOP link points to the independent WAR CIRCUS Spreadshop. The shop opens in a new tab; its products and storefront are not embedded in the Clan website.
- The gaming community and the independent streetwear shop remain distinct in their content and purpose.
- GitHub Pages publication status must be checked in repository Settings -> Pages. The repository source alone does not confirm that the public website is deployed.
- The legal pages now contain the operator's name, postal address, email address and telephone number. The privacy notices describe GitHub Pages IP logging and the browser language preference. A final legal review is still required before publication.
- The repository is public, so all source files are publicly visible.

## Before publication
1. Operator name, postal address, email address and telephone number have been inserted into the legal notice.
2. Complete and verify the legal notice and privacy information against the actual hosting configuration and all external services.
3. No custom domain will be configured. Use the standard GitHub Pages project URL.
4. Review the site on mobile and desktop.
5. The site owner has approved publication. Enable GitHub Pages from `main` / root after the final legal and visual checks.

## Publishing when approved
1. Open repository `wrcralfalpha/war-circus-clan-website`.
2. Open **Settings -> Pages**.
3. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. GitHub Pages will show the public website URL after deployment.
5. No custom domain is planned.

## Technical notes
- No external font service, analytics, advertising pixels or database are included in the current website files.
- The language preference is stored locally in the visitor's browser; if storage is blocked, the redirect falls back to the browser language.
- Gallery navigation is organized into Wallpaper and Poster categories. Category pages are ready for approved image uploads.
- Only the approved initial Clan logo and Master Clown artwork are included.

## Clan Wars section
- `de/clan-wars.html` and `en/clan-wars.html` provide the bilingual Clan War Division, starting with War Report #001.
- The report publishes only supported figures: 66,895 Clan Points, 13 of 24 listed players participating, 8 of 8 nodes captured, first place, and the verified core/support point split.
- Individual member names and personal rankings are intentionally excluded from the public report. Unverified node-level trophy figures and unsupported comparisons are not published.
- The Clan Wars link is included in the main navigation across the German and English pages.
