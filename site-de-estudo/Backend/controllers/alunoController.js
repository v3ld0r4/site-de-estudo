const db = require('../config/db');

async function listarNotas(req, res) {
  const aluno_id = req.user.id;

  try {
    const result = await db.query(`
      SELECT 
        t.id AS tarefa_id,
        t.titulo,
        r.nota,
        a.reflexao,
        a.nota_auto
      FROM tarefas t
      LEFT JOIN respostas r ON r.tarefa_id = t.id AND r.aluno_id = $1
      LEFT JOIN autoanalises a ON a.tarefa_id = t.id AND a.aluno_id = $1
      WHERE r.aluno_id = $1
      ORDER BY t.id DESC
    `, [aluno_id]);

    res.json(result.rows);
  } catch (err) {
    console.error('Erro ao buscar notas:', err);
    res.status(500).json({ error: 'Erro ao buscar histórico de notas' });
  }
}

module.exports = { listarNotas };