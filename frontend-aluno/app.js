
const API_URL = 'http://localhost:8081/api';


document.addEventListener('DOMContentLoaded', () => {
  
  const formCadastro = document.getElementById('formCadastroAluno');
  const mensagemDiv = document.getElementById('mensagem');
  
  
  if (formCadastro) {
    
    formCadastro.addEventListener('submit', async (event) => {
      event.preventDefault(); 
      
      mensagemDiv.textContent = '';
      mensagemDiv.className = ''; 

      const nome = document.getElementById('nome').value;
      const email = document.getElementById('email').value;
      const ra = document.getElementById('ra').value;

      const dadosAluno = { nome, email, ra };

      
      try {
        
        const response = await fetch(`${API_URL}/aluno/cadastro`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json', 
          },
          body: JSON.stringify(dadosAluno), 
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