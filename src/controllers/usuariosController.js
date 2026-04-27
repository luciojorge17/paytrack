const usuariosService = require('../services/usuariosService');

async function list(req, res) {
  try {
    const { pagina = 1, limite = 150 } = req.query;
    const resultado = await usuariosService.listUsers(pagina, limite);
    res.json(resultado);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
}

module.exports = { list };
