// Função para alternar entre dark e light mode
function toggleTheme() {
  const body = document.body; // Seleciona o elemento body
  const themeToggle = document.getElementById("theme-toggle"); // Seleciona o botão de toggle

  // Verifica se o modo claro está ativo
  const isLightMode = body.classList.contains("light-mode");

  if (isLightMode) {
    // Se estiver no modo claro, remove a classe e volta para dark
    body.classList.remove("light-mode");
    themeToggle.textContent = "🌙"; // Ícone de lua para dark mode
    localStorage.setItem("theme", "dark"); // Salva a preferência no localStorage
  } else {
    // Se estiver no dark, adiciona a classe para light
    body.classList.add("light-mode");
    themeToggle.textContent = "☀️"; // Ícone de sol para light mode
    localStorage.setItem("theme", "light"); // Salva a preferência
  }
}

// Função para aplicar o tema salvo no localStorage ao carregar a página
function applySavedTheme() {
  const savedTheme = localStorage.getItem("theme"); // Recupera o tema salvo
  const themeToggle = document.getElementById("theme-toggle");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode"); // Aplica light mode
    themeToggle.textContent = "☀️"; // Ícone de sol
  } else {
    // Padrão é dark mode
    themeToggle.textContent = "🌙"; // Ícone de lua
  }
}

// Função para armazenar o perfil ativo no localStorage
function saveActiveProfile(profileName, profileImage) {
  const profileData = {
    name: profileName,
    image: profileImage,
  };
  localStorage.setItem("activeProfile", JSON.stringify(profileData));
}

// Função para adicionar event listeners aos perfis
function setupProfileListeners() {
  const profileLinks = document.querySelectorAll(".profile-link");

  profileLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      // Obtém o nome do perfil
      const profileName = this.querySelector("figcaption").textContent;

      // Obtém a imagem do perfil
      const profileImage = this.querySelector("img").src;

      // Salva no localStorage
      saveActiveProfile(profileName, profileImage);
    });
  });
}

// Adiciona o evento de clique ao botão de toggle quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", toggleTheme); // Liga o toggle ao clique

  applySavedTheme(); // Aplica o tema salvo ao carregar

  setupProfileListeners(); // Configura os listeners dos perfis
});
