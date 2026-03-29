// Função para extrair o ID do vídeo do YouTube de uma URL
export function getYouTubeId(url) {
  // Recebe uma URL como parâmetro
  if (!url) return "7RUA0IOfar8"; // Se não há URL, retorna um ID padrão
  if (url.includes("v=")) {
    // Se a URL contém 'v=' (formato padrão)
    return url.split("v=")[1].split("&")[0]; // Divide e pega o ID
  }
  return url.split("/").pop(); // Caso contrário, pega a última parte da URL
}

// Função para gerar uma pontuação de match aleatória
export function getRandomMatchScore() {
  // Não recebe parâmetros
  return Math.floor(Math.random() * 20 + 80); // Retorna um número entre 80 e 99
}

// Função para gerar uma duração aleatória
export function getRandomDuration(hasProgress) {
  // Recebe se tem progresso
  return hasProgress
    ? "10 temporadas"
    : "2h " + Math.floor(Math.random() * 59) + "m"; // Se tem progresso, retorna temporadas, senão horas e minutos
}

// Função para gerar um badge de idade aleatório
export function getRandomAgeBadge() {
  // Não recebe parâmetros
  return Math.random() > 0.5
    ? { text: "A16", class: "red-accent" }
    : { text: "16", class: "" }; // Retorna objeto com texto e classe aleatoriamente
}
