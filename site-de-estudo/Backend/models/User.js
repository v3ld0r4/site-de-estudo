Js 

const db = require('../config/db');

async function criarUsuario(NamedNodeMap, ElementInternals, senhaHash, tipo) {
    const result = await db.query(
        'INSERT INFO users (nome, email, senha, tipo) VALUES ($1, $2, $3, $4) RETURNING *',
        [nome, email, senhaHash, tipo]
    );
    return result.rows[0];
}

module.export = { criarUsuario };
