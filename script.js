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
      <div class="project-modal-headerbar">
        <button type="button" class="project-modal-close" aria-label="Fechar">×</button>
      </div>


      <div class="project-modal-list" aria-label="Lista de projetos"></div>

    </div>
  `;



  const closeButton = overlay.querySelector('.project-modal-close');

  function closeOverlay() {

    document.body.removeChild(overlay);
    document.body.style.overflow = '';
  }

  closeButton.addEventListener('click', closeOverlay);

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
      document.body.removeChild(overlay);
      document.body.style.overflow = '';
    }
  });

  const list = overlay.querySelector('.project-modal-list');
  list.innerHTML = '';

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

// Smooth scroll animado (topbar fixa) para navegação interna
// - garante rolagem suave para a seção
// - evita “pular” somente para a âncora
// - não interfere em links externos (mailto/whatsapp/instagram)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#' || href === '#home') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const header = document.querySelector('.topbar');
    const headerOffset = header ? header.getBoundingClientRect().height + 8 : 84;

    const elementPosition = target.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    // “Igual mouse”: percorre incrementalmente usando rAF (mais parecido com scroll manual)
    const start = window.pageYOffset;
    const change = offsetPosition - start;
    const duration = 650;
    const startTime = performance.now();

    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const y = start + change * easeInOutCubic(progress);
      window.scrollTo(0, y);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);

    // Atualiza a URL sem recarregar a página
    history.pushState(null, '', href);
  });
});

