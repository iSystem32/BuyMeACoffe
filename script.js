// IMPORTANT: REPLACE WITH YOUR STRIPE PUBLISHABLE KEY
// Do not commit this key to version control.
const stripe = Stripe('YOUR_STRIPE_PUBLISHABLE_KEY');

const checkoutButton = document.getElementById('checkout-button');

checkoutButton.addEventListener('click', () => {
  const priceId = 'price_1RjMmtLmGiZ375KhF6o3yiBG';

  stripe.redirectToCheckout({
    lineItems: [{
      price: priceId,
      quantity: 1
    }],
    mode: 'payment',
    successUrl: `${window.location.origin}/success.html`,
    cancelUrl: `${window.location.origin}/cancel.html`,
  });
});
