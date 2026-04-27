require('dotenv').config();
const express = require('express');
const sincronizacaoRota = require('./routes/sincronizacao');
const logsRota = require('./routes/logs');
const usuariosRota = require('./routes/usuarios');
const { getDb } = require('./config/db');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use('/sincronizar', sincronizacaoRota);
app.use('/logs-sincronizacao', logsRota);
app.use('/usuarios', usuariosRota);

async function run() {
  try {
    await getDb();
    app.listen(port, () => {
      console.log(`Servidor rodando em: http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Erro ao iniciar servidor:', error);
  }
}

run();
