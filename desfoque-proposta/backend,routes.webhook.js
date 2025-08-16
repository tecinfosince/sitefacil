// backend/routes/webhook.js  
const express = require('express');  
const router = express.Router();  
const Stripe = require('stripe');  
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);  

const generateSite = require('../generator/generateSite');  

router.post('/', express.json({ type: 'application/json' }), async (req, res) => {  
  const sig = req.headers['stripe-signature'];  
  let event;  

  try {  
    event = stripe.webhooks.constructEvent(req.rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);  
  } catch (err) {  
    console.log('Webhook signature verification failed.', err.message);  
    return res.status(400).send