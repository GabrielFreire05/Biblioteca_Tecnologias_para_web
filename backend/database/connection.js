const sqlite3 = require('sqlite3').verbose();
const DB_PATH = './database/biblioteca.db';

// Cria e abre a conexão com o banco de dados
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Erro ao abrir o banco de dados:', err.message);
  } else {
    console.log(`Conectado ao banco de dados em "${DB_PATH}".`);
    
    db.serialize(() => {
      console.log('Verificando ou criando tabelas...');

      db.run(`
        CREATE TABLE IF NOT EXISTS Alunos (
          aluno_id INTEGER PRIMARY KEY AUTOINCREMENT,
          nome TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          ra TEXT UNIQUE NOT NULL
        );
      `, (err) => {
        if (err) console.error('Erro tabela Alunos:', err.message);
        else console.log("Tabela 'Alunos' OK.");
      });

      db.run(`
        CREATE TABLE IF NOT EXISTS Livros (
          livro_id INTEGER PRIMARY KEY AUTOINCREMENT,
          titulo TEXT NOT NULL,
          autor TEXT,
          isbn TEXT UNIQUE,
          disponivel BOOLEAN DEFAULT TRUE
        );
      `, (err) => {
        if (err) console.error('Erro tabela Livros:', err.message);
        else console.log("Tabela 'Livros' OK.");
      });

      db.run(`
        CREATE TABLE IF NOT EXISTS Emprestimos (
          emprestimo_id INTEGER PRIMARY KEY AUTOINCREMENT,
          aluno_id INTEGER NOT NULL,
          livro_id INTEGER NOT NULL,
          data_retirada TEXT NOT NULL,
          data_devolucao TEXT,
          FOREIGN KEY (aluno_id) REFERENCES Alunos(aluno_id),
          FOREIGN KEY (livro_id) REFERENCES Livros(livro_id)
        );
      `, (err) => {
        if (err) console.error('Erro tabela Emprestimos:', err.message);
        else console.log("Tabela 'Emprestimos' OK.");
      });

    });
  }
});


module.exports = db;