# Nail Designer - Landing Page Premium

Landing page profissional desenvolvida para nail designers que desejam aumentar sua conversão de clientes via WhatsApp.

## Visão Geral

Uma landing page moderna e elegante focada em conversão, com design premium que transmite sofisticação, autoestima e feminilidade. Ideal para profissionais de nail art que buscam destacar seus serviços e atrair clientes qualificadas.

## Tecnologias

- **Framework:** Next.js 15 (App Router)
- **Estilização:** Tailwind CSS 4
- **Ícones:** Lucide React
- **Linguagem:** TypeScript
- **Fontes:** Playfair Display (títulos) + Inter (corpo)

## Estrutura do Projeto

```
├── app/
│   ├── globals.css      # Estilos globais e design tokens
│   ├── layout.tsx       # Layout principal com metadados SEO
│   └── page.tsx         # Página principal
├── components/
│   ├── header.tsx           # Navegação fixa com glassmorphism
│   ├── hero-section.tsx     # Seção principal com CTA
│   ├── benefits-section.tsx # Diferenciais do serviço
│   ├── gallery-section.tsx  # Galeria de trabalhos
│   ├── testimonials-section.tsx # Depoimentos de clientes
│   ├── why-choose-section.tsx   # Argumentos de venda
│   ├── cta-section.tsx      # Call-to-action final
│   ├── footer.tsx           # Rodapé com links sociais
│   └── whatsapp-button.tsx  # Botão flutuante WhatsApp
└── public/
    └── images/              # Imagens do projeto
```

## Características

### Design
- Paleta de cores premium (Lilás, Roxo, Branco, Prata)
- Efeitos de glassmorphism e glow elegante
- Animações suaves e transições refinadas
- Design 100% responsivo (mobile-first)
- Tipografia sofisticada com hierarquia clara

### Funcionalidades
- Header fixo com efeito de transparência ao scroll
- Galeria de imagens com lightbox interativo
- Navegação suave entre seções (smooth scroll)
- Botão flutuante do WhatsApp sempre visível
- Seção de depoimentos com avaliações 5 estrelas
- Estatísticas de credibilidade animadas

### SEO e Performance
- Metadados otimizados para redes sociais (Open Graph)
- Estrutura semântica HTML5
- Lazy loading de imagens
- Core Web Vitals otimizados

## Configuração

### Pré-requisitos

- Node.js 18+
- pnpm (recomendado)

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Instale as dependências
pnpm install

# Inicie o servidor de desenvolvimento
pnpm dev
```

### Personalização

#### Número do WhatsApp

Edite o arquivo `components/whatsapp-button.tsx` e outros componentes com CTA para atualizar o número:

```tsx
const whatsappNumber = "5511999999999" // Seu número aqui
```

#### Imagens

Substitua as imagens placeholder em `/public/images/` pelas suas próprias fotos de trabalhos.

#### Cores

Os design tokens estão definidos em `app/globals.css`. Para alterar a paleta:

```css
@theme inline {
  --color-lilas: #C4B5FD;
  --color-roxo: #8B5CF6;
  --color-roxo-dark: #7C3AED;
  /* ... */
}
```

#### Textos

Edite os componentes em `/components/` para personalizar:
- Headlines e descrições
- Benefícios e diferenciais
- Depoimentos de clientes
- Informações de contato

## Deploy

### Vercel (Recomendado)

1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente (se necessário)
3. Deploy automático a cada push

```bash
# Ou via CLI
pnpm build
vercel deploy --prod
```

## Licença

Este projeto é proprietário. Todos os direitos reservados.

---

Desenvolvido com Next.js e Tailwind CSS
