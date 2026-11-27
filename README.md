# Medhusse Staffing Solutions Pvt Ltd: website

A static, single-page website (plain HTML, CSS and JavaScript, no build step) for hosting on GitHub Pages.

```
index.html              page content
assets/css/style.css    styles
assets/js/main.js       mobile menu, email links, contact form
assets/img/             logo.svg (header), logo-light.svg (footer), favicon.svg
.nojekyll               tells GitHub Pages to serve files as-is
CNAME                   custom domain (medhusse.com) for GitHub Pages
```

## Before going live: fill in these placeholders

| What | Where |
|---|---|
| Phone number | `tel:+910000000000` and `+91 00000 00000` in `index.html` |
| Address / city | `City, State, India` in `index.html` |
| Contact form endpoint | `YOUR_FORM_ID` in `index.html` (see below) |

Search for `TODO` to find them all.

### Contact form

GitHub Pages cannot run server code, so the form uses [Formspree](https://formspree.io) (free tier available):

1. Sign up at formspree.io and create a form.
2. Copy the form ID (the part after `/f/` in the endpoint URL).
3. Replace `YOUR_FORM_ID` in `index.html`.

Until this is done, submitting the form opens the visitor's email app with the message pre-filled.

## Preview locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

and visit http://localhost:8000.

## Publish on GitHub Pages

1. Create a new, empty repository on GitHub (e.g. `medhusse-website`).
2. Push this repository (it is already initialised, on branch `master`):
   ```bash
   git remote add origin https://github.com/<your-username>/medhusse-website.git
   git push -u origin master
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, choose `master` and `/ (root)`, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/medhusse-website/`.

## Custom domain: medhusse.com

The `CNAME` file in this repository already tells GitHub Pages to serve the site at `medhusse.com`.

1. **Verify the domain with GitHub first** (prevents someone else from claiming it on their own Pages site):
   GitHub profile → **Settings → Pages → Add a domain** → enter `medhusse.com`, then add the TXT record GitHub shows you at your registrar and click **Verify**.
2. **Add DNS records at your domain registrar** (GoDaddy, Hostinger, etc.):

   | Type | Host / Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `<your-username>.github.io` |

   Remove any other A, AAAA or CNAME records for `@` and `www` (e.g. the registrar's "parked" page). Do **not** touch MX records if the domain is used for email.
   The AAAA (IPv6) records are optional but recommended.
3. In the repository: **Settings → Pages → Custom domain** should show `medhusse.com` (from the `CNAME` file). If not, enter it and save.
4. DNS changes can take from a few minutes up to 24 hours. Once GitHub shows the DNS check as successful, tick **Enforce HTTPS**.
5. The site will then be live at <https://medhusse.com>, and `www.medhusse.com` will redirect to it.

Check these values against GitHub's current guide before adding them:
<https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site>
