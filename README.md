# Samson Q6 Cash On Delivery Funnel

Next.js + Tailwind CSS sales funnel for the Samson Q6 3-in-1 Dynamic Microphone Pack.

## Pages

- `/` Product landing page
- `/checkout` COD checkout page
- `/thank-you` Order confirmation page
- `/api/order` Secure server-side order submission route

## Order Flow

1. Customer clicks a CTA on the landing page.
2. The selected product, quantity, price per piece, delivery fee, and total price are passed to `/checkout`.
3. Customer enters name, phone, email, and exact location.
4. `/api/order` validates the request, creates an order ID, sets payment method to `Cash On Delivery`, and sets status to `New Order`.
5. The order is saved to Google Sheets.
6. A business order notification email is sent.
7. A customer order received email is sent.
8. The customer is redirected to `/thank-you`.

## Environment Setup

Copy `.env.example` to `.env.local` and fill these values:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
BUSINESS_EMAIL=edenmusicservice@gmail.com
EMAIL_FROM="Eden Music <edenmusicservice@gmail.com>"
BRAND_NAME=Eden Music

GOOGLE_SHEET_ID=
GOOGLE_SHEET_TAB_NAME=Samson Q6
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=edenmusicservice@gmail.com
SMTP_PASS=

EMAIL_SERVICE_API_KEY=

FRONTEND_URL=http://localhost:3000
```

## Google Sheet Setup

1. Create a Google Sheet.
2. Create a tab named `Samson Q6`.
3. Add this header row in row 1:

```text
Order ID | Date & Time | Customer Name | Phone Number | Email Address | Exact Location | Product Name | Quantity | Price Per Piece | Total Price | Payment Method | Order Status | Notes
```

4. Select the header row and choose `Data > Create a filter`.
5. For the `Order Status` column, choose `Data > Data validation`.
6. Add dropdown options:

```text
New Order
Order Confirmed
Order Ongoing
Delivered
Cancelled
```

7. Get the Google Sheet ID from the URL:

```text
https://docs.google.com/spreadsheets/d/[GOOGLE_SHEET_ID]/edit
```

8. In Google Cloud Console, create a project.
9. Enable `Google Sheets API` and `Google Drive API`.
10. Create a Service Account.
11. Create a JSON key and copy `client_email` and `private_key`.
12. Add those values to `.env.local`.
13. Share the Google Sheet with the service account `client_email` and give it Editor access.

## Gmail SMTP Setup

1. Enable 2-step verification on your Gmail account.
2. Create a Google App Password.
3. Use the app password as `SMTP_PASS`.
4. Use `smtp.gmail.com` for `SMTP_HOST`.
5. Use `465` for `SMTP_PORT`.
6. Set `SMTP_USER` to the Gmail address that sends the emails.

## Local Testing

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, place a test order, and confirm:

- A row appears in the `Samson Q6` Google Sheet tab.
- `edenmusicservice@gmail.com` receives the business notification.
- The customer email receives the order confirmation.
- The browser redirects to `/thank-you`.

If submission fails, the checkout page shows the backend error and does not redirect.

## Deploy on Vercel

1. Push the project to GitHub.
2. Import it into Vercel.
3. Add every `.env.local` value in Vercel Project Settings.
4. Set `NEXT_PUBLIC_SITE_URL` and `FRONTEND_URL` to your production domain.
5. Deploy.
6. Place a test order on the production URL.
