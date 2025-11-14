const db = require('../config/db');

async function criarAula(req, res) {
  const { titulo, descricao } = req.body;
  const professor_id = req.user.id;
  try {
    const result = await db.query(
      'INSERT INTO aulas (titulo, descricao, professor_id) VALUES ($1, $2, $3) RETURNING *',
      [titulo, descricao, professor_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao criar aula' });
  }
}

async function listarAulas(req, res) {
  try {
    const result = await db.query('SELECT * FROM aulas');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao listar aulas' });
  }
}

module.exports = { criarAula, listarAulas };