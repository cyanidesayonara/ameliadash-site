# ameliadash.com

Personal portfolio site for Amelia Dash, Product Marketing & GTM Strategist.

Plain HTML/CSS/JS with no build step, hosted on Cloudflare Pages. Pushing to `main`
publishes the site automatically.

## Making changes

The easiest way is to ask Claude (Claude Code on claude.ai, connected to this
repository), for example:

- "Change my phone number on the contact page to …"
- "Add a new project called … with this text and this image"
- "Make the headings on the home page a bit smaller"

`CLAUDE.md` describes how the site is organised so Claude can find its way around.

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploying (one-time setup)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repo.
2. Framework preset: **None**. Build command: *(leave empty)*. Build output directory: `/`.
3. After the first deploy, add the custom domain `ameliadash.com` (and `www.ameliadash.com`)
   under the project's **Custom domains** tab and follow the DNS instructions.
   Only the website records change; the Google Workspace email records (MX/TXT) stay as they are.
