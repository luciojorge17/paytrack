const usuariosRepository = require('../repositories/usuariosRepository');

async function listUsers(page = 1, limit = 150) {
  const offset = (page - 1) * limit;
  
  const [usuarios, total_registros] = await Promise.all([
    usuariosRepository.findAll(offset, limit),
    usuariosRepository.countAll()
  ]);

  const total_paginas = Math.ceil(total_registros / limit);

  return {
    usuarios,
    total_registros,
    total_paginas,
    pagina_atual: parseInt(page, 10),
    limite: parseInt(limit, 10)
  };
}

module.exports = { listUsers };
