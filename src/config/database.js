const mysql = require('mysql2');

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'senai2025',
    database: 'loja_religiosa'
});

conexao.connect((erro) => {
    if (erro) {
        console.error('Erro ao conectar:', erro);
        return;
    }

    console.log('Banco conectado com sucesso!');
});

module.exports = conexao;