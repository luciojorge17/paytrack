const { getDb } = require('../config/db');

async function create(log) {
  const db = await getDb();
  const { status_http_requisicao, resposta_requisicao, status_http_resposta, resposta_aplicacao } = log;
  return db.run(`
    INSERT INTO logs_sincronizacao (
      status_http_requisicao,
      resposta_requisicao,
      status_http_resposta,
      resposta_aplicacao,
      criado_em
    ) VALUES (?, ?, ?, ?, datetime('now'))
  `, [
    status_http_requisicao,
    JSON.stringify(resposta_requisicao),
    status_http_resposta,
    JSON.stringify(resposta_aplicacao)
  ]);
}

async function findAll(filtros) {
  const db = await getDb();
  const { limite, status_resposta } = filtros;

  let query = 'SELECT id, status_http_requisicao, status_http_resposta, criado_em FROM logs_sincronizacao';
  let params = [];

  if (status_resposta) {
    query += ' WHERE status_http_resposta = ?';
    params.push(parseInt(status_resposta, 10));
  }

  query += ' ORDER BY criado_em DESC';

  if (limite) {
    query += ' LIMIT ?';
    params.push(parseInt(limite, 10));
  }

  return db.all(query, params);
}

async function findById(id) {
  const db = await getDb();
  return db.get('SELECT * FROM logs_sincronizacao WHERE id = ?', [id]);
}

module.exports = { create, findAll, findById };
