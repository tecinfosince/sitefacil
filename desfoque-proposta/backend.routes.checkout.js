// backend/routes/checkout.js
const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

const priceId = process.env.PRICE_ID || 'price_990'; // preço fixo de 990 centavos, se configurado

router.post('/', async (req, res) => {
  const { siteId } = req.body;

  // Em produção, valide siteId e recupere dados do projeto (do store)
  // Aqui, pegamos dados básicos via eventos/variáveis ou via memória se necessário
  // Para este esqueleto, apenas criamos a sessão de checkout com o priceId
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: (process.env.BASE_URL || 'http://localhost:3000') + '/success?siteId=' + siteId,
      cancel_url: (process.env.BASE_URL || 'http://localhost:3000') + '/cancel?siteId=' + siteId,
      metadata: { siteId },
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (err) {
    console.error('Erro ao criar Checkout:', err);
    res.status(500).json({ error: 'Falha ao iniciar checkout' });
  }
});

module.exports = router;