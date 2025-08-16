// backend/routes/create-site.js
const express = require('express');
const router = express.Router();
const crypto = require('crypto');

// Em memória simples para mapear siteId para dados do projeto
const projects = {};

router.post('/', (req, res) => {
  const { title, description, color, features } = req.body;

  // gerando um siteId único
  const siteId = crypto.randomBytes(6).toString('hex');

  // salvar dados temporariamente
  projects[siteId] = {
    title,
    description,
    color,
    features,
    createdAt: Date.now(),
  };

  // Retorna siteId para o frontend iniciar checkout
  res.json({ siteId, message: 'Site criado. Inicie o checkout.' });
});

// Exporta apenas o router
module.exports = router;