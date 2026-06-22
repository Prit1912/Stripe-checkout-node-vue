require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Stripe = require("stripe");

const app = express();

// Stripe SDK v22+ requires an API key at construction time; initialize lazily
// so the process can boot and /health works even before .env is configured.
let stripe;
function getStripe() {
  if (!stripe) {
    if (!process.env.STRIPE_API_KEY) {
      throw new Error(
        "STRIPE_API_KEY is not set. Add it to server/.env before creating checkout sessions."
      );
    }
    stripe = new Stripe(process.env.STRIPE_API_KEY);
  }
  return stripe;
}

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/create-checkout-session", async (req, res) => {
  const { items } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "items must be a non-empty array" });
  }

  const ids = items.map((item) => item.id).join(",");

  try {
    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: items.map((item) => ({
        price_data: {
          currency: "inr",
          product_data: {
            name: item.name,
          },
          unit_amount: item.price, // Amount in smallest currency unit (paise for INR)
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      // create a success page and handle post-payment work there
      success_url: `${process.env.FRONTEND_BASE_URL}/success?invoiceIds=${ids}`,
      cancel_url: `${process.env.FRONTEND_BASE_URL}/cancel`,
    });

    // test card number - 4000 0035 6000 0008

    // Return both id (legacy) and url (preferred redirect target for modern Stripe.js)
    res.json({ id: session.id, url: session.url });
  } catch (err) {
    console.error("Checkout session creation failed:", err.message);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
