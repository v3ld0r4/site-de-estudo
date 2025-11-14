mkdir estudafacil-backend && cd estudafacil-backend
npm init -y

# Dependências principais
npm install express pg bcrypt jsonwebtoken dotenv cors

# Dependências de desenvolvimento
npm install --save-dev nodemon


📁 Estrutura de Pastas
estudafacil-backend/
├── controllers/       # Lógica das rotas
├── models/            # Acesso ao banco de dados
├── routes/            # Definição das rotas
├── middleware/        # Autenticação e validações
├── config/            # Conexão com banco e variáveis
├── utils/             # Funções auxiliares
├── app.js             # Configuração do Express
└── server.js          # Inicialização do servidor
