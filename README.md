# WAR CIRCUS CLAN Website

Static bilingual website (German / English), prepared for GitHub Pages.

## Structure
- `index.html` detects the browser language and redirects to DE or EN; a manually selected language is remembered in the browser.
- `de/` German pages
- `en/` English pages
- `assets/` approved initial Clan logo and Master Clown artwork only
- `css/`, `js/` shared styling and interactions
- `legal/` separate legal notice and privacy template pages

## Current state
- The Clan website is non-commercial. No shop, sales links or commercial offers are included.
- WAR CIRCUS remains a separate identity and is not promoted or sold through the Clan website.
- GitHub Pages is not enabled. The site is not yet publicly deployed as a website.
- Legal pages are incomplete templates. The operator's name and postal address are inserted; contact details and legally accurate final wording still need review. Do not treat the pages as final legal texts.
- The repository is public, so all source files are publicly visible.

## Before publication
1. The operator address has been supplied and inserted into the German legal notice. Do not publish until the contact email address has been supplied and the legal notice has been checked.
2. Complete and verify the legal notice and privacy information against the actual hosting configuration and all external services.
3. Check availability and registration of the desired domain `war-circus-clan.de`; this has not yet been verified.
4. Review the site on mobile and desktop.
5. Obtain explicit final approval before enabling GitHub Pages and publishing.

## Publishing when approved
1. Open repository `wrcralfalpha/war-circus-clan-website`.
2. Open **Settings -> Pages**.
3. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. GitHub Pages will show the public website URL after deployment.
5. Configure a custom domain only after it has been registered and DNS has been set up.

## Technical notes
- No external font service, analytics, advertising pixels or database are included in the current website files.
- The language preference is stored locally in the visitor's browser; if storage is blocked, the redirect falls back to the browser language.
- The gallery image is linked to its original file and has a dedicated download link. Native right-click context menu remains enabled.
- Only the approved initial Clan logo and Master Clown artwork are included.
