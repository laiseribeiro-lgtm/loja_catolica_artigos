const Pedido = require('../models/pedidoModel');

exports.listar = (req, res) => {

    Pedido.listar((erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultado);

    });

};

exports.cadastrar = (req, res) => {

    const pedido = {
        usuario_id: req.body.usuario_id,
        produto_id: req.body.produto_id,
        quantidade: req.body.quantidade
    };

    Pedido.cadastrar(pedido, (erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        res.status(201).json({
            mensagem: 'Pedido realizado com sucesso'
        });

    });

};