# Northstar Mini Shop — Task

A small practice shop built with HTML, CSS, and vanilla JavaScript. This project uses the **shop with a working cart** option.

## Features
- Renders six products dynamically from JavaScript objects.
- Add products to the cart by product ID.
- Increase/decrease quantities and remove products.
- Shows item count, subtotal, and total.
- Checkout preview modal with an order summary.
- Handles an empty cart and removing the final item.
- Does not collect payment or card details.

## How totals are calculated
Product prices are stored as numbers in the `products` array. The cart is a `Map` keyed by each product's unique ID. `getCartTotals()` loops through cart entries, adds each quantity to the item count, and adds `product.price * quantity` to the subtotal. Since this demo has no shipping or tax charge, the displayed total equals the subtotal. Prices are formatted as USD only when displayed using `Intl.NumberFormat`.

## Run locally
Open `index.html` in a browser. No build tools are required.

## Publish with GitHub Pages
1. Create a public GitHub repository and upload `index.html`, `style.css`, `script.js`, and `README.md`.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Copy the live URL shown in the Pages section after deployment.

## Demo note
All product names and prices are fictional. Checkout is only a preview; no payment is processed.
