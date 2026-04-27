# Desafio Técnico - Analista de Integrações (Paytrack)

Esta aplicação Node.js simula a sincronização de dados de usuários do RH, consumindo a API `randomuser.me`, processando os resultados e persistindo os dados em um banco local SQLite.

## 🛠️ Tecnologias
- Node.js
- Express
- SQLite (sqlite / sqlite3)
- Fetch API (nativo do Node)

## ⚙️ Estrutura de Pastas e Arquivos

- `src/server.js` - Arquivo principal para inicialização do Express.
- `src/config/db.js` - Gerenciamento e inicialização do SQLite.
- `src/routes/` - Definição das rotas da API.
- `src/controllers/` - Lógica de recepção de requisições e resposta (HTTP).
- `src/services/` - Lógica de negócio e orquestração.
- `src/repositories/` - Abstração do acesso ao banco de dados.

## ▶️ Como Executar

1. Instale as dependências na pasta do projeto:
\`\`\`bash
npm install
\`\`\`

2. Configure as variáveis de ambiente:
Crie um arquivo `.env` na raiz do projeto (ou copie o `.env.example`):
\`\`\`env
PORT=3000
\`\`\`

3. Execute a aplicação (Produção com PM2):
\`\`\`bash
npm start
\`\`\`

Para parar a aplicação:
\`\`\`bash
npm stop
\`\`\`

Para ver os logs do PM2:
\`\`\`bash
npm run logs
\`\`\`

Para desenvolvimento (com recarregamento automático):
\`\`\`bash
npm run dev
\`\`\`

4. O servidor será inicializado na porta definida (padrão 3000):
http://localhost:3000

## 🔗 Rotas da API

### `POST /sincronizar`
Integra com a API externa, processa maiores de 18 anos e faz UPSERT dos usuários.

**Exemplo de resposta:**
\`\`\`json
{
  "total_processados": 150,
  "inseridos": {
    "quantidade": 100,
    "itens": [...]
  },
  "atualizados": {
    "quantidade": 0,
    "itens": [...]
  },
  "ignorados": {
    "quantidade": 50,
    "itens": [...]
  }
}
\`\`\`

### `GET /logs-sincronizacao`
Lista o histórico de sincronizações realizadas (apenas campos básicos).

**Parâmetros (Query Params):**
- `limite` (number) - Ex: `/logs-sincronizacao?limite=5`
- `status_resposta` (number) - Ex: `/logs-sincronizacao?status_resposta=200`

### `GET /logs-sincronizacao/:id`
Exibe os detalhes completos de um log específico, incluindo os JSONs de resposta da API e da aplicação.

### `GET /usuarios`
Lista todos os usuários persistidos no banco de dados com suporte a paginação.

**Parâmetros (Query Params):**
- `pagina` (number, default: 1) - Ex: `/usuarios?pagina=2`
- `limite` (number, default: 150) - Ex: `/usuarios?limite=20`

**Resposta:**
\`\`\`json
{
  "usuarios": [...],
  "total_registros": 100,
  "total_paginas": 1,
  "pagina_atual": 1,
  "limite": 150
}
\`\`\`

---

## 📮 Postman
O arquivo `paytrack_collection.json` na raiz do projeto pode ser importado diretamente no Postman para testar todos os endpoints.
