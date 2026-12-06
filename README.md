# Number Selection starter website

A responsive, static VIP/fancy mobile number catalogue with search, category/network filters, price sorting and WhatsApp enquiry links.

## Quick start
1. Open `data.js` in a text editor.
2. Replace the sample numbers with numbers you are authorised to offer.
3. Keep each entry in this format:

```js
{ number: "9876543210", network: "Airtel", category: "VIP Premium", price: 4999, available: true, featured: true }
```

4. Upload all files (`index.html`, `styles.css`, `app.js`, `data.js`) to a GitHub repository.
5. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. GitHub Pages will provide a public website URL after deployment.

## WhatsApp
The site is configured for `+91 78670 33033`. To change it, replace `917867033033` in `index.html` and `app.js` with the new number in international format, without `+` or spaces.

## Important catalogue management note
This starter uses a static `data.js` file. Add, edit or remove public listings in that file and republish the site. This is the safest simple free starting point and ensures every visitor sees the same catalogue.

There is no secure online admin dashboard or shared database in this starter. Browser-only storage would not update the public catalogue for other visitors. A shared admin dashboard requires connecting a database service (for example, a free-tier hosted database) and setting up access rules.

## Before publishing
- Replace all sample listings with your real inventory.
- Verify number availability, network, price and applicable transfer/activation terms before confirming an enquiry.
- Add your business name, policies and contact details as needed.
- Do not publish customer or personally identifying information.
