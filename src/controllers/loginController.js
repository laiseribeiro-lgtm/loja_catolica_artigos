const Usuario = require('../models/usuarioModel');

exports.login = (req, res) => {

    const { email, senha } = req.body;

    Usuario.buscarEmail(email, (erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        if (resultado.length === 0) {
            return res.status(401).json({
                mensagem: 'Usuário não encontrado'
            });
        }

        const usuario = resultado[0];

        if (usuario.senha !== senha) {
            return res.status(401).json({
                mensagem: 'Senha incorreta'
            });
        }

        res.status(200).json({
            mensagem: 'Login realizado com sucesso',
            usuario
        });

    });

};