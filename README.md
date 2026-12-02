# Jan Webb portfolio (janwebb.uk)

Static site built with Eleventy, hosted on Cloudflare Pages, edited through Pages CMS.

## Adding a project (Jan's day-to-day)
1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open this repository, then **Projects, Add an entry**.
3. Fill in the title, client, disciplines, short description and upload a square cover image. Add more square images under "More images".
4. Save. The site rebuilds automatically, usually within a minute or two.

"Position on the home page" sets the order (1 = first). Tick "Hide from the site" to keep a draft.
"Site settings" edits her name, intro, about text, email, LinkedIn and accent colour.

## Cloudflare build settings (Workers static assets)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (reads `wrangler.jsonc`, which serves `_site`)

## Working locally
```
npm install
npm start
```
