# 💈 Barbershop - Landing Page Premium

Uma landing page moderna e profissional para a plataforma **Barbershop**, um SaaS premium de gerenciamento de barbearias.

## ✨ Características

- ⚛️ **React 18** com TypeScript
- 🎨 **Tailwind CSS** para estilização moderna
- 🎬 **Framer Motion** para animações suaves
- 📱 **100% Responsivo** (Mobile-first)
- 🌙 **Tema Escuro Elegante** com detalhes em ouro
- 🚀 **Performance Otimizada** com Vite
- ♿ **Acessibilidade** em primeiro lugar
- 🔍 **SEO Básico** implementado

## 🎯 Seções

1. **Navbar** - Navegação responsiva com menu mobile
2. **Hero Section** - Headline impactante com CTA e mockup de dashboard
3. **Benefícios** - Grid de 8 benefícios com ícones animados
4. **Como Funciona** - 3 passos elegantes do onboarding
5. **Dashboard Preview** - Simulação visual do admin
6. **Preços** - Plano único premium com destaque
7. **Depoimentos** - Cards de avaliações fictícias
8. **FAQ** - Accordion animado com perguntas frequentes
9. **Footer** - Newsletter, links sociais e copyright

## 🛠️ Tecnologias

```json
{
  "framework": "React 18.2.0",
  "language": "TypeScript 5.0",
  "styling": "Tailwind CSS 3.3.0",
  "animations": "Framer Motion 10.16.4",
  "bundler": "Vite 4.3.0",
  "icons": "Lucide React 0.263.1"
}
```

## 📦 Instalação

### Pré-requisitos

- Node.js 16+
- npm ou yarn

### Passos

1. **Clone o repositório**

```bash
git clone <seu-repositorio>
cd barbershop-landing-page
```

2. **Instale as dependências**

```bash
npm install
# ou
yarn install
```

3. **Inicie o servidor de desenvolvimento**

```bash
npm run dev
# ou
yarn dev
```

A aplicação abrirá automaticamente em `http://localhost:3000`

## 🚀 Deploy

### Build para produção

```bash
npm run build
# ou
yarn build
```

Isso criará uma pasta `dist` otimizada pronta para deploy.

### Opções de Deploy

- **Vercel** (Recomendado)

```bash
npm install -g vercel
vercel
```

- **Netlify**

```bash
npm install -g netlify-cli
netlify deploy --prod
```

- **GitHub Pages**
  Adicione ao `vite.config.ts`:

```typescript
export default {
  base: "/barbershop-landing-page/",
  // ... resto da configuração
};
```

## 📁 Estrutura do Projeto

```
barbershop-landing-page/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── BenefitsSection.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── DashboardPreview.tsx
│   │   ├── PricingSection.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Customização

### Cores

Edite `tailwind.config.js` para alterar as cores:

```javascript
colors: {
  'gold': '#d4af37',     // Cor dourada principal
  'burgundy': '#3a1a1a', // Vermelho escuro
  'dark': { /* ... */ }  // Tons de cinza escuro
}
```

### Conteúdo

Todos os textos, depoimentos e perguntas podem ser editados diretamente nos componentes `.tsx`

### Animações

Framer Motion é usado em toda a aplicação. Ajuste `transition`, `duration` e `delay` para customizar

## 📚 Componentes

Todos os componentes seguem padrões de:

- ✅ TypeScript strict mode
- ✅ Props bem tipadas
- ✅ Reutilizáveis
- ✅ Animações Framer Motion
- ✅ Responsive design

## 🔧 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview da build
npm run lint     # Verifica linting
```

## 🌐 SEO

O projeto inclui meta tags básicas no `index.html`:

- Description
- Keywords
- Theme color
- Viewport mobile

Para SEO completo em produção:

1. Adicione Google Analytics
2. Sitemap XML
3. robots.txt
4. Open Graph tags

## ♿ Acessibilidade

- ✅ Hierarquia HTML semântica
- ✅ ARIA labels onde necessário
- ✅ Contraste de cores WCAG AA
- ✅ Navigation com teclado
- ✅ Alt text em imagens

## 📱 Responsividade

Breakpoints Tailwind utilizados:

- `sm: 640px` - Tablets pequenos
- `md: 768px` - Tablets
- `lg: 1024px` - Desktops
- `xl: 1280px` - Desktops grandes

## 🐛 Troubleshooting

### Porta 3000 em uso

```bash
npm run dev -- --port 3001
```

### Limpar cache

```bash
rm -rf node_modules package-lock.json
npm install
```

### Build lento

Aumente `vmMemory` em `vite.config.ts`:

```typescript
export default {
  server: {
    preTransformRequests: ["node_modules"],
  },
};
```

## 📄 Licença

Este projeto é fornecido como está para fins educacionais e comerciais.

## 🤝 Suporte

Para dúvidas ou sugestões sobre a landing page:

1. Verifique a seção FAQ na própria página
2. Entre em contato através do formulário de contato
3. Abra uma issue no repositório

## 🚀 Próximos Passos

- [ ] Adicionar análise com Google Analytics
- [ ] Integração com CRM para leads
- [ ] Blog integrado
- [ ] Chat ao vivo
- [ ] Autenticação para demo
- [ ] A/B testing

---

**Desenvolvido com ❤️ para Barbershop SaaS**

Versão: 1.0.0 | Última atualização: Maio 2024
