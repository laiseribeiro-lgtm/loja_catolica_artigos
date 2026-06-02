const express = require('express');
const router = express.Router();

const produtoController = require('../controllers/produtosController');

router.get('/', produtoController.listar);
router.post('/', produtoController.cadastrar);

module.exports = router;