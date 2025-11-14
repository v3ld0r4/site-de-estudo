const db = require('../config/db');

async function criarTarefa(req, res) {
  const { aula_id, titulo, tipo, prazo } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO tarefas (aula_id, titulo, tipo, prazo) VALUES ($1, $2, $3, $4) RETURNING *',
      [aula_id, titulo, tipo, prazo]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao criar tarefa' });
  }
}

module.exports = { criarTarefa };