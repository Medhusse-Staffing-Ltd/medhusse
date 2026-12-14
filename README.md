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

## Hosting

The site is served by GitHub Pages from this repository:

| | |
|---|---|
| Repository | [Medhusse-Staffing-Ltd/medhusse](https://github.com/Medhusse-Staffing-Ltd/medhusse) (public) |
| Source | branch `main`, folder `/ (root)` |
| Live site | <https://medhusse.com> (`www.medhusse.com` redirects to it) |
| HTTPS | certificate issued by GitHub, **Enforce HTTPS** on |

### Publishing changes

Every push to `main` triggers a GitHub Pages build; the change is live within a minute or two.

```bash
git add -A
git commit -m "Describe the change"
git push origin main
```

Build status: repository **Actions** tab (workflow `pages-build-deployment`) or **Settings → Pages**.

### Custom domain: medhusse.com

The domain is registered at GoDaddy (nameservers `ns35`/`ns36.domaincontrol.com`). DNS records:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `medhusse-staffing-ltd.github.io` |

Notes:

- Keep GoDaddy **domain forwarding** and the **parked page** turned off: they override the A records with GoDaddy's own addresses (`3.33.130.190`, `15.197.148.33`).
- Do not delete or rename the `CNAME` file. It holds the custom domain; GitHub also rewrites it when the domain is changed under **Settings → Pages**.
- Do not touch MX/TXT records used for email (`contact@medhusse.com`).
- Optional IPv6: AAAA records for `@` pointing to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
- Still to do: verify `medhusse.com` for the organization (**Organization Settings → Pages → Add a domain**, then add the TXT record GitHub shows at GoDaddy). This stops anyone else from claiming the domain on their own Pages site.

Check DNS from a terminal:

```bash
dig +short A medhusse.com
dig +short CNAME www.medhusse.com
```

GitHub's guide: <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site>
