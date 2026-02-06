# Legado Imobiliária 🏛️

> Landing page premium para imobiliária de alto padrão com design luxuoso e experiência de usuário impecável.

[![Live Demo](https://img.shields.io/badge/demo-live-success)](https://seu-dominio.vercel.app)
[![Made by](https://img.shields.io/badge/made%20by-isaquesantosdev.com-d4a574)](https://isaquesantosdev.com)
[![Tech Stack](https://img.shields.io/badge/stack-React%20%7C%20TypeScript%20%7C%20Tailwind-blue)](#tecnologias)

## 📸 Preview

![Hero Section](./docs/preview-hero.png)
*Hero section com busca flutuante e design premium*

## ✨ Features

### 🎨 Design Premium
- **UI Luxuosa**: Paleta de cores sofisticada com dourado (#d4a574) e preto elegante
- **Animações Suaves**: Transições e efeitos com Framer Motion
- **Tipografia Refinada**: Combinação de Playfair Display (serif) e Inter (sans-serif)
- **Responsivo**: Totalmente adaptado para mobile, tablet e desktop

### 🏠 Funcionalidades
- **Hero Impactante**: Imagem full-screen com texto animado e estatísticas
- **Busca Inteligente**: Filtros por localização, tipo e faixa de preço
- **Portfólio de Imóveis**: Grid responsivo com 6 propriedades de luxo
- **Categorias**: Beira-Mar, Coberturas e Condomínios Fechados
- **Concierge Section**: Apresentação dos diferenciais do serviço
- **Newsletter**: Formulário de inscrição integrado
- **WhatsApp Flutuante**: Botão premium com efeito glow e tooltip

### 🚀 Performance
- **Lazy Loading**: Imagens carregadas sob demanda
- **Scroll Suave**: Navegação fluida entre seções
- **Otimização**: Build otimizado com Vite
- **SEO Ready**: Meta tags e estrutura semântica

## 🛠️ Tecnologias

### Core
- **React 18** - Biblioteca UI
- **TypeScript** - Type safety
- **Vite** - Build tool ultrarrápido

### Styling
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - Componentes acessíveis
- **Framer Motion** - Animações declarativas

### State & Routing
- **Zustand** - State management leve
- **React Router** - Navegação SPA
- **React Query** - Data fetching

### UI Components
- **Radix UI** - Primitives acessíveis
- **Lucide React** - Ícones modernos

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/legado-imobiliaria.git
cd legado-imobiliaria
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente** (opcional)
```bash
cp .env.example .env.local
```

4. **Rode o projeto localmente**
```bash
npm run dev
```

5. **Acesse no navegador**
```
http://localhost:5173
```

## 🚀 Deploy na Vercel

### Método 1: Via CLI (Recomendado)

```bash
# Instale a Vercel CLI
npm i -g vercel

# Faça login
vercel login

# Deploy
vercel
```

### Método 2: Via Dashboard

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Importe o repositório do GitHub
4. Configure as variáveis (se necessário)
5. Clique em "Deploy"

### Variáveis de Ambiente (Opcional)

```env
VITE_WHATSAPP_NUMBER=5548999999999
VITE_SITE_URL=https://seu-dominio.com
```

## 📁 Estrutura do Projeto

```
src/
├── assets/           # Imagens e SVGs
├── components/       # Componentes React
│   ├── ui/          # shadcn/ui components
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── SearchBar.tsx
│   ├── FeaturedProperties.tsx
│   ├── Categories.tsx
│   ├── ConciergeSection.tsx
│   ├── Newsletter.tsx
│   ├── Footer.tsx
│   └── WhatsAppButton.tsx
├── hooks/           # Custom hooks
│   └── useScrollPosition.ts
├── lib/             # Utilities
│   └── utils.ts
├── pages/           # Páginas
│   └── Index.tsx
└── main.tsx         # Entry point
```

## 🎨 Paleta de Cores

```css
--primary: #d4a574 (Dourado Premium)
--foreground: #111111 (Preto Elegante)
--background: #ffffff (Branco Puro)
--navy: #1a1a2e (Azul Escuro)
--light-gray: #f8f8f8 (Cinza Claro)
```

## 📱 Contato / WhatsApp

Para configurar o número do WhatsApp, edite:
- `src/components/WhatsAppButton.tsx`
- Linha com `https://wa.me/5548999999999`

Substitua pelo seu número no formato internacional.

## 🧹 Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento
npm run build        # Build de produção
npm run preview      # Preview do build
npm run lint         # Linter
```

## 📸 Screenshots

### Desktop
![Desktop View](./docs/desktop.png)

### Mobile
![Mobile View](./docs/mobile.png)

## 🎯 Roadmap

- [ ] Integração com CRM
- [ ] Sistema de favoritos
- [ ] Tour virtual 360°
- [ ] Chat ao vivo
- [ ] Multi-idioma (EN/ES)
- [ ] Dark mode

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é propriedade privada. Todos os direitos reservados.

## 👨‍💻 Desenvolvedor

**Desenvolvido com ❤️ por [Isaque Santos](https://isaquesantosdev.com)**

- 🌐 Website: [isaquesantosdev.com](https://isaquesantosdev.com)
- 💼 LinkedIn: [linkedin.com/in/isaquesantos](https://linkedin.com/in/isaquesantos)
- 📧 Email: contato@isaquesantosdev.com

---

<p align="center">
  <strong>Transformando visões em experiências digitais premium</strong>
</p>
