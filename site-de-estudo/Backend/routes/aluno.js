const express = require('express');
const { authUser } = require('../middleware/auth');
const { listarNotas } = require('../controllers/alunoController');

const router = express.Router();

router.get('/notas', authUser, listarNotas);

module.exports = router;