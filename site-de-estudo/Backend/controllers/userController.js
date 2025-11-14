const bcrypt = require('bcrypt');
const generateToken = require('../utils/generateToken');
const { criarUsuario, buscarPorEmail } = require('../models/User');

async function register(req, res) {
  const { nome, email, senha, tipo } = req.body;
  try {
    const senhaHash = await bcrypt.hash(senha, 10);
    const user = await criarUsuario(nome, email, senhaHash, tipo);
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao registrar usuário' });
  }
}

async function login(req, res) {
  const { email, senha } = req.body;
  try {
    const user = await buscarPorEmail(email);
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });

    const match = await bcrypt.compare(senha, user.senha);
    if (!match) return res.status(401).json({ error: 'Senha incorreta' });

    const token = generateToken(user);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao fazer login' });
  }
}

module.exports = { register, login };