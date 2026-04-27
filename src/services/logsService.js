const logsRepository = require('../repositories/logsRepository');

async function listLogs(filters) {
  return logsRepository.findAll(filters);
}

async function getById(id) {
  const log = await logsRepository.findById(id);
  
  if (!log) return null;

  return {
    ...log,
    resposta_requisicao: JSON.parse(log.resposta_requisicao || '{}'),
    resposta_aplicacao: JSON.parse(log.resposta_aplicacao || '{}')
  };
}

module.exports = { listLogs, getById };
