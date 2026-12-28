# History of Ecuador website

Plain HTML and CSS with no build step. Cloudflare Pages publishes the `main` branch.

- `index.html`: the main lesson and the list of articles
- `articles/`: one file per article
- `templates/article.html`: the starting point for a new article
- `styles.css`: the design shared by every page

## Add an article

1. Copy `templates/article.html` to `articles/your-article-name.html`. Use lowercase words joined by hyphens. The file name becomes the address, so do not change it after you share the link.
2. Replace everything in `[BRACKETS]`. Give each section an `id` and list it in the contents. Number the references so that `[1]` links to `r1`, `[2]` to `r2`, and so on.
3. In `index.html`, find `<ul class="article-list">`, copy one `<li>`, and change its link, title and summary. Put the newest article first.
4. Make the preview image and tags for shared links by following `share/generator/README.md`.
5. Open a pull request, check the page, and merge it to publish.

An Instagram post can then link to `/articles/your-article-name`.
