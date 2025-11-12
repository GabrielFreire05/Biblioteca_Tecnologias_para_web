const express = require('express');
const cors = require('cors');


const db = require('./database/connection.js');
const alunoRoutes = require('./routes/alunoRoutes.js');
const biblioRoutes = require('./routes/biblioRoutes.js');
const totemRoutes = require('./routes/totemRoutes.js');

// Inicia o aplicativo Express
const app = express();
const PORT = 8081;

app.use(cors()); 
app.use(express.json()); 

// Rotas Principais
app.use('/api/aluno', alunoRoutes);       //Rota para alunos
app.use('/api/bibliotecario', biblioRoutes); // Rota para bibliotecários


app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});