const db = require('../config/database');

const Usuario = {

    listar(callback) {
        db.query('SELECT * FROM usuarios', callback);
    },

    buscarEmail(email, callback) {
        db.query(
            'SELECT * FROM usuarios WHERE email = ?',
            [email],
            callback
        );
    },

    cadastrar(usuario, callback) {
        db.query(
            'INSERT INTO usuarios SET ?',
            usuario,
            callback
        );
    }

};

module.exports = Usuario;