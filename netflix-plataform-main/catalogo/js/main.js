// Importa os dados das categorias do arquivo data.js
import { categories } from "./data.js";
// Importa a função para criar carrosséis do componente Carousel.js
import { createCarousel } from "./components/Carousel.js";

// Adiciona um listener para quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", () => {
  // Função executada após o carregamento do DOM
  // Recupera o nome do perfil ativo do localStorage
  const nomePerfil = localStorage.getItem("perfilAtivoNome");
  // Recupera a imagem do perfil ativo do localStorage
  const imagemPerfil = localStorage.getItem("perfilAtivoImagem");

  // Se ambos existem, atualiza a interface
  if (nomePerfil && imagemPerfil) {
    // Seleciona o link do perfil
    const kidsLink = document.querySelector(".kids-link");
    // Seleciona o ícone do perfil
    const profileIcon = document.querySelector(".profile-icon");

    // Atualiza o texto do link com o nome do perfil
    if (kidsLink) kidsLink.textContent = nomePerfil;
    // Atualiza a src da imagem do perfil
    if (profileIcon) profileIcon.src = imagemPerfil;
  }

  // Seleciona o container principal onde os carrosséis serão inseridos
  const container = document.getElementById("main-content");

  // Se o container existe, cria os carrosséis para cada categoria
  if (container) {
    // Para cada categoria, cria um carrossel e adiciona ao container
    categories.forEach((category) => {
      // Cria o carrossel usando a função importada
      const carousel = createCarousel(category);
      // Adiciona o carrossel ao container
      container.appendChild(carousel);
    });
  }
}); // Fim do listener
