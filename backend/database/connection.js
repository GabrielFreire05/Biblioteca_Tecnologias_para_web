const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'gateway01.us-east-1.prod.aws.tidbcloud.com',
  port: 4000,
  user: '4SZVS89grdSxsZy.root',
  password: 'OYOaCpGHuaJ15bks', 
  database: 'test',
  ssl: {
    rejectUnauthorized: false
  }
});

// Conecta ao banco
connection.connect((err) => {
  if (err) {
    console.error('❌ Erro ao conectar no MySQL (TiDB):', err.message);
    return;
  }
  console.log('✅ Conectado ao MySQL na Nuvem com sucesso!');
  criarTabelas();
});

connection.run = function(sql, params = [], callback) {
  if (typeof params === 'function') {
    callback = params;
    params = [];
  }

  return new Promise((resolve, reject) => {
    this.query(sql, params, function(err, results) {
      if (err) {
        if (callback) callback(err); 
        return reject(err);          
      }
      
      const context = { lastID: results.insertId, changes: results.affectedRows };
      
      if (callback) callback.call(context, null, results); 
      resolve(context); 
    });
  });
};

connection.get = function(sql, params = [], callback) {
  if (typeof params === 'function') {
    callback = params;
    params = [];
  }

  return new Promise((resolve, reject) => {
    this.query(sql, params, function(err, results) {
      if (err) {
        if (callback) callback(err);
        return reject(err);
      }
      
      const row = results ? results[0] : undefined;
      
      if (callback) callback(null, row);
      resolve(row);
    });
  });
};

function criarTabelas() {
  console.log('Verificando estrutura das tabelas no TiDB...');

  const tabelas = [
    `CREATE TABLE IF NOT EXISTS Alunos (
      aluno_id INT PRIMARY KEY AUTO_INCREMENT,
      nome VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      ra VARCHAR(255) UNIQUE NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS Livros (
      livro_id INT PRIMARY KEY AUTO_INCREMENT,
      titulo VARCHAR(255) NOT NULL,
      autor VARCHAR(255),
      isbn VARCHAR(255) UNIQUE,
      disponivel BOOLEAN DEFAULT TRUE
    )`,
    `CREATE TABLE IF NOT EXISTS Emprestimos (
      emprestimo_id INT PRIMARY KEY AUTO_INCREMENT,
      aluno_id INT NOT NULL,
      livro_id INT NOT NULL,
      data_retirada VARCHAR(255) NOT NULL,
      data_devolucao VARCHAR(255),
      FOREIGN KEY (aluno_id) REFERENCES Alunos(aluno_id),
      FOREIGN KEY (livro_id) REFERENCES Livros(livro_id)
    )`
  ];

  tabelas.forEach(sql => {
    connection.query(sql, (err) => {
      if (err) console.error('Erro ao criar/verificar tabela:', err.message);
    });
  });
  
  console.log('Verificação de tabelas concluída.');
}

module.exports = connection;