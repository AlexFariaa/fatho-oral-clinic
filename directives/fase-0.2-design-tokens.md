# Fase 0.2 — Design Tokens e Configuração Visual Global

## Objetivo
Implementar o sistema de design completo: tokens CSS, tipografia (Cormorant Garamond + DM Sans via next/font), paleta de cores no Tailwind e reset global. Esta é a fundação visual de todo o site — nenhum componente deve ser criado antes desta fase.

---

## Contexto
O site da Fatho Oral Clinic segue o conceito **"Luxo Silencioso"**: sofisticação através da contenção. Espaço em branco generoso, tipografia com personalidade, micro-animações elegantes. A paleta é restrita e intencional — dourado fosco, off-white quente, chumbo escuro.

---

## Deliverables

### 1. `styles/globals.css`
Arquivo de estilos globais com:

**Tokens CSS (variáveis):**
```css
:root {
  /* Cores */
  --color-gold:        #B8973E;
  --color-gold-light:  #D4AF6A;
  --color-champagne:   #F5F0E8;
  --color-cream:       #EDE8DC;
  --color-charcoal:    #1C1C1C;
  --color-slate:       #4A4A4A;
  --color-white:       #FFFFFF;

  /* Tipografia */
  --font-display: 'Cormorant Garamond', serif;
  --font-body:    'DM Sans', sans-serif;

  /* Espaçamentos base */
  --section-padding-y: 6rem;    /* py-24 */
  --section-padding-x: 1.5rem;  /* px-6 */

  /* Transições */
  --transition-base:  200ms ease;
  --transition-slow:  400ms ease;
  --transition-gold:  300ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

**Grain texture (efeito de atmosfera premium):**
```css
/* Aplicar como pseudo-elemento em seções que precisam de profundidade */
.grain-overlay::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 1;
  border-radius: inherit;
}
```

**Reset e base:**
```css
* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  background-color: var(--color-champagne);
  color: var(--color-charcoal);
  font-family: var(--font-body);
  line-height: 1.6;
}

/* Seleção de texto com cor da marca */
::selection {
  background-color: var(--color-gold);
  color: var(--color-white);
}

/* Scrollbar customizada (webkit) */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: var(--color-champagne);
}
::-webkit-scrollbar-thumb {
  background: var(--color-gold);
  border-radius: 3px;
}
```

**Classes utilitárias de tipografia (reutilizáveis em todo o projeto):**
```css
.heading-display {
  font-family: var(--font-display);
  font-weight: 300;
  letter-spacing: 0.02em;
  line-height: 1.15;
}

.heading-serif {
  font-family: var(--font-display);
  font-weight: 400;
  letter-spacing: 0.01em;
}

