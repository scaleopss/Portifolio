/* ========================================
   ADICIONE SEUS PROJETOS AQUI
   ======================================== */

const projects = [
  // {
  //   nome: "Sistema de Gestão Empresarial",
  //   descricao: "Plataforma completa de automação de processos e gestão",
  //   url: "https://seu-projeto-1.com"
  // },
  
  // EXEMPLO COM IMAGEM:
  // {
  //   nome: "Nome do Projeto",
  //   descricao: "Descrição do projeto",
  //   img: "caminho/para/sua/imagem.jpg"
  // },
  
  // EXEMPLO COM URL PARA ABRIR O PROJETO E IMAGEM DE PREVIEW:
   {
     nome: "ScaleOps",
     descricao: "Site da empresa de consultoria em operações e tecnologia",
     url: "https://scaleopss.lovable.app",
     img: "../imgs/ScaleOpsPreview.png"
   },

   {
     nome: "Gestão do Negócio",
     descricao: "Site para gerir seu negócio",
     url: "https://gestaodonegocio.lovable.app",
     img: "GestaoNegociopreview.png",
   },

  // COPIE O MODELO ABAIXO PARA ADICIONAR NOVOS PROJETOS:
  // {
  //   nome: "Nome do Seu Projeto",
  //   descricao: "Uma breve descrição do que o projeto faz",
  //   url: "https://link-do-seu-projeto.com",
  //   img: "caminho/para/imagem.jpg"
  // },
];

/* ========================================
   FIM DA EDIÇÃO DE PROJETOS
   ======================================== */

const projectList = document.getElementById('project-list');
const emptyState = document.querySelector('.project-empty-state');

function createProjectCard(projeto) {
  const cardTag = projeto.url ? 'a' : 'article';
  const card = document.createElement(cardTag);
  card.className = 'project-card';
  if (projeto.url) {
    card.href = projeto.url;
    card.target = '_blank';
    card.rel = 'noreferrer';
    card.setAttribute('aria-label', `Abrir projeto ${projeto.nome}`);
  }

  const preview = document.createElement('div');
  preview.className = 'project-card-preview';

  if (projeto.img) {
    const img = document.createElement('img');
    img.src = projeto.img;
    img.alt = `Preview de ${projeto.nome}`;
    img.loading = 'lazy';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '18px';
    preview.appendChild(img);
  } else {
    preview.textContent = 'Adicione uma imagem de preview para este projeto.';
    preview.style.display = 'flex';
    preview.style.alignItems = 'center';
    preview.style.justifyContent = 'center';
    preview.style.textAlign = 'center';
    preview.style.padding = '20px';
    preview.style.color = 'var(--muted)';
    preview.style.fontSize = '0.9rem';
  }

  const content = document.createElement('div');
  content.className = 'project-card-content';

  const heading = document.createElement('h4');
  heading.textContent = projeto.nome;

  const description = document.createElement('p');
  description.className = 'description';
  description.textContent = projeto.descricao;

  content.appendChild(heading);
  content.appendChild(description);
  card.appendChild(preview);
  card.appendChild(content);

  return card;
}

function createProjectActionCard() {
  const actionButton = document.createElement('button');
  actionButton.type = 'button';
  actionButton.className = 'project-action-card';
  actionButton.innerHTML = `
    <div>
      <div class="empty-graphic">📁</div>
      <h3>Ver todos os meus projetos</h3>
      <p>Clique aqui para abrir a lista completa e navegar pelos projetos de forma organizada.</p>
      <span class="action-label">Abrir projetos</span>
    </div>
  `;
  actionButton.addEventListener('click', openProjectOverlay);
  return actionButton;
}

function createModalProjectCard(projeto) {
  const cardTag = projeto.url ? 'a' : 'article';
  const card = document.createElement(cardTag);
  card.className = 'project-modal-card';
  if (projeto.url) {
    card.href = projeto.url;
    card.target = '_blank';
    card.rel = 'noreferrer';
    card.setAttribute('aria-label', `Abrir projeto ${projeto.nome}`);
  }

  const heading = document.createElement('h4');
  heading.textContent = projeto.nome;
  heading.style.marginBottom = '12px';

  const preview = document.createElement('div');
  preview.className = 'project-card-preview';

  if (projeto.img) {
    const img = document.createElement('img');
    img.src = projeto.img;
    img.alt = `Preview de ${projeto.nome}`;
    img.loading = 'lazy';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '18px';
    preview.appendChild(img);
  } else {
    preview.textContent = 'Adicione uma imagem de preview para este projeto.';
    preview.style.display = 'flex';
    preview.style.alignItems = 'center';
    preview.style.justifyContent = 'center';
    preview.style.textAlign = 'center';
    preview.style.padding = '20px';
    preview.style.color = 'var(--muted)';
    preview.style.fontSize = '0.9rem';
  }

  card.appendChild(heading);
  card.appendChild(preview);

  return card;
}

function openProjectOverlay() {
  if (document.querySelector('.project-modal-overlay')) return;

  const overlay = document.createElement('div');
  overlay.className = 'project-modal-overlay';
  overlay.innerHTML = `
    <div class="project-modal-content">
      <button type="button" class="project-modal-close" aria-label="Fechar">×</button>
      <div class="project-modal-list"></div>
    </div>
  `;

  const closeButton = overlay.querySelector('.project-modal-close');
  closeButton.addEventListener('click', () => {
    document.body.removeChild(overlay);
    document.body.style.overflow = '';
  });

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
      document.body.removeChild(overlay);
      document.body.style.overflow = '';
    }
  });

  const list = overlay.querySelector('.project-modal-list');
  projects.forEach((projeto) => {
    const card = createModalProjectCard(projeto);
    card.style.animation = 'none';
    card.style.opacity = '1';
    list.appendChild(card);
  });

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
}

function renderProjects() {
  if (projects.length === 0) {
    projectList.style.display = 'none';
    emptyState.style.display = 'grid';
    return;
  }

  projectList.style.display = 'grid';
  emptyState.style.display = 'none';
  projectList.innerHTML = '';

  const actionCard = createProjectActionCard();
  projectList.appendChild(actionCard);
}


// Render projects on page load
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  
  // Adicionar animações de scroll
  setupScrollAnimations();
});

/* ========================================
   ANIMAÇÕES DE SCROLL
   ======================================== */

function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observar todos os elementos com classe animate-fade-up
  document.querySelectorAll('.animate-fade-up').forEach((el) => {
    observer.observe(el);
  });
}

/* ========================================
   EFEITOS INTERATIVOS ADICIONAIS
   ======================================== */

// Smooth scroll com offset para navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#home') {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});
