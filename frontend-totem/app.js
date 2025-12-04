const API_URL = 'http://localhost:8081/api';

document.addEventListener('DOMContentLoaded', () => {

  const formRetirada = document.getElementById('formRetirada');
  const msgRetirada = document.getElementById('mensagemRetirada');
  
  const formDevolucao = document.getElementById('formDevolucao');
  const msgDevolucao = document.getElementById('mensagemDevolucao');

  // Função para exibir feedback rápido no Totem
  const mostrarFeedback = (elementoMsg, texto, tipo) => {
    elementoMsg.textContent = texto;
    elementoMsg.className = `mensagem ${tipo}`;
    setTimeout(() => {
      elementoMsg.textContent = '';
      elementoMsg.className = 'mensagem';
    }, 4000);
  };

  //Lógica de Retirada 
  if (formRetirada) {
    formRetirada.addEventListener('submit', async (event) => {
      event.preventDefault();
      
      const aluno_ra = document.getElementById('aluno_ra').value;
      const livro_isbn = document.getElementById('livro_isbn_retirada').value;
      
      // Feedback visual
      const btn = formRetirada.querySelector('button');
      const btnTextoOriginal = btn.textContent;
      btn.textContent = 'Processando...';
      btn.disabled = true;

      try {
        const response = await fetch(`${API_URL}/totem/retirar`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ aluno_ra, livro_isbn }),
        });
        const resultado = await response.json();

        if (response.ok) {
          mostrarFeedback(msgRetirada, resultado.message, 'sucesso');
          formRetirada.reset();
        } else {
          mostrarFeedback(msgRetirada, `Erro: ${resultado.error}`, 'erro');
        }
      } catch (err) {
        mostrarFeedback(msgRetirada, 'Erro de conexão com o servidor.', 'erro');
      } finally {
        btn.textContent = btnTextoOriginal;
        btn.disabled = false;
      }
    });
  }

  //Lógica de Devolução
  if (formDevolucao) {
    formDevolucao.addEventListener('submit', async (event) => {
      event.preventDefault();
      
      const livro_isbn = document.getElementById('livro_isbn_devolucao').value;

      const btn = formDevolucao.querySelector('button');
      const btnTextoOriginal = btn.textContent;
      btn.textContent = 'Processando...';
      btn.disabled = true;

      try {
        const response = await fetch(`${API_URL}/totem/devolver`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ livro_isbn }),
        });
        const resultado = await response.json();

        if (response.ok) {
          mostrarFeedback(msgDevolucao, resultado.message, 'sucesso');
          formDevolucao.reset();
        } else {
          mostrarFeedback(msgDevolucao, `Erro: ${resultado.error}`, 'erro');
        }
      } catch (err) {
        mostrarFeedback(msgDevolucao, 'Erro de conexão com o servidor.', 'erro');
      } finally {
        btn.textContent = btnTextoOriginal;
        btn.disabled = false;
      }
    });
  }
});