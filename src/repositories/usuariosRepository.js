const { getDb } = require('../config/db');

async function findByEmail(email) {
  const db = await getDb();
  return db.get('SELECT * FROM usuarios WHERE email = ?', [email]);
}

async function create(usuario) {
  const db = await getDb();
  const { nome, email, idade } = usuario;
  return db.run(
    'INSERT INTO usuarios (nome, email, idade, atualizado_em) VALUES (?, ?, ?, CURRENT_TIMESTAMP)',
    [nome, email, idade]
  );
}

async function update(usuario) {
  const db = await getDb();
  const { nome, email, idade } = usuario;
  return db.run(
    'UPDATE usuarios SET nome = ?, idade = ?, atualizado_em = CURRENT_TIMESTAMP WHERE email = ?',
    [nome, idade, email]
  );
}

async function findAll(offset = 0, limit = 150) {
  const db = await getDb();
  return db.all('SELECT * FROM usuarios ORDER BY nome ASC LIMIT ? OFFSET ?', [limit, offset]);
}

async function countAll() {
  const db = await getDb();
  const result = await db.get('SELECT COUNT(*) as total FROM usuarios');
  return result.total;
}

module.exports = { findByEmail, create, update, findAll, countAll };
