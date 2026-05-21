# Fase 1.1 — Layout Shell: Navbar, Footer e WhatsApp Flutuante

## Objetivo
Implementar o `RootLayout` com Navbar responsiva, Footer completo e botão WhatsApp flutuante. Estes três elementos aparecem em **todas** as páginas do site — são a espinha dorsal do layout.

---

## Contexto
- Navbar: logo à esquerda, links de navegação à direita, CTA "Agendar" dourado
- Footer: informações completas da clínica, horários, endereço, redes sociais
- WhatsApp: botão fixo no canto inferior direito com pulse animation e mensagem pré-preenchida
- Todas as animações via **Framer Motion**
- Estilização via **Tailwind CSS** usando os tokens da Fase 0.2

---

## Deliverables

### 1. `components/layout/Navbar.tsx`

**Comportamento:**
- Desktop: logo à esquerda + links à direita + botão CTA "Agendar"
- Mobile: logo à esquerda + ícone hamburguer à direita → menu drawer que abre de cima para baixo
- Ao rolar mais de 80px: navbar ganha `backdrop-blur` e fundo `champagne/90` com sombra sutil (efeito sticky elegante)
- Link ativo recebe underline dourado animado

**Links de navegação:**
```
Início        → /
A Clínica     → /a-clinica
Tratamentos   → /tratamentos
Resultados    → /resultados
Blog          → /blog
Contato       → /contato
```

**CTA:**
```
Texto: "Agendar Consulta"
Ação: abre WhatsApp (mesmo link do botão flutuante)
Estilo: border-1 border-gold text-gold hover:bg-gold hover:text-white transition
```

**Estrutura de código:**
```tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

// Logo: texto "FATHO" em Cormorant Garamond + "ORAL CLINIC" menor abaixo
// Usar font-display do Tailwind (var(--font-cormorant))
// Cor: charcoal normal, gold no hover

// Scroll detection: useEffect com window.scrollY > 80
// Menu mobile: useState para open/close
// AnimatePresence para animar entrada/saída do menu mobile
```

**Logo (componente inline na Navbar — não precisa de arquivo separado):**
```tsx
<Link href="/">
  <div className="flex flex-col leading-none">
    <span className="font-display text-xl font-semibold tracking-[0.15em] text-charcoal">
      FATHO
    </span>
    <span className="font-body text-[9px] font-light tracking-[0.3em] text-slate uppercase">
      Oral Clinic
    </span>
  </div>
</Link>
```

---

### 2. `components/layout/Footer.tsx`

**Layout:** 3 colunas no desktop, 1 coluna no mobile

**Coluna 1 — Marca:**
- Logo FATHO (mesmo do Navbar)
- Slogan: *"Sorrisos autênticos, cuidados de verdade."* em itálico Cormorant
- Ícones de redes sociais: Instagram → `https://instagram.com/fathooralclinic`

**Coluna 2 — Links:**
- Título: "Navegação" (em Cormorant, dourado)
- Links: Início, A Clínica, Tratamentos, Resultados, Blog, Contato
- Hover: cor gold com transição suave

**Coluna 3 — Contato e Horários:**
- Título: "Onde Estamos" (em Cormorant, dourado)
- Endereço: Alameda dos Nhambiquaras, 881 — Moema, SP
- Telefone: (11) 96618-1448
- Horários:
  ```
  Seg e Ter:        09:30 – 18:30
  Qua, Qui e Sex:   08:30 – 19:30
  Sábado:           09:30 – 14:00
  ```

**Rodapé inferior:**
- Linha divisória dourada (`border-t border-gold/20`)
- Texto: "© 2026 Fatho Oral Clinic. Todos os direitos reservados. · CRO/CL 036.610"
- Fonte: DM Sans, tamanho xs, cor slate

**Fundo do Footer:** `bg-charcoal` com textos em branco/slate claro

---

### 3. `components/layout/WhatsAppButton.tsx`

**Comportamento:**
- Posição: `fixed bottom-6 right-6` (mobile) / `fixed bottom-8 right-8` (desktop)
- Z-index alto: `z-50`
- Aparece com fade-in após 2 segundos de página carregada (não distrai o carregamento inicial)
- Tooltip "Agendar pelo WhatsApp" aparece no hover (desktop)

