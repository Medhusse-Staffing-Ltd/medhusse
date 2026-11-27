# Medhusse Staffing Solutions Pvt Ltd: website

A static, single-page website (plain HTML, CSS and JavaScript, no build step) for hosting on GitHub Pages.

```
index.html              page content
assets/css/style.css    styles
assets/js/main.js       mobile menu, email links, contact form
assets/img/favicon.svg  logo / favicon
.nojekyll               tells GitHub Pages to serve files as-is
```

## Before going live: fill in these placeholders

| What | Where |
|---|---|
| Company email | `CONTACT_EMAIL` in `assets/js/main.js` **and** the `contact@yourdomain.com` text in `index.html` |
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

1. Create a new repository on GitHub (e.g. `medhusse-website`).
2. Push these files:
   ```bash
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/medhusse-website.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/medhusse-website/`.

### Custom domain (optional)

If you own a domain (e.g. `medhusse.com`):

1. In **Settings → Pages → Custom domain**, enter the domain and save (GitHub creates a `CNAME` file).
2. At your domain registrar, add DNS records as described in GitHub's guide: <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site>.
3. Tick **Enforce HTTPS** once the certificate is issued.