.text-gold-gradient {
  background: linear-gradient(135deg, var(--color-gold), var(--color-gold-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.gold-underline {
  position: relative;
  display: inline-block;
}
.gold-underline::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1px;
  background-color: var(--color-gold);
  transition: width var(--transition-gold);
}
.gold-underline:hover::after {
  width: 100%;
}
```

---

### 2. `tailwind.config.ts`
Estender o Tailwind com os tokens do projeto:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold:       '#B8973E',
        'gold-light': '#D4AF6A',
        champagne:  '#F5F0E8',
        cream:      '#EDE8DC',
        charcoal:   '#1C1C1C',
        slate:      '#4A4A4A',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        body:    ['var(--font-dm-sans)', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 6vw, 5.5rem)', { lineHeight: '1.1', letterSpacing: '0.02em' }],
        'display-lg': ['clamp(2.25rem, 4vw, 3.75rem)', { lineHeight: '1.15', letterSpacing: '0.02em' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.2', letterSpacing: '0.01em' }],
      },
      spacing: {
        'section': '6rem',
        'section-sm': '4rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.6s ease forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'gold-line': 'goldLine 0.8s ease forwards',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%':      { transform: 'scale(1.08)', opacity: '0.85' },
        },
        goldLine: {
          '0%':   { width: '0%' },
          '100%': { width: '100%' },
        },
      },
      boxShadow: {
        'gold-sm': '0 2px 12px rgba(184, 151, 62, 0.15)',
        'gold-md': '0 4px 24px rgba(184, 151, 62, 0.25)',
        'card':    '0 2px 20px rgba(28, 28, 28, 0.06)',
        'card-hover': '0 8px 40px rgba(28, 28, 28, 0.12)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'), // para o blog (prose)
  ],
}

export default config
```

---

### 3. `app/layout.tsx`
Configurar `next/font` com as duas famílias tipográficas e aplicar as variáveis CSS:

```typescript
import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import '../styles/globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    template: '%s | Fatho Oral Clinic',
    default: 'Fatho Oral Clinic — Odontologia Premium em Moema, São Paulo',
  },
  description: 'Sorrisos autênticos, cuidados de verdade. Clínica odontológica premium em Moema, SP. Estética, saúde e reabilitação com mais de 4,9 estrelas no Google.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-body bg-champagne text-charcoal antialiased">
        {children}
      </body>
    </html>
  )
}
```

---

### 4. `app/page.tsx` — Página de validação visual temporária
Substituir o conteúdo padrão do Next.js por uma página simples que valide os tokens:

```tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-champagne flex flex-col items-center justify-center gap-8 px-6">
      
      {/* Validação de tipografia */}
      <h1 className="font-display text-display-xl text-charcoal heading-display">
        Fatho Oral Clinic
      </h1>
      <h2 className="font-display text-display-md text-gold heading-serif italic">
        Sorrisos autênticos, cuidados de verdade.
      </h2>
      <p className="font-body text-slate text-lg max-w-md text-center">
        Sistema de design configurado. Cormorant Garamond + DM Sans carregados via next/font.
      </p>

      {/* Validação da paleta */}
      <div className="flex gap-3 flex-wrap justify-center">
        {[
          { bg: 'bg-gold',        label: 'Gold' },
          { bg: 'bg-gold-light',  label: 'Gold Light' },
          { bg: 'bg-champagne border border-gold/20', label: 'Champagne' },
          { bg: 'bg-cream',       label: 'Cream' },
          { bg: 'bg-charcoal',    label: 'Charcoal' },
          { bg: 'bg-slate',       label: 'Slate' },
        ].map(({ bg, label }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <div className={`w-12 h-12 rounded-full ${bg}`} />
            <span className="text-xs text-slate font-body">{label}</span>
          </div>
        ))}
      </div>

      {/* Validação de sombra gold */}
      <button className="px-8 py-3 bg-gold text-white font-body font-medium tracking-wide rounded-none hover:bg-gold-light transition-colors shadow-gold-sm hover:shadow-gold-md">
        Agendar Consulta
      </button>

    </main>
  )
}
```

---

### 5. Instalar dependência adicional
```bash
npm install @tailwindcss/typography
```

> Necessário para estilizar o HTML do blog (plugin `prose` do Tailwind).

---

## Constraints obrigatórios
- `next/font` é a única forma de carregar fontes — nunca `<link>` no HTML ou `@import` no CSS
- Variáveis de fonte no `html` como classes (`cormorant.variable`, `dmSans.variable`)
- Tailwind referencia as fontes via `var(--font-cormorant)` e `var(--font-dm-sans)`
- Nenhum componente real deve ser criado nesta fase — apenas a fundação
- A página `app/page.tsx` desta fase é temporária e será sobrescrita na Fase 1.2

---

## Critério de sucesso
Acessar `http://localhost:3000` exibe:
- Título "Fatho Oral Clinic" em **Cormorant Garamond** (serifada, peso 300)
- Subtítulo em itálico dourado
- 6 círculos coloridos da paleta corretamente renderizados
- Botão com sombra dourada visível
- DevTools → Computed → `font-family` do `<h1>` mostra `Cormorant Garamond`
- DevTools → Elements → `<html>` tem as classes das variáveis de fonte