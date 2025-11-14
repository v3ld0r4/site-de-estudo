-- Tabela de usuários
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  nome TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  senha TEXT NOT NULL,
  tipo TEXT CHECK (tipo IN ('aluno', 'professor')) NOT NULL
);

-- Tabela de aulas
CREATE TABLE aulas (
  id SERIAL PRIMARY KEY,
  titulo TEXT NOT NULL,
  descricao TEXT,
  professor_id INTEGER REFERENCES users(id)
);

-- Tabela de tarefas
CREATE TABLE tarefas (
  id SERIAL PRIMARY KEY,
  aula_id INTEGER REFERENCES aulas(id),
  titulo TEXT NOT NULL,
  tipo TEXT CHECK (tipo IN ('objetiva', 'dissertativa')) NOT NULL,
  prazo DATE
);

-- Tabela de respostas dos alunos
CREATE TABLE respostas (
  id SERIAL PRIMARY KEY,
  tarefa_id INTEGER REFERENCES tarefas(id),
  aluno_id INTEGER REFERENCES users(id),
  resposta TEXT,
  nota NUMERIC
);

-- Tabela de autoanálises
CREATE TABLE autoanalises (
  id SERIAL PRIMARY KEY,
  tarefa_id INTEGER REFERENCES tarefas(id),
  aluno_id INTEGER REFERENCES users(id),
  reflexao TEXT,
  nota_auto NUMERIC
);