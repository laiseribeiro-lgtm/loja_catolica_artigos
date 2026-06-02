const db = require('../config/database');

const Produto = {

    listar(callback) {
        db.query('SELECT * FROM produtos', callback);
    },

    buscarPorId(id, callback) {
        db.query(
            'SELECT * FROM produtos WHERE id = ?',
            [id],
            callback
        );
    },

    cadastrar(produto, callback) {
        db.query(
            'INSERT INTO produtos SET ?',
            produto,
            callback
        );
    }

};

module.exports = Produto;