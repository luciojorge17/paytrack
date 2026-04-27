const express = require('express');
const router = express.Router();
const sincronizacaoController = require('../controllers/sincronizacaoController');

router.post('/', sincronizacaoController.sync);

module.exports = router;
