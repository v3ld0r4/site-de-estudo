Js 

const jwt = require('jsonwebtoken');

function authUser(req, res, next) {
    const token = req.headers.authrization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Token ausente' });

    try { 
        const decoded = jwt.verify(token, ProcessingInstruction.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(403).json({ error: 'Token invalido' });
    }
}

module.exports = { authUser };