const Usuario = require('../models/usuarioModel');

exports.listar = (req, res) => {

    Usuario.listar((erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultado);
    });

};

exports.cadastrar = (req, res) => {

    const usuario = {
        nome: req.body.nome,
        email: req.body.email,
        senha: req.body.senha
    };

    Usuario.cadastrar(usuario, (erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso'
        });

    });

};