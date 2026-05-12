# Portfolio Gabriel Bacchiega - ScaleOps

## Instruções de Uso

### 📸 Adicionar sua Foto de Perfil

1. **Salve sua foto** como `profile.jpg` ou `profile.png` na pasta raiz do projeto (mesma pasta do `index.html`)
2. A foto será exibida automaticamente no círculo de perfil
3. **Tamanho recomendado**: 400x400px ou maior
4. **Formato**: JPG ou PNG

### 📌 Adicionar Projetos

Abra o arquivo **`script.js`** e procure pela seção `const projects = [...]`

#### Como adicionar um projeto:

1. Localize o array `projects` no início do arquivo `script.js`
2. Descomente um dos exemplos ou copie o modelo abaixo:

```javascript
{
  nome: "Nome do Seu Projeto",
  descricao: "Uma breve descrição do que o projeto faz",
  url: "https://link-do-seu-projeto.com"
}
```

3. Salve o arquivo e atualize a página no navegador

**Exemplo completo:**

```javascript
const projects = [
  {
    nome: "Sistema de Gestão Empresarial",
    descricao: "Plataforma completa de automação de processos e gestão",
    url: "https://meu-sistema.com"
  },
  {
    nome: "App de Vendas",
    descricao: "Aplicativo inteligente para gestão de vendas e relatórios",
    url: "https://vendas-app.com"
  },
  // Adicione mais projetos aqui...
];
```

### 🌐 Testar Localmente

1. Certifique-se de que o XAMPP está rodando
2. Acesse: `http://localhost/Pessoal/Portifolio/`
3. As mudanças em `script.js` aparecem após recarregar a página (F5)

### 📱 Contatos Automáticos

Os contatos já estão configurados:

- **Email**: `scaleopss@gmail.com`
- **WhatsApp**: Clique no número para abrir no WhatsApp
- **Instagram**: `@scale_opss` (link direto)

### 🎨 Personalizações Adicionais

Se desejar alterar cores, tipografia ou animações, edite o arquivo `styles.css`:

- **Cores principais**: Procure por `:root` e altere as variáveis `--primary`, `--accent`, etc.
- **Animações**: Procure por `@keyframes` para ajustar a velocidade
- **Fonte**: Procure por `font-family`

### 📦 Estrutura de Arquivos

```
Portfólio/
├── index.html      # Página principal
├── styles.css      # Estilos e animações
├── script.js       # Lógica e configuração de projetos
├── profile.jpg     # Sua foto de perfil (SALVE AQUI)
└── README.md       # Este arquivo
```

### ✨ Recursos

- ✅ Design moderno e responsivo
- ✅ Animações suaves e profissionais
- ✅ Dark mode elegante
- ✅ Links automáticos para WhatsApp, Email e Instagram
- ✅ Preview dos projetos com links clicáveis
- ✅ Scroll suave entre seções
- ✅ Compatível com mobile

---

**Desenvolvido com ❤️ para ScaleOps**
