const express = require('express');
const router = express.Router();
const db = require('../database/connection.js');


const dbGet = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(new Error(err.message));
      else resolve(row);
    });
  });
};


const dbRun = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(new Error(err.message));
      else resolve(this); 
    });
  });
};

router.post('/retirar', async (req, res) => {
  try {
    const { aluno_ra, livro_isbn } = req.body;
    if (!aluno_ra || !livro_isbn) {
      throw new Error('RA do aluno e ISBN do livro são obrigatórios.');
    }


    const aluno = await dbGet('SELECT aluno_id FROM Alunos WHERE ra = ?', [aluno_ra]);
    if (!aluno) throw new Error('Aluno não encontrado.');

 
    const livro = await dbGet('SELECT livro_id, disponivel FROM Livros WHERE isbn = ?', [livro_isbn]);
    if (!livro) throw new Error('Livro não encontrado.');

  
    if (!livro.disponivel) {
      throw new Error('Livro não está disponível para retirada.');
    }


    await dbRun('UPDATE Livros SET disponivel = FALSE WHERE livro_id = ?', [livro.livro_id]);
    
  
    const dataRetirada = new Date().toISOString(); 
    await dbRun(
      'INSERT INTO Emprestimos (aluno_id, livro_id, data_retirada) VALUES (?, ?, ?)',
      [aluno.aluno_id, livro.livro_id, dataRetirada]
    );

    res.status(200).json({ message: 'Retirada registrada com sucesso!' });

  } catch (error) {
    console.error('Erro na retirada:', error.message);
    res.status(400).json({ error: error.message }); 
  }
});


router.post('/devolver', async (req, res) => {
  try {
    const { livro_isbn } = req.body;
    if (!livro_isbn) {
      throw new Error('ISBN do livro é obrigatório.');
    }


    const livro = await dbGet('SELECT livro_id, disponivel FROM Livros WHERE isbn = ?', [livro_isbn]);
    if (!livro) throw new Error('Livro não encontrado.');


    if (livro.disponivel) {
      throw new Error('Este livro não consta como emprestado.');
    }


    const emprestimo = await dbGet(
      'SELECT emprestimo_id FROM Emprestimos WHERE livro_id = ? AND data_devolucao IS NULL',
      [livro.livro_id]
    );
    if (!emprestimo) {
      throw new Error('Erro: Livro está indisponível, mas não há empréstimo ativo.');
    }

    await dbRun('UPDATE Livros SET disponivel = TRUE WHERE livro_id = ?', [livro.livro_id]);
    
 
    const dataDevolucao = new Date().toISOString();
    await dbRun(
      'UPDATE Emprestimos SET data_devolucao = ? WHERE emprestimo_id = ?',
      [dataDevolucao, emprestimo.emprestimo_id]
    );

    res.status(200).json({ message: 'Devolução registrada com sucesso!' });

  } catch (error) {
    console.error('Erro na devolução:', error.message);
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;