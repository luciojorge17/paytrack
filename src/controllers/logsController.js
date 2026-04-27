const logsService = require('../services/logsService');

async function list(req, res) {
  try {
    const { limite, status_resposta } = req.query;
    const logs = await logsService.listLogs({ limite, status_resposta });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
}

async function getById(req, res) {
  try {
    const { id } = req.params;
    const log = await logsService.getById(id);
    
    if (!log) {
      return res.status(404).json({ mensagem: 'Log não encontrado' });
    }

    res.json(log);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
}

module.exports = { list, getById };
