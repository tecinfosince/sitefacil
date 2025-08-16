// backend/index.js
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT || 3000;

// Rotas
const createSiteRouter = require('./routes/create-site');
const checkoutRouter = require('./routes/checkout');
const webhookRouter = require('./routes/webhook');

// Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Endpoints
app.use('/create-site', createSiteRouter);
app.use('/checkout', checkoutRouter);
app.use('/webhook', webhookRouter);

// Servidor
app.listen(port, () => {
  console.log(`Servidor backend rodando na porta ${port}`);
});