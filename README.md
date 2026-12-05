# WAR CIRCUS Website

Static bilingual website (German / English), prepared for GitHub Pages.

## Identity
- Public-facing name: WAR CIRCUS
- Gaming focus: Call of Duty: Mobile

## Structure
- `index.html` detects the browser language and redirects to DE or EN; a manually selected language is remembered in the browser.
- `de/` German pages, including Gallery, Wallpaper and Poster
- `en/` English pages, including Gallery, Wallpapers and Posters
- `en/` English pages
- `assets/` approved initial Clan logo and Master Clown artwork only
- `css/`, `js/` shared styling and interactions
- `legal/` separate legal notice and privacy template pages

## Current state
- The Clan website is non-commercial. No shop, sales links or commercial offers are included.
- WAR CIRCUS remains a separate identity and is not promoted or sold through the Clan website.
- GitHub Pages is not enabled. The site is not yet publicly deployed as a website.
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
- The gallery image is linked to its original file and has a dedicated download link. Native right-click context menu remains enabled.
- Only the approved initial Clan logo and Master Clown artwork are included.
