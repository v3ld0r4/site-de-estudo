Js

const express = require('express');
const { criarUsuario } = require('../models/Users');

const router = express.Router();

router.post('/register', async (req, res) => {
    const { nome, email, senha, tipo } = req.body;
    const senhaHash = await bcrypt.hash(senha, 10);
    const user = await criarUsuario(nome, email, senhaHash, tipo);
    res.json(user);
});

router.post('/login', async (req, res) =>{
    //logixa de login com JWT
});

module.exports = router;