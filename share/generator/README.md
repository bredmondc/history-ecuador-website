# Link preview images

When someone shares a page, apps such as WhatsApp and Facebook read the preview tags in its `<head>` and show the image they point to.

## Add a preview for a new article

1. Add an entry to `cards.json`. `slug` becomes the image name, `url` is the page's full public address, `type` is `article`, `title` and `line` appear on the image, and `description` appears under it in the preview. The top strip shows the site name; `header` replaces it, as on the home page, where the name is already the title.
2. Run `npm install --no-save playwright && npx playwright install chromium` once, then `node share/generator/make.js <slug>`. It needs internet access for the fonts.
3. Paste the printed tags into the article's `<head>`, replacing any canonical link already there.
4. Commit `cards.json`, the new image in `share/` and the page. Do not commit `node_modules`.

Apps keep old previews for some time. If you change an image that is already live, give it a new `slug` so they fetch it again.

## Credits

The drawing is the side view of Ecuador already used in the lesson's "The land" section. No photos or outside artwork are used. The fonts, Libre Caslon Text and Source Sans 3, are under the SIL Open Font License.
