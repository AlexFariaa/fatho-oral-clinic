# Fase 1.2 — Hero Section

## Objetivo
Implementar a seção Hero fullscreen da Home com headline, slogan, CTA duplo, imagem de fundo e efeito parallax leve. Também inclui o `SocialProofStrip` logo abaixo do Hero. Esta é a primeira impressão do site — deve comunicar premium, acolhimento e confiança em menos de 3 segundos.

---

## Contexto
- A `app/page.tsx` atual tem apenas a página de validação da Fase 0.2 — será substituída integralmente
- O Hero ocupa 100vh com imagem de fundo e overlay escuro suave
- Parallax leve na imagem (não no texto) usando Framer Motion `useScroll` + `useTransform`
- Animações de entrada: headline, subtítulo e CTAs entram em sequência (stagger)
- Placeholder de imagem: fundo gradiente `charcoal → slate` até a foto real ser inserida

---

## Deliverables

### 1. `components/home/Hero.tsx`

**Estrutura visual (de cima para baixo):**
```
[ NAVBAR — já implementada ]
─────────────────────────────────────────
[ HERO — 100vh                          ]
│                                       │
│   [imagem de fundo com parallax]      │
│   [overlay: gradient escuro suave]    │
│                                       │
│        FATHO ORAL CLINIC              │  ← supertítulo DM Sans, tracking-widest, dourado
│                                       │
│   Sorrisos que                        │  ← H1 Cormorant Garamond, display-xl
│   Transformam Vidas.                  │     peso 300, branco
│                                       │
│   Cuidados de verdade em Moema, SP.   │  ← subtítulo DM Sans, slate-200, tamanho lg
│                                       │
│   [Agendar Consulta] [Conheça a Clínica] │ ← CTAs
│                                       │
│   ↓  (scroll indicator animado)       │
─────────────────────────────────────────
[ SOCIAL PROOF STRIP ]
```

**Imagem de fundo:**
```tsx
// Usar next/image com fill + objectFit cover + priority={true}
// Caminho: /images/hero/hero-main.webp (placeholder por ora)
// Enquanto imagem real não existe, usar fundo gradiente:
// className="bg-gradient-to-br from-charcoal via-slate to-charcoal"
// Alt: "Fatho Oral Clinic — Odontologia Premium em Moema"
```

**Overlay:**
```tsx
// Div absoluta sobre a imagem
// bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent
// Garante legibilidade do texto sem escurecer demais o lado direito
```

**Parallax (Framer Motion):**
```tsx
'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// ref no container do Hero
// scrollYProgress do container
// y = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
// Aplicar o motion.div com style={{ y }} APENAS na imagem de fundo
// O texto NÃO tem parallax — fica estático
```

**Animações de entrada (stagger sequencial):**
```tsx
// Usar variants do Framer Motion com staggerChildren
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 }
  }
}

const itemVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

// Ordem de entrada:
// 1. Supertítulo "FATHO ORAL CLINIC"
// 2. H1 principal
// 3. Subtítulo
// 4. Bloco de CTAs
// 5. Scroll indicator
```

**CTAs:**
```tsx
// Botão primário: "Agendar Consulta"
// → Link WhatsApp: https://wa.me/5511966181448?text=...
// → Estilo: bg-gold text-white px-8 py-4 hover:bg-gold-light shadow-gold-md transition

// Botão secundário: "Conheça a Clínica"  
// → Link interno: /a-clinica
// → Estilo: border border-white/60 text-white px-8 py-4 hover:border-white hover:bg-white/10 transition
```

**Scroll indicator:**
```tsx
// Chevron ou linha animada apontando para baixo
// animate={{ y: [0, 8, 0] }} repeat: Infinity, duration: 1.5
// Cor: white/60
// Posição: absolute bottom-8 left-1/2 -translate-x-1/2
// Ao clicar: scroll suave até a próxima seção (#tratamentos)
```

---

### 2. `components/home/SocialProofStrip.tsx`

Strip horizontal logo abaixo do Hero com 3 métricas em destaque:

**Visual:**
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ★ 4,9 no Google   │   +56 Avaliações   │   Moema, São Paulo
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Estilo:**
```tsx
// Fundo: bg-charcoal
// Texto métricas: font-display text-gold (números grandes, Cormorant)
// Texto labels: font-body text-white/60 text-sm uppercase tracking-widest
// Divisórias: border-r border-white/10
// Padding: py-4
// Animação: fade-in quando entra no viewport (Framer Motion whileInView)

// Estrutura de cada item:
// <div>
//   <span className="font-display text-2xl text-gold">4,9 ★</span>
//   <span className="font-body text-xs text-white/60 tracking-widest uppercase">no Google</span>
// </div>
```

---

### 3. `app/page.tsx` — substituir integralmente

```tsx
import Hero from '@/components/home/Hero'
import SocialProofStrip from '@/components/home/SocialProofStrip'

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProofStrip />
      {/* Próximas seções serão adicionadas nas fases 1.3 a 1.6 */}
    </>
  )
}
```

---

### 4. Placeholder de imagem Hero

Enquanto a imagem real (`/images/hero/hero-main.webp`) não existe, o Hero deve funcionar com fundo gradiente puro — **sem erro de imagem quebrada**.

Estratégia:
```tsx
// Verificar se o arquivo existe OU usar um estado de fallback
// Opção mais simples: condicional no className
// Se sem imagem: className="bg-gradient-to-br from-charcoal via-[#2a2a2a] to-charcoal"
// Quando imagem existir: next/image com fill ocupa o mesmo espaço
```

---

## Constraints obrigatórios
- `Hero.tsx` é `'use client'` (parallax usa hooks do browser)
- `SocialProofStrip.tsx` pode ser Server Component com animação `whileInView`
- H1 deve ter exatamente uma ocorrência por página (SEO)
- `priority={true}` obrigatório no `next/image` do Hero (é o LCP da página)
- Parallax apenas na imagem — nunca no texto (prejudica legibilidade)
- CTAs devem ser `<a>` para o WhatsApp (link externo) e `<Link>` para `/a-clinica`
- Não criar estilos inline — usar apenas classes Tailwind e tokens da Fase 0.2

---

## Critério de sucesso
- Hero ocupa exatamente 100vh sem scroll horizontal
- Ao rolar, a imagem de fundo (ou gradiente) se move levemente para baixo (parallax visível)
- Textos entram em sequência com stagger ao carregar a página
- Botão "Agendar Consulta" abre WhatsApp com mensagem pré-preenchida
- Botão "Conheça a Clínica" navega para `/a-clinica`
- Scroll indicator anima continuamente e ao clicar rola suavemente para baixo
- Strip abaixo do Hero exibe: `4,9 ★`, `+56 Avaliações`, `Moema, São Paulo`
- Em mobile (375px): CTAs empilham verticalmente, texto centralizado, sem overflow horizontal