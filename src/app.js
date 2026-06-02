const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const produtoRoutes = require('./routes/produtoRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');
const loginRoutes = require('./routes/loginRoutes');

app.use('/produtos', produtoRoutes);
app.use('/usuarios', usuarioRoutes);
app.use('/pedidos', pedidoRoutes);
app.use('/login', loginRoutes);

module.exports = app;