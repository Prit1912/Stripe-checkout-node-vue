# Stripe checkout integration

Node/Express backend + Vue 3 frontend for Stripe Checkout.

## Requirements

- Node.js 18+
- Stripe account (secret key on server, publishable key on client)

## Steps to run project

### Server

1. Go to the `server` folder
2. Create a `.env` file (see variables below) and set valid values
3. Run `npm i` and `npm run dev`

**Server env variables:**

```env
STRIPE_API_KEY=sk_test_...
FRONTEND_BASE_URL=http://localhost:8080
PORT=3000
```

### Client

1. Go to the `client` folder
2. Create a `.env` file (see variables below) and set valid values
3. Run `npm i` and `npm run serve`

**Client env variables:**

```env
VUE_APP_STRIPE_API_KEY=pk_test_...
VUE_APP_BACKEND_BASE_URL=http://localhost:3000
```

## Notes

- Test card: `4000 0035 6000 0008`
- The backend returns a Checkout Session `url`; the client redirects with `window.location.href` (preferred over deprecated `redirectToCheckout`)
- Unused packages (`axios`, `vue-stripe-js`, `@stripe/connect-js`) were removed during the dependency upgrade
