const Produto = require('../models/produtoModel');

exports.listar = (req, res) => {
    Produto.listar((erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultado);
    });
};

exports.cadastrar = (req, res) => {

    const produto = {
        nome: req.body.nome,
        descricao: req.body.descricao,
        preco: req.body.preco
    };

    Produto.cadastrar(produto, (erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso'
        });
    });
};