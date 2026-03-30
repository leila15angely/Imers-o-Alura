import { categories } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  // Lê dados do localStorage
  const nomePerfil = localStorage.getItem('perfilAtivoNome');
  const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

  // Atualiza a navbar com nome e imagem do perfil
  const kidsLink = document.querySelector('.kids-link');
  if (kidsLink) {
    if (nomePerfil) {
      kidsLink.textContent = `Bem-vindo, ${nomePerfil}`;
    } else {
      kidsLink.textContent = 'Seu nome';
    }
  }

  if (imagemPerfil) {
    const profileIcon = document.querySelector('.profile-icon');
    if (profileIcon) {
      profileIcon.src = imagemPerfil;
    }
  }

  // Exibe o nome do perfil ativo em destaque em cada perfil.
  const profileHeader = document.querySelector('.navbar-right');
  if (profileHeader) {
    const activeNameEl = document.createElement('span');
    activeNameEl.className = 'active-profile-name';
    activeNameEl.textContent = nomePerfil ? `Perfil ativo: ${nomePerfil}` : 'Nenhum perfil selecionado';
    activeNameEl.style.color = '#fff';
    activeNameEl.style.fontWeight = '700';
    activeNameEl.style.marginLeft = '1rem';
    profileHeader.prepend(activeNameEl);
  }

  // Carrega os filmes/categorias
  const container = document.getElementById('main-content');
  if (container && categories) {
    categories.forEach(category => {
      // Cria a seção da categoria
      const section = document.createElement('section');
      section.className = 'carousel-section';
      
      // Título da categoria
      const title = document.createElement('h2');
      title.textContent = category.nome;
      section.appendChild(title);

      // Container dos filmes
      const filmesContainer = document.createElement('div');
      filmesContainer.className = 'carousel';
      
      // Adiciona cada filme
      category.filmes.forEach(filme => {
        const filmCard = document.createElement('div');
        filmCard.className = 'carousel-item';
        filmCard.innerHTML = `
          <img src="${filme.imagem}" alt="${filme.titulo}" title="${filme.titulo}">
          <p class="filme-titulo">${filme.titulo}</p>
        `;
        filmesContainer.appendChild(filmCard);
      });

      section.appendChild(filmesContainer);
      container.appendChild(section);
    });
  }
});
