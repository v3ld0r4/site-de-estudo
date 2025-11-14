Js

const bcrypt = require('bcrypt');

async function hashPassword(senha) {
    const asltRounds = 10;
    return await bcrypt.hash(senha, saltRounds);
}

module.exports = hashPassword;