**Link:**
```
https://wa.me/5511966181448?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Fatho%20Oral%20Clinic.
```

**Visual:**
```tsx
// Círculo verde WhatsApp com ícone SVG branco
// Cor: #25D366 (verde WhatsApp oficial)
// Tamanho: 56x56px mobile / 60x60px desktop
// Sombra: shadow-lg
// Pulse animation: anel externo que expande e desaparece (CSS animation)
```

**Pulse animation (adicionar em globals.css):**
```css
@keyframes whatsapp-pulse {
  0%   { transform: scale(1); opacity: 0.6; }
  100% { transform: scale(1.6); opacity: 0; }
}

.whatsapp-pulse::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-color: #25D366;
  animation: whatsapp-pulse 2s ease-out infinite;
  z-index: -1;
}
```

**Ícone WhatsApp (SVG inline — não precisa de lib externa):**
```tsx
<svg viewBox="0 0 24 24" fill="white" width="28" height="28">
  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
</svg>
```

---

### 4. `components/ui/GoldDivider.tsx`

Componente reutilizável de linha dourada animada — será usado entre seções em todo o site:

```tsx
// Linha horizontal fina (h-px) na cor gold
// Animação: width de 0 → 100% quando entra no viewport
// Usar Framer Motion whileInView com viewport once: true
// Variantes: 'full' (100% largura) | 'centered' (largura fixa de 80px, centralizada)

interface GoldDividerProps {
  variant?: 'full' | 'centered'
  className?: string
}
```

---

### 5. `components/ui/SectionTitle.tsx`

Componente reutilizável para títulos de seção com padrão visual consistente:

```tsx
// Estrutura:
// - Supertítulo pequeno em DM Sans uppercase tracking-widest text-gold (opcional)
// - Título principal em Cormorant Garamond
// - GoldDivider centered abaixo (opcional)

interface SectionTitleProps {
  supertitle?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  showDivider?: boolean
}
```

---

### 6. `app/layout.tsx` — atualizar

Adicionar Navbar, Footer e WhatsAppButton ao layout raiz:

```tsx
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-body bg-champagne text-charcoal antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
```

---

### 7. Páginas placeholder (rotas que o Navbar referencia)

Criar arquivos mínimos para evitar erros 404 ao navegar:

```
app/a-clinica/page.tsx     → <main>A Clínica — em breve</main>
app/tratamentos/page.tsx   → <main>Tratamentos — em breve</main>
app/resultados/page.tsx    → <main>Resultados — em breve</main>
app/blog/page.tsx          → <main>Blog — em breve</main>
app/contato/page.tsx       → <main>Contato — em breve</main>
```

> Estas páginas serão sobrescritas nas fases seguintes. O objetivo agora é apenas não quebrar a navegação.

---

## Constraints obrigatórios
- Navbar e WhatsAppButton são `'use client'` (usam hooks e eventos do browser)
- Footer pode ser Server Component (sem interatividade)
- `GoldDivider` e `SectionTitle` são `'use client'` (Framer Motion)
- Nunca usar `<a>` diretamente — sempre `next/link` para links internos
- Ícone WhatsApp via SVG inline (não instalar lib de ícones adicional para isso)
- Instagram e outros links externos: `target="_blank" rel="noopener noreferrer"`
- Framer Motion já instalado desde a Fase 0.1 — não reinstalar

---

## Critério de sucesso
- Navbar aparece em todas as páginas com logo, links e CTA
- Ao rolar 80px, a Navbar ganha backdrop-blur visível
- Menu hamburguer abre e fecha corretamente no mobile (375px)
- Botão WhatsApp aparece fixo no canto inferior direito após 2s
- Clicar no botão WhatsApp abre `wa.me/5511966181448` com mensagem pré-preenchida
- Footer exibe endereço, horários corretos e links funcionais
- Navegar entre `/`, `/a-clinica`, `/tratamentos`, `/resultados`, `/blog`, `/contato` não retorna erro 404