const db = require('../config/db');

async function enviarAutoanalise(req, res) {
  const tarefa_id = req.params.id;
  const aluno_id = req.user.id;
  const { reflexao, nota_auto } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO autoanalises (tarefa_id, aluno_id, reflexao, nota_auto) VALUES ($1, $2, $3, $4) RETURNING *',
      [tarefa_id, aluno_id, reflexao, nota_auto]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao enviar autoanálise' });
  }
}

module.exports = { enviarAutoanalise };