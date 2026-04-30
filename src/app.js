const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Rotas
app.use('/api/fornecedores', require('./routes/fornecedores'));
app.use('/api/produtos', require('./routes/produtos'));
app.use('/api/movimentacoes', require('./routes/movimentacoes'));

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    message: '📦 API - Sistema de Estoque e Almoxarifado',
    rotas: {
      fornecedores: '/api/fornecedores',
      produtos: '/api/produtos',
      movimentacoes: '/api/movimentacoes',
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
