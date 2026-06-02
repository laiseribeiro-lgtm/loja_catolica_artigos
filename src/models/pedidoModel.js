const db = require('../config/database');

const Pedido = {

    listar(callback) {
        db.query(
            'SELECT * FROM pedidos',
            callback
        );
    },

    cadastrar(pedido, callback) {
        db.query(
            'INSERT INTO pedidos SET ?',
            pedido,
            callback
        );
    }

};

module.exports = Pedido;