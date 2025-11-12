const API_URL = 'http://localhost:8081/api';

document.addEventListener('DOMContentLoaded', () => {

  const formRetirada = document.getElementById('formRetirada');
  const msgRetirada = document.getElementById('mensagemRetirada');
  const formDevolucao = document.getElementById('formDevolucao');
  const msgDevolucao = document.getElementById('mensagemDevolucao');

  // --- Lógica de Retirada ---
  if (formRetirada) {
    formRetirada.addEventListener('submit', async (event) => {
      event.preventDefault();
      msgRetirada.textContent = '';
      msgRetirada.className = 'mensagem';

      const aluno_ra = document.getElementById('aluno_ra').value;
      const livro_isbn = document.getElementById('livro_isbn_retirada').value;

      try {
        const response = await fetch(`${API_URL}/totem/retirar`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ aluno_ra, livro_isbn }),
        });
        const resultado = await response.json();

        if (response.ok) {
          msgRetirada.textContent = resultado.message;
          msgRetirada.className = 'mensagem sucesso';
          formRetirada.reset();
        } else {
          msgRetirada.textContent = `Erro: ${resultado.error}`;
          msgRetirada.className = 'mensagem erro';
        }
      } catch (err) {
        msgRetirada.textContent = 'Erro de conexão com o servidor.';
        msgRetirada.className = 'mensagem erro';
      }
    });
  }

  // --- Lógica de Devolução ---
  if (formDevolucao) {
    formDevolucao.addEventListener('submit', async (event) => {
      event.preventDefault();
      msgDevolucao.textContent = '';
      msgDevolucao.className = 'mensagem';
      
      const livro_isbn = document.getElementById('livro_isbn_devolucao').value;

      try {
        const response = await fetch(`${API_URL}/totem/devolver`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ livro_isbn }),
        });
        const resultado = await response.json();

        if (response.ok) {
          msgDevolucao.textContent = resultado.message;
          msgDevolucao.className = 'mensagem sucesso';
          formDevolucao.reset();
        } else {
          msgDevolucao.textContent = `Erro: ${resultado.error}`;
          msgDevolucao.className = 'mensagem erro';
        }
      } catch (err) {
        msgDevolucao.textContent = 'Erro de conexão com o servidor.';
        msgDevolucao.className = 'mensagem erro';
      }
    });
  }
});