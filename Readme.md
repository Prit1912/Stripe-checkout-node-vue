# Stripe checkout integration

Node/Express backend + Vue 3 frontend for Stripe Checkout sessions.

## Requirements

- Node.js 18 or newer
- Stripe account (secret key for server, publishable key optional for client)

## Steps to run project

### server

1. Go to `server` folder
2. Add a `.env` file (see variables below) with valid values
3. Run `npm i` and `npm run dev`

Server env variables:

| Variable | Description |
| --- | --- |
| `STRIPE_API_KEY` | Stripe secret key (`sk_test_…`) |
| `FRONTEND_BASE_URL` | Frontend origin, e.g. `http://localhost:8080` |
| `PORT` | Optional; defaults to `3000` |

### client

1. Go to `client` folder
2. Add a `.env` file (see variables below) with valid values
3. Run `npm i` and `npm run serve`

Client env variables:

| Variable | Description |
| --- | --- |
| `VUE_APP_BACKEND_BASE_URL` | Backend origin, e.g. `http://localhost:3000` |
| `VUE_APP_STRIPE_API_KEY` | Optional; only needed if using Stripe.js directly on the client |

## Notes

- Checkout redirects via the session `url` returned by the API (Stripe's older `redirectToCheckout` client helper is deprecated).
- Test card: `4000 0035 6000 0008`
