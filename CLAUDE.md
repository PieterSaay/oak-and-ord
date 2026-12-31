# Oak & Ord

Online furniture shop front: product grid, category filter, wishlist and cart. It is a front end only, with sample products and no checkout.

## Stack
- React 18, JavaScript (JSX), Vite, Tailwind CSS 3, framer-motion
- Products are a fixed list in `src/data/products.js`. Images load from Unsplash.

## Commands
- `npm install`: once per clone
- `npm run dev`, `npm run build`, `npm run preview`
- There are no automated tests or linting yet.

## Rules
- Cart and wishlist state lives in `src/App.jsx` and is passed down as props.
- Use the `oak-*` colours from `tailwind.config.js` instead of new colour values.

## Deployment
Every push builds the site on GitHub. A push to `main` also publishes it to GitHub Pages. `base` in `vite.config.js` must match the repo name (`/oak-and-ord/`).

## Gotchas
- The cart and wishlist are only in memory, so a refresh clears them.
- The Checkout button does nothing yet.
- Prices are shown in dollars.

## Current focus
Not set. Last work (2026-06-19): first version of the shop.
