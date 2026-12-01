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
<<<<<<< HEAD
1. Push this folder to a new GitHub repo.
2. Repo **Settings > Pages > Deploy from a branch > main / (root)**.
3. Your site goes live at `https://hk8028844.github.io/salthera/`.
=======
1. Create a repo and push everything in this folder to `main`.
2. **Settings > Pages > Deploy from a branch > main / (root)**.
3. Live at `https://<username>.github.io/<repo>/`.
>>>>>>> 191d1c2 (New structure and themes)

## Before launch
- `src/js/config.js`: set your email, optional WhatsApp number, and optional Formspree URL. With no form URL, orders open the customer's email app (or WhatsApp) with the order filled in.
- Prices: edit `data-price` on each `.prod` in `preorder.html`, plus the price text on the cards in `index.html` and `preorder.html`.
- Video: replace the `.video` block in `index.html` (see comment). About image: replace the `.ph` block.
- Replace `[bracketed]` text and `hello@salthera.example`.
- Photos: confirm you have the right to use every image in `assets/images/`.
