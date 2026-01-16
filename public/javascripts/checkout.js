require('dotenv').config();
const stripe = Stripe(process.env.STRIPE_PUBLIC_KEY);

const elements = stripe.elements();
const card = elements.create('card');
card.mount('#card-element');

const form = document.getElementById('checkout-form');

form.addEventListener('submit', async function(e) {
    e.preventDefault();
    document.getElementById('pay-btn').disabled = true;

    const {token, error} = await stripe.createToken(card);

    if (error) {
        document.getElementById('payment-errors').classList.remove('d-none');
        document.getElementById('payment-errors').textContent = error.message;
        document.getElementById('pay-btn').disabled = false;
    } else {
        // insert the token into form
        const hiddenInput = document.createElement('input');
        hiddenInput.type = 'hidden';
        hiddenInput.name = 'stripeToken';
        hiddenInput.value = token.id;
        form.appendChild(hiddenInput);

        form.submit();
    }
});
