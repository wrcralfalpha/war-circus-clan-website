# WAR CIRCUS CLAN Website

Static bilingual website (German / English), prepared for GitHub Pages.

## Structure
- `index.html` language redirect (German browser -> DE, otherwise EN; remembers a manually selected language)
- `de/` German pages
- `en/` English pages
- `assets/` approved initial logo and Master Clown artwork only
- `css/`, `js/` shared styling and interactions
- `legal/` separate legal notice and privacy template pages

## Before publication
1. Add the official Spreadshop URL to the two shop pages and link the CTA.
2. Complete the legal notice with the actual operator details.
3. Review and complete the privacy information against the final GitHub Pages configuration and any external services.
4. Verify the custom domain `war-circus-clan.de` availability and configure DNS only after registration.
5. Check every page on mobile and desktop.

## Publish on GitHub Pages
1. Open repository `wrcralfalpha/war-circus-clan-website`.
2. Choose **Add file -> Upload files**.
3. Upload the contents of this folder (not the enclosing folder) into the repository root.
4. Commit to branch `main`.
5. In **Settings -> Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
6. GitHub Pages will show the generated public URL after deployment.

## Notes
- No external font service, analytics, advertising pixels or database are included.
- The language redirect uses the browser language. Manual DE/EN selection is stored in the browser and used by the root redirect.
- The gallery image is linked to its original file and has a dedicated download link. Native right-click context menu remains enabled.
- Legal pages are clearly marked as incomplete templates. Do not publish them as final legal texts.
