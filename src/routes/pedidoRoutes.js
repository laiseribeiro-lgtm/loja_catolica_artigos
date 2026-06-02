const express = require('express');
const router = express.Router();

const pedidoController = require('../controllers/pedidoController');

router.get('/', pedidoController.listar);
router.post('/', pedidoController.cadastrar);

module.exports = router;