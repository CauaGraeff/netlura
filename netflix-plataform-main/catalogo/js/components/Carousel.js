// Importa a função para criar cards do arquivo Card.js
import { createCard } from "./Card.js";

// Função para criar um carrossel de filmes/séries
export function createCarousel(category) {
  // Recebe um objeto category com título e itens
  // Cria a seção principal do slider
  const section = document.createElement("div");
  section.className = "slider-section"; // Classe CSS

  // Header for Title and Indicators
  const header = document.createElement("div"); // Cria o cabeçalho
  header.className = "slider-header"; // Classe CSS

  const title = document.createElement("h2"); // Cria o título
  title.className = "slider-title"; // Classe CSS
  title.innerText = category.title; // Define o texto do título

  const indicators = document.createElement("div"); // Cria os indicadores
  indicators.className = "slider-indicators"; // Classe CSS

  header.appendChild(title); // Adiciona título ao header
  header.appendChild(indicators); // Adiciona indicadores ao header
  section.appendChild(header); // Adiciona header à seção

  const row = document.createElement("div"); // Cria a linha de filmes
  row.className = "movie-row"; // Classe CSS

  // Para cada item na categoria, cria um card e adiciona à linha
  category.items.forEach((item) => {
    const card = createCard(item); // Cria o card usando a função importada
    row.appendChild(card); // Adiciona o card à linha
  });

  section.appendChild(row); // Adiciona a linha à seção
  return section; // Retorna a seção criada
}
