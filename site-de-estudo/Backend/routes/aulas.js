const express = require('express');
const { authUser } = require('../middleware/auth');
const { criarAula, listarAulas, buscarAulaPorId } = require('../controllers/aulaController');

const router = express.Router();

router.get('/', authUser, listarAulas);
router.post('/criar', authUser, criarAula);
router.get('/:id', authUser, buscarAulaPorId);

module.exports = router;