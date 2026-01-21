# NewAge - Landing Page

Uma landing page moderna e responsiva para gateway de pagamentos, desenvolvida com Next.js 15, React 19 e Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-15.1.7-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.0.0-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38B2AC?style=flat-square&logo=tailwind-css)

---

## Visao Geral

Landing page desenvolvida para a NewAge, uma plataforma de gateway de pagamentos focada em e-commerces e infoprodutores. O projeto foi construido com foco em performance, responsividade e experiencia do usuario.

### Principais Caracteristicas

- Design moderno com gradientes e efeitos visuais
- Totalmente responsivo (mobile-first)
- Otimizado para SEO e performance
- Componentes reutilizaveis
- Carrosseis interativos com autoplay
- Acordeao animado para FAQ

---

## Tecnologias Utilizadas

| Tecnologia | Versao | Descricao |
|------------|--------|-----------|
| **Next.js** | 15.1.7 | Framework React com SSR e otimizacoes |
| **React** | 19.0.0 | Biblioteca para construcao de interfaces |
| **TypeScript** | 5.0 | Superset JavaScript com tipagem estatica |
| **Tailwind CSS** | 3.4.1 | Framework CSS utilitario |
| **Radix UI** | - | Componentes acessiveis (Accordion) |
| **Embla Carousel** | 8.5.2 | Carrossel leve e performatico |
| **Lucide React** | 0.475.0 | Biblioteca de icones |

---

## Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx        # Layout raiz com metadata
│   ├── page.tsx          # Pagina principal
│   └── globals.css       # Estilos globais
│
├── components/
│   ├── ui/               # Componentes base reutilizaveis
│   │   ├── accordion.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── carousel.tsx
│   │
│   ├── hero/             # Secao principal (hero)
│   ├── header/           # Cabecalho com navegacao
│   ├── list/             # Faixa de beneficios
│   ├── advantages/       # Secao de vantagens
│   ├── integrations/     # Secao de integracoes
│   ├── downloads/        # Secao de download do app
│   ├── award/            # Secao de premiacoes
│   ├── faq/              # Perguntas frequentes
│   └── footer/           # Rodape
│
├── lib/
│   └── utils.ts          # Funcoes utilitarias
│
public/
└── images/               # Assets estaticos
```

---

## Componentes

### Hero
Secao principal com headline, CTA e imagem do aplicativo. Inclui background otimizado com `next/image`.

### Advantages
Dois carrosseis com autoplay exibindo os beneficios da plataforma. Utiliza Embla Carousel para performance.

### Integrations
Grid responsivo mostrando as integracoes disponiveis (Adorei, Shopify, Vega).

### Downloads
Card com badges de download para App Store e Google Play, com imagem do app em destaque.

### FAQ
Acordeao interativo com animacoes suaves usando Radix UI.

---

## Instalacao

### Pre-requisitos

- Node.js 18.17 ou superior
- npm, yarn, pnpm ou bun

### Passos

1. Clone o repositorio
```bash
git clone https://github.com/seu-usuario/lpnewage.git
cd lpnewage
```

2. Instale as dependencias
```bash
npm install
```

3. Execute o servidor de desenvolvimento
```bash
npm run dev
```

4. Acesse no navegador
```
http://localhost:3000
```

---

## Scripts Disponiveis

| Comando | Descricao |
|---------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Gera build de producao |
| `npm run start` | Inicia servidor de producao |
| `npm run lint` | Executa verificacao de codigo |

---

## Otimizacoes Implementadas

### Performance
- Imagens otimizadas com `next/image` e lazy loading
- Import seletivo de icones (reduz bundle size)
- Dados estaticos fora dos componentes
- CSS purgado automaticamente pelo Tailwind

### Responsividade
- Abordagem mobile-first
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px)
- Layouts flexiveis com Grid e Flexbox
- Tamanhos adaptativos para todos os dispositivos

### Acessibilidade
- Componentes Radix UI com ARIA labels
- Contraste de cores adequado
- Navegacao por teclado
- Alt text descritivo nas imagens

---

## Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Purple | `#5327A6` | Cor principal da marca |
| Purple Dark | `#200F40` | Gradientes e CTAs |
| Purple Light | `#430278` | Backgrounds secundarios |
| Dark | `#0a0810` | Background principal |
| Card | `#1E1E1E` | Cards e containers |

---

## Deploy

O projeto esta configurado para deploy na Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/seu-usuario/lpnewage)

Ou faca o build manual:

```bash
npm run build
npm run start
```

---

## Licenca

Este projeto esta sob a licenca MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## Autor

Desenvolvido por **Vitor Hugo**

[![LinkedIn](https://www.linkedin.com/in/vitor-hugo-amorim-84a63b3a7/)

---

> Este projeto foi desenvolvido como parte do meu portfolio de desenvolvimento front-end.
