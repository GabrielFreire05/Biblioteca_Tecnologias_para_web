const express = require('express');
const router = express.Router();
const db = require('../database/connection.js');

router.post('/cadastro-livro', async (req, res) => {

  try {
    const { titulo, autor, isbn } = req.body;

    if (!titulo) {
      throw new Error('O título é obrigatório.');
    }

    const livroId = await new Promise((resolve, reject) => {
      const sql = 'INSERT INTO Livros (titulo, autor, isbn) VALUES (?, ?, ?)';
      
      db.run(sql, [titulo, autor, isbn], function (err) {
        if (err) {
          // Verifica erro de duplicidade tanto no SQLite ('UNIQUE') quanto no MySQL ('Duplicate')
          if (err.message.includes('UNIQUE') || err.message.includes('Duplicate')) {
            reject(new Error('ISBN já cadastrado.'));
          } else {
            console.error(err); // Log do erro real
            reject(new Error('Erro interno ao cadastrar livro.'));
          }
        } else {
          resolve(this.lastID);
        }
      });
    });

    console.log(`Livro cadastrado com ID: ${livroId}`);
    res.status(201).json({
      message: 'Livro cadastrado com sucesso!',
      livroId: livroId
    });

  } catch (error) {

    console.error('Erro no cadastro de livro:', error.message);
    
    if (error.message.includes('obrigatório') || error.message.includes('cadastrado')) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Erro interno no servidor.' });
    }
  }
});

module.exports = router;