// A URL da API é a mesma
const API_URL = 'http://localhost:8081/api';

document.addEventListener('DOMContentLoaded', () => {
  

  const formCadastro = document.getElementById('formCadastroLivro');
  const mensagemDiv = document.getElementById('mensagem');
  

  if (formCadastro) {
    
    formCadastro.addEventListener('submit', async (event) => {
      event.preventDefault(); 
      
      mensagemDiv.textContent = '';
      mensagemDiv.className = '';


      const titulo = document.getElementById('titulo').value;
      const autor = document.getElementById('autor').value;
      const isbn = document.getElementById('isbn').value;

      const dadosLivro = { titulo, autor, isbn };

      try {

        const response = await fetch(`${API_URL}/bibliotecario/cadastro-livro`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dadosLivro),
        });

        const resultado = await response.json();

        if (response.ok) {

          mensagemDiv.textContent = resultado.message;
          mensagemDiv.className = 'sucesso';
          formCadastro.reset(); 
        } else {

          mensagemDiv.textContent = `Erro: ${resultado.error}`;
          mensagemDiv.className = 'erro';
        }

      } catch (error) {

        console.error('Erro de rede:', error);
        mensagemDiv.textContent = 'Erro ao conectar com o servidor. Tente novamente.';
        mensagemDiv.className = 'erro';
      }
    });
  } 
  

});