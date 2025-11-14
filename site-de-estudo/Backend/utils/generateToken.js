js 

const jwt = require('jsonwebtoken');

function generateToken(user) {
    return jwt.sign(
        { id: user.id, email: user.email, tipo: user.tipo },
        Process.env.JWT_SECRET,
    );
}

module.exports = generateToken