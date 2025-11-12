const express = require('express');
const router = express.Router();
const db = require('../database/connection.js');


router.post('/cadastro', async (req, res) => {

  try {
    const { nome, email, ra } = req.body;

    // Validação
    if (!nome || !email || !ra) {

      throw new Error('Todos os campos são obrigatórios.');
    }

    const alunoId = await new Promise((resolve, reject) => {
      const sql = 'INSERT INTO Alunos (nome, email, ra) VALUES (?, ?, ?)';
      
      db.run(sql, [nome, email, ra], function (err) {
        if (err) {

          if (err.message.includes('UNIQUE')) {

            reject(new Error('Email ou RA já cadastrado.'));
          } else {

            reject(new Error('Erro interno ao cadastrar aluno.'));
          }
        } else {
          resolve(this.lastID);
        }
      });
    });

    console.log(`Aluno cadastrado com ID: ${alunoId}`);
    res.status(201).json({
      message: 'Aluno cadastrado com sucesso!',
      alunoId: alunoId
    });

  } catch (error) {
    console.error('Erro no cadastro de aluno:', error.message);

    if (error.message.includes('obrigatórios') || error.message.includes('cadastrado')) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Erro interno no servidor.' });
    }
  }
});

module.exports = router;