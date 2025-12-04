const express = require('express');
const router = express.Router();
const db = require('../database/connection.js');

//  Cadastro de Aluno
router.post('/cadastro', async (req, res) => {
  try {
    const { nome, email, ra } = req.body;
    if (!nome || !email || !ra) throw new Error('Todos os campos são obrigatórios.');

    const alunoId = await new Promise((resolve, reject) => {
      const sql = 'INSERT INTO Alunos (nome, email, ra) VALUES (?, ?, ?)';
      db.run(sql, [nome, email, ra], function (err) {
        if (err) {
          if (err.message.includes('UNIQUE') || err.message.includes('Duplicate')) {
            reject(new Error('Email ou RA já cadastrado.'));
          } else {
            reject(new Error('Erro interno ao cadastrar aluno.'));
          }
        } else {
          resolve(this.lastID);
        }
      });
    });

    res.status(201).json({ message: 'Aluno cadastrado com sucesso!', alunoId });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


router.get('/livros-disponiveis', async (req, res) => {
  try {
    const livros = await new Promise((resolve, reject) => {

      const sql = 'SELECT * FROM Livros WHERE disponivel = 1 OR disponivel = "true"';
      db.query(sql, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    res.status(200).json(livros);
  } catch (error) {
    console.error('Erro ao buscar livros:', error.message);
    res.status(500).json({ error: 'Erro ao buscar livros disponíveis.' });
  }
});

router.get('/pontuacao/:ra', async (req, res) => {
  try {
    const { ra } = req.params;

    const aluno = await db.get('SELECT aluno_id, nome FROM Alunos WHERE ra = ?', [ra]);
    if (!aluno) throw new Error('Aluno não encontrado.');

  
    const dataLimite = new Date();
    dataLimite.setMonth(dataLimite.getMonth() - 6);
    const dataString = dataLimite.toISOString(); 


    const resultado = await db.get(
      `SELECT COUNT(*) as total 
       FROM Emprestimos 
       WHERE aluno_id = ? 
       AND data_devolucao IS NOT NULL 
       AND data_devolucao >= ?`, 
      [aluno.aluno_id, dataString]
    );

    const livrosLidos = resultado ? resultado.total : 0;

    let classificacao = 'Leitor Iniciante';
    if (livrosLidos > 20) {
      classificacao = 'Leitor Extremo';
    } else if (livrosLidos >= 11) {
      classificacao = 'Leitor Ativo';
    } else if (livrosLidos >= 6) {
      classificacao = 'Leitor Regular';
    } else {
      classificacao = 'Leitor Iniciante';
    }

    res.status(200).json({
      nome: aluno.nome,
      livrosLidos: livrosLidos,
      classificacao: classificacao,
      periodo: 'Últimos 6 meses'
    });

  } catch (error) {
    console.error('Erro ao calcular pontuação:', error.message);
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;