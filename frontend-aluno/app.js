const API_URL = 'http://localhost:8081/api';

document.addEventListener('DOMContentLoaded', () => {
  
  const formCadastro = document.getElementById('formCadastroAluno');
  const formPontuacao = document.getElementById('formPontuacao');
  const listaLivrosDiv = document.getElementById('lista-livros');
  const mensagemDiv = document.getElementById('mensagem');

  // Função Auxiliar para Exibir Mensagens
  const exibirMensagem = (texto, tipo) => {
    if (!mensagemDiv) return;
    mensagemDiv.textContent = texto;
    mensagemDiv.className = tipo;
    setTimeout(() => {
      mensagemDiv.textContent = '';
      mensagemDiv.className = '';
    }, 5000);
  };

  //Lógica de Cadastro de Aluno
  if (formCadastro) {
    formCadastro.addEventListener('submit', async (event) => {
      event.preventDefault(); 
      
      const nome = document.getElementById('nome').value;
      const email = document.getElementById('email').value;
      const ra = document.getElementById('ra').value;

      try {
        const response = await fetch(`${API_URL}/aluno/cadastro`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nome, email, ra }), 
        });

        const resultado = await response.json(); 

        if (response.ok) {
          exibirMensagem(resultado.message, 'sucesso');
          formCadastro.reset(); 
        } else {
          exibirMensagem(`Erro: ${resultado.error}`, 'erro');
        }
      } catch (error) {
        console.error(error);
        exibirMensagem('Erro ao conectar com o servidor.', 'erro');
      }
    });
  } 

  //Lógica de Consulta de Livros
  if (listaLivrosDiv) {
    const carregarLivros = async () => {
      try {
        const response = await fetch(`${API_URL}/aluno/livros-disponiveis`);
        const livros = await response.json();

        listaLivrosDiv.innerHTML = ''; 

        if (livros.length === 0) {
          listaLivrosDiv.innerHTML = '<p style="text-align:center">Nenhum livro disponível no momento.</p>';
          return;
        }

        livros.forEach(livro => {
          const div = document.createElement('div');
          div.className = 'livro-item';
          div.innerHTML = `
            <strong>${livro.titulo}</strong><br>
            <small>Autor: ${livro.autor}</small><br>
            <small style="color: #666;">ISBN: ${livro.isbn}</small>
          `;
          listaLivrosDiv.appendChild(div);
        });

      } catch (error) {
        listaLivrosDiv.innerHTML = '<p style="color:red; text-align:center">Erro ao carregar livros.</p>';
      }
    };
    carregarLivros();
  }

  //Lógica de Pontuação
  if (formPontuacao) {
    formPontuacao.addEventListener('submit', async (event) => {
      event.preventDefault();
      
      const ra = document.getElementById('ra_consulta').value;
      const resultadoBox = document.getElementById('resultado-pontuacao');
      
      // Esconde resultado anterior
      resultadoBox.style.display = 'none';
      mensagemDiv.textContent = '';

      try {
        const response = await fetch(`${API_URL}/aluno/pontuacao/${ra}`);
        const dados = await response.json();

        if (response.ok) {
          document.getElementById('nome-aluno').textContent = dados.nome;
          document.getElementById('qtd-livros').textContent = dados.livrosLidos;
          document.getElementById('classificacao-texto').textContent = dados.classificacao;
          
          resultadoBox.style.display = 'block'; // Mostra o box
        } else {
          exibirMensagem(dados.error || 'Erro ao buscar pontuação.', 'erro');
        }
      } catch (error) {
        exibirMensagem('Erro de conexão.', 'erro');
      }
    });
  }
});