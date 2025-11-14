const express = require('express');
const { authUser } = require('../middleware/auth');
const { criarTarefa, listarPorAula } = require('../controllers/tarefaController');
const { responderTarefa } = require('../controllers/respostaController');
const { enviarAutoanalise } = require('../controllers/autoanaliseController');

const router = express.Router();

router.post('/criar', authUser, criarTarefa);
router.get('/aula/:id', authUser, listarPorAula);
router.post('/responder/:id', authUser, responderTarefa);
router.post('/autoanalise/:id', authUser, enviarAutoanalise);

module.exports = router;