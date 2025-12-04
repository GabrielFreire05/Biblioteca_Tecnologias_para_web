const API_URL = 'http://localhost:8081/api';

document.addEventListener('DOMContentLoaded', () => {

  const formCadastro = document.getElementById('formCadastroLivro');
  const mensagemDiv = document.getElementById('mensagem');

  if (formCadastro) {
    formCadastro.addEventListener('submit', async (event) => {
      event.preventDefault(); 
      
      const titulo = document.getElementById('titulo').value;
      const autor = document.getElementById('autor').value;
      const isbn = document.getElementById('isbn').value;

      try {
        const response = await fetch(`${API_URL}/bibliotecario/cadastro-livro`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ titulo, autor, isbn }),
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
        mensagemDiv.textContent = 'Erro ao conectar com o servidor.';
        mensagemDiv.className = 'erro';
      }
      
      setTimeout(() => {
        mensagemDiv.textContent = '';
        mensagemDiv.className = '';
      }, 5000);
    });
  } 
});