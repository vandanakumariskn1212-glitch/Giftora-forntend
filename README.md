# Giftora

Giftora is a React storefront for personalized gifts. It includes product browsing and search, category and occasion filters, product details, a persistent cart and wishlist, gift personalization, checkout, order history, and contact/about pages.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Add Razorpay **test** API credentials to `.env`:

   ```text
   RAZORPAY_KEY_ID=rzp_test_...
   RAZORPAY_KEY_SECRET=...
   PAYMENT_SERVER_PORT=4242
   PAYMENT_SERVER_HOST=127.0.0.1
   FRONTEND_ORIGIN=http://localhost:5173
   ```

4. In one terminal run `npm run server`.
5. In another terminal run `npm run dev` and open the local Vite URL.

The online checkout uses Razorpay Checkout. The server creates the payment order using server-side product prices and verifies the Razorpay signature and captured payment status before the storefront records the order. Card/UPI details are handled by Razorpay Checkout and are not collected by Giftora.

Use test keys while developing. For real payments, replace them with keys from your Razorpay account and deploy the payment server over HTTPS. Never put `RAZORPAY_KEY_SECRET` in a `VITE_*` variable or send it to the browser. Set `FRONTEND_ORIGIN` to the deployed storefront origin.

Cart, wishlist, contact inquiries, and the storefront's order history are stored in the current browser's local storage. This starter storefront does not include customer accounts or a shared production order database.

## Checks

- `npm run build`
- `npm run lint`
