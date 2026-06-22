require("dotenv").config();

const express = require("express");
const cors = require("cors");

if (!process.env.STRIPE_API_KEY) {
  console.error(
    "Missing STRIPE_API_KEY. Copy server/.env.example to server/.env and set your Stripe secret key."
  );
  process.exit(1);
}

const app = express();
const stripe = require("stripe")(process.env.STRIPE_API_KEY);

app.use(cors());
app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  const { items } = req.body; // Array of items (each with id, name, price, and quantity)

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "items must be a non-empty array" });
  }

  const ids = items.map((item) => item.id).join(",");

  try {
    const session = await stripe.checkout.sessions.create({
      // payment_method_types is optional in recent Stripe API versions;
      // Stripe dynamically enables methods configured in the Dashboard.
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
      mode: "payment", // 'payment' for one-time payments, 'subscription' for recurring
      success_url: `${process.env.FRONTEND_BASE_URL}/success?invoiceIds=${ids}`,
      cancel_url: `${process.env.FRONTEND_BASE_URL}/cancel`,
    });

    // Test card number: 4000 0035 6000 0008

    // Return url so the client can redirect directly (redirectToCheckout is deprecated)
    res.json({ id: session.id, url: session.url });
  } catch (err) {
    console.error("Checkout session error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
