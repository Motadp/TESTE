// Seleciona o botão com a classe "button"
const btn = document.querySelector(".button");

// Verifica se o botão existe na página
if (btn) {

  // Adiciona um ouvinte de evento para o movimento do mouse sobre o botão
  btn.addEventListener("mousemove", function (e) {
    try {
      // Pega as dimensões e posição do botão na tela
      const rect = btn.getBoundingClientRect();

      // Calcula a posição do mouse relativa ao botão
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Define as variáveis CSS --eixoX e --eixoY dinamicamente
      btn.style.setProperty('--eixoX', `${x}px`);
      btn.style.setProperty('--eixoY', `${y}px`);
    } catch (error) {
      // Mostra erro no console caso algo dê errado
      console.error("Erro ao calcular posição do mouse:", error);
    }
  });

} else {
  // Exibe um erro se o botão não for encontrado
  console.error("Botão não encontrado.");
}