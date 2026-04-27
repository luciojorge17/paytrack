const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');

async function getDb() {
  const db = await open({
    filename: './database.sqlite',
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      email TEXT UNIQUE,
      idade INTEGER,
      atualizado_em DATETIME
    );

    CREATE TABLE IF NOT EXISTS logs_sincronizacao (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      status_http_requisicao INTEGER,
      resposta_requisicao TEXT,
      status_http_resposta INTEGER,
      resposta_aplicacao TEXT,
      criado_em DATETIME
    );
  `);

  return db;
}

module.exports = { getDb };
