# All For You WMS – Financial Planning Calculator Website

A responsive, static website with three browser-based financial calculators:
- Retirement and savings projection
- Monthly budget and debt payoff estimate
- Investment growth and goal projection

## Files
- `index.html` – page structure and calculator forms
- `styles.css` – responsive layout and visual design
- `script.js` – calculation logic and interactions

## Run locally
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. Try each calculator and change the sample values.

No Node.js, database, account system, API key, or build process is required.

## Publish to allforyouwms.com
1. Download a backup of the existing website before replacing or changing anything.
2. Confirm with the domain owner where the site is hosted and whether this should replace the homepage or be added as a separate page.
3. Upload `index.html`, `styles.css`, and `script.js` to the agreed web directory using the hosting file manager or FTP.
4. If publishing as the homepage, upload into the site's document root only after confirming the existing site can be replaced. If publishing as a separate page, upload into a new folder and open that folder URL.
5. Test on desktop and mobile, and confirm the domain's HTTPS certificate is active.

## Calculation assumptions
- Retirement and investment projections use a constant annual return converted to a monthly rate, with monthly contributions assumed at month-end.
- Debt payoff uses monthly interest accrual and a fixed monthly payment. It reports when the payment does not exceed estimated monthly interest.
- Values are estimates, not guarantees or individualized financial advice. The page includes a disclaimer.

## Before client handover
Confirm currency, country-specific formatting, exact calculation assumptions, brand assets, hosting access, and whether the client wants any additional features such as inflation, tax, fees, printable reports, or downloadable plans.
