const sincronizacaoService = require('../services/sincronizacaoService');

async function sync(req, res) {
  try {
    const { status, data } = await sincronizacaoService.sync();
    res.status(status).json(data);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
}

module.exports = { sync };
