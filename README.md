# Jan Webb portfolio (janwebb.uk)

Static site built with Eleventy, hosted on Cloudflare Pages, edited through Pages CMS.

## Adding a project (Jan's day-to-day)
1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open this repository, then **Projects, Add an entry**.
3. Fill in the title, category, year, short description and upload a square cover image. Add more square images under "More images".
4. Save. The site rebuilds automatically, usually within a minute or two.

"Position on the home page" sets the order (1 = first). Tick "Hide from the site" to keep a draft.
"Site settings" edits her name, intro, about text, email, LinkedIn and accent colour.

## The mock entries
The ten projects named "Mock ..." and the `mock-*.svg` images in `src/assets/uploads` are placeholders. Delete them in the admin once the real work is in.

## Cloudflare Pages build settings
- Build command: `npm run build`
- Build output directory: `_site`

## Working locally
```
npm install
npm start
```
