const usuariosRepository = require('../repositories/usuariosRepository');
const logsRepository = require('../repositories/logsRepository');

async function sync() {
  let statusApi = 500;
  let respostaApi = {};
  let statusApp = 500;
  let respostaApp = {};

  const itens_inseridos = [];
  const itens_atualizados = [];
  const itens_ignorados = [];

  try {
    const resposta = await fetch('https://randomuser.me/api/?results=150');
    statusApi = resposta.status;
    const dados = await resposta.json();
    respostaApi = dados;

    if (!resposta.ok) {
      throw new Error('Falha ao consumir API externa');
    }

    const usuarios = dados.results || [];
    
    for (const u of usuarios) {
      const nome = `${u.name.first} ${u.name.last}`;
      const email = u.email;
      const idade = u.dob.age;

      if (idade < 18) {
        itens_ignorados.push({ nome, email, idade, motivo: 'Menor de 18 anos' });
        continue;
      }

      const userExistente = await usuariosRepository.findByEmail(email);
      
      if (userExistente) {
        await usuariosRepository.update({ nome, email, idade });
        itens_atualizados.push({ nome, email, idade });
      } else {
        await usuariosRepository.create({ nome, email, idade });
        itens_inseridos.push({ nome, email, idade });
      }
    }

    statusApp = 200;
    respostaApp = {
      total_processados: usuarios.length,
      inseridos: {
        quantidade: itens_inseridos.length,
        itens: itens_inseridos
      },
      atualizados: {
        quantidade: itens_atualizados.length,
        itens: itens_atualizados
      },
      ignorados: {
        quantidade: itens_ignorados.length,
        itens: itens_ignorados
      }
    };

  } catch (error) {
    statusApp = 500;
    respostaApp = { erro: error.message };
  } finally {
    await logsRepository.create({
      status_http_requisicao: statusApi,
      resposta_requisicao: respostaApi,
      status_http_resposta: statusApp,
      resposta_aplicacao: respostaApp
    });
  }

  return { status: statusApp, data: respostaApp };
}

module.exports = { sync };
