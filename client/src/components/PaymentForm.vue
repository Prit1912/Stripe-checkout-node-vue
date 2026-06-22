<template>
  <div class="payment-form">
    <h2>Checkout</h2>
    <ul>
      <li v-for="item in items" :key="item.id">
        {{ item.name }} - ₹{{ (item.price / 100).toFixed(2) }} x
        {{ item.quantity }}
      </li>
    </ul>
    <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
    <button :disabled="loading" @click="checkout">
      {{ loading ? "Redirecting..." : "Checkout" }}
    </button>
  </div>
</template>

<script>
export default {
  name: "PaymentForm",
  data() {
    return {
      loading: false,
      errorMessage: "",
      items: [
        // Example products (price in smallest currency unit, e.g. paise for INR)
        { id: 1, name: "Product 1", price: 5000, quantity: 1 },
        { id: 2, name: "Product 2", price: 2000, quantity: 2 },
      ],
    };
  },
  methods: {
    async checkout() {
      this.loading = true;
      this.errorMessage = "";

      try {
        const response = await fetch(
          `${process.env.VUE_APP_BACKEND_BASE_URL}/create-checkout-session`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              items: this.items,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to create checkout session");
        }

        // Prefer the hosted Checkout URL from the session (modern Stripe approach).
        // redirectToCheckout({ sessionId }) is deprecated in newer @stripe/stripe-js versions.
        if (data.url) {
          window.location.href = data.url;
          return;
        }

        throw new Error("Checkout session URL missing from server response");
      } catch (err) {
        console.error("Checkout failed", err);
        this.errorMessage = err.message || "Checkout failed";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style>
.payment-form {
  max-width: 400px;
  margin: auto;
}

.error-message {
  color: red;
}

.success-message {
  color: green;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
