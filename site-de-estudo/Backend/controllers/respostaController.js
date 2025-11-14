const db = require('../config/db');

async function responderTarefa(req, res) {
  const tarefa_id = req.params.id;
  const aluno_id = req.user.id;
  const { resposta } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO respostas (tarefa_id, aluno_id, resposta) VALUES ($1, $2, $3) RETURNING *',
      [tarefa_id, aluno_id, resposta]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao enviar resposta' });
  }
}

module.exports = { responderTarefa };