# Salthera

Responsive two-page site for Salthera warm salt therapy bags (plain HTML, CSS, JS, no build step).

```
index.html        Home (hero, product, how it works, pricing, about, FAQ, contact)
preorder.html     Pre-order page (bag picker, order summary, details form)
src/css/          styles.css
src/js/           config.js (edit me), main.js, preorder.js
assets/images/    Site photos (swap freely)
assets/video/     Put explainer.mp4 here
```

## Publish on GitHub Pages
1. Create a repo and push everything in this folder to `main`.
2. **Settings > Pages > Deploy from a branch > main / (root)**.
3. Live at `https://<username>.github.io/<repo>/`.

## Before launch
- `src/js/config.js`: set your email, optional WhatsApp number, and optional Formspree URL. With no form URL, orders open the customer's email app (or WhatsApp) with the order filled in.
- Price: one product at PKR 1,000. To change it, edit `data-price` in `preorder.html` and the `PKR 1,000` text in `index.html` and `preorder.html`.
- Logo: `assets/images/logo.png` (dark), `logo-light.png` (footer), `logo-mark.png` (favicon).
- Video: replace the `.video` block in `index.html` (see comment). About image: replace the `.ph` block.
- Replace `[bracketed]` text and `hello@salthera.example`.
- Photos: confirm you have the right to use every image in `assets/images/`.
