# Fase 1.6 — CTA Final, Contato e Blog Preview

## Objetivo
Finalizar a Home com o Blog Preview e o CTA final, implementar a página de contato completa e a página de tratamentos com layout detalhado. Ao final desta fase, o site institucional está 100% completo — todas as páginas funcionais, navegação sem nenhum placeholder vazio.

---

## Contexto
- Esta é a última fase do site institucional antes do blog
- Blog Preview na Home carrega posts reais do CMS — mas o `lib/cms.ts` ainda não existe
- Estratégia: Blog Preview recebe os posts como prop vinda da `page.tsx` (Server Component)
- A `page.tsx` tenta buscar posts; se CMS não disponível, passa array vazio → Preview mostra fallback elegante
- CTA Final usa fundo `charcoal` — seção mais escura e impactante antes do footer

---

## Deliverables

### 1. `components/home/BlogPreview.tsx`

**Comportamento:**
- Recebe `posts: Post[]` como prop (Server Component friendly)
- Se `posts.length === 0`: exibe estado de fallback elegante
- Se `posts.length > 0`: exibe até 3 posts em grid

**Interface (provisória até lib/cms.ts existir):**
```typescript
// Definir interface mínima aqui mesmo, ou em lib/types.ts
// Será sobrescrita/alinhada na Fase 2.1
export interface PostPreview {
  id: string
  title: string
  slug: string
  seo_description: string | null
  thumb_image_url: string | null
  published_at: string
}
```

**Layout da seção:**
```tsx
// Fundo: bg-champagne
// Padding: py-section px-6
// Max-width: max-w-6xl mx-auto

// SectionTitle:
//   supertitle="Blog"
//   title="Saúde Bucal em Pauta"
//   subtitle="Dicas, mitos e verdades sobre odontologia para você cuidar do seu sorriso."
//   showDivider={true}
//   align="center"
```

**PostPreviewCard (componente interno):**
```tsx
// Fundo: bg-white
// Border: border border-gold/10 hover:border-gold/30
// Sombra: shadow-card hover:shadow-card-hover
// Transition: transition-all duration-300
// rounded-none

// Estrutura:
// 1. Imagem thumbnail (aspect-[16/9])
//    - Se thumb_image_url: next/image com fill
//    - Se null: placeholder bg-cream com ícone BookOpen (Lucide) text-gold/40
// 2. Conteúdo (p-6):
//    - Data: DM Sans text-xs text-gold uppercase tracking-wide
//      Formatar published_at para pt-BR: "12 de maio de 2026"
//    - Título: Cormorant text-xl text-charcoal leading-snug mt-1
//    - Excerpt: seo_description truncada em 2 linhas (line-clamp-2)
//              DM Sans text-sm text-slate mt-2
//    - "Ler artigo →": DM Sans text-sm text-gold hover:text-gold-light mt-4
//                      link para /blog/[slug]

// Hover no card inteiro: y: -4 (Framer Motion whileHover)
```

**Estado de fallback (posts.length === 0):**
```tsx
// Centralizado, padding generoso
// Ícone: BookOpen size={40} text-gold/40
// Título: "Novos artigos em breve"  → Cormorant text-2xl text-charcoal
// Subtítulo: "Estamos preparando conteúdo sobre saúde bucal para você."
//            → DM Sans text-sm text-slate mt-2
// Sem botão ou CTA — apenas informativo
```

**Animação:**
```tsx
// staggerChildren: 0.1 no container
// Cada card: opacity 0→1, y 20→0
// whileInView, once: true
```

**CTA abaixo dos cards:**
```tsx
// Só exibir se posts.length > 0
// Link: /blog
// Texto: "Ver todos os artigos"
// Estilo: border border-gold text-gold px-8 py-3 hover:bg-gold hover:text-white transition
// Centralizado, mt-10
```

---

### 2. `components/home/FinalCTA.tsx`

A última seção antes do Footer — deve ser impactante e converter.

**Layout:**
```tsx
// Fundo: bg-charcoal (com grain-overlay para textura premium)
// Padding: py-24 px-6
// Max-width: max-w-3xl mx-auto text-center

// Estrutura (de cima para baixo):
// 1. Linha dourada decorativa: div h-px w-16 bg-gold mx-auto mb-8
// 2. Supertítulo: "Pronto para transformar seu sorriso?"
//    DM Sans text-xs uppercase tracking-[0.3em] text-gold mb-4
// 3. Headline principal:
//    "Agende sua avaliação hoje."
//    Cormorant display-lg text-white font-light
// 4. Subtítulo:
//    "Atendemos em Moema, SP. Sem fila de espera, com o cuidado que você merece."
//    DM Sans text-white/60 text-lg mt-4 mb-10
// 5. Bloco de CTAs:
//    - Primário: "Agendar pelo WhatsApp" → bg-gold text-white px-10 py-4 shadow-gold-md
//    - Secundário: "(11) 96618-1448" → text-white/60 text-sm mt-4 
//                 flex items-center gap-2 justify-center
//                 ícone Phone do Lucide size={14}
//                 link href="tel:+5511966181448"

// Animação: tudo junto, fade-in + y: 20→0, whileInView once
```

---

### 3. `app/page.tsx` — versão final da Home

```tsx
// ATENÇÃO: page.tsx é Server Component
// Tentativa de buscar posts do CMS de forma segura

import Hero from '@/components/home/Hero'
import SocialProofStrip from '@/components/home/SocialProofStrip'
import TreatmentsGrid from '@/components/home/TreatmentsGrid'
import AboutPreview from '@/components/home/AboutPreview'
import BeforeAfterGallery from '@/components/home/BeforeAfterGallery'
import Testimonials from '@/components/home/Testimonials'
import BlogPreview from '@/components/home/BlogPreview'
import FinalCTA from '@/components/home/FinalCTA'

// Buscar posts com fallback seguro
// lib/cms.ts ainda não existe — usar try/catch com import dinâmico
// OU: deixar posts = [] por enquanto e descomentar após Fase 2.1
async function getBlogPosts() {
  try {
    // Será implementado na Fase 2.1
    // const { getAllPosts } = await import('@/lib/cms')
    // return await getAllPosts()
    return []
  } catch {
    return []
  }
}

export default async function Home() {
  const posts = await getBlogPosts()

  return (
    <>
      <Hero />
      <SocialProofStrip />
      <TreatmentsGrid />
      <AboutPreview />
      <BeforeAfterGallery />
      <Testimonials />
      <BlogPreview posts={posts} />
      <FinalCTA />
    </>
  )
}
```

---

### 4. `app/contato/page.tsx` — versão completa

```tsx
export const metadata = {
  title: 'Contato',
  description: 'Entre em contato com a Fatho Oral Clinic em Moema, SP. Agende sua consulta pelo WhatsApp ou ligue: (11) 96618-1448.',
}

// Estrutura da página:

// 1. Hero da página
//    bg-charcoal, título "Fale Conosco", subtítulo
//    Padding menor que o Hero da Home: py-32

// 2. Seção principal — split layout
//    Esquerda (informações):
//      - Endereço completo com ícone MapPin (Lucide)
//        "Alameda dos Nhambiquaras, 881 — Moema, SP, 04090-011"
//        Link: abre Google Maps em nova aba
//      - Telefone com ícone Phone
//        "(11) 96618-1448"
//        Link: href="tel:+5511966181448"
//      - WhatsApp com ícone (SVG inline verde)
//        "(11) 96618-1448"
//        Link: https://wa.me/5511966181448?text=...
//      - Instagram com ícone Instagram (Lucide)
//        "@fathooralclinic"
//        Link: https://instagram.com/fathooralclinic
//      - Horários de funcionamento (tabela elegante):
//        Segunda e Terça:        09:30 – 18:30
//        Quarta, Quinta, Sexta:  08:30 – 19:30
//        Sábado:                 09:30 – 14:00
//        Estilo: DM Sans text-sm, linhas alternadas bg-cream/50

//    Direita (CTA de agendamento):
//      Card bg-white border border-gold/20 shadow-card p-10
//      Título: "Agende sua Consulta" em Cormorant
//      Subtítulo: "Clique abaixo e fale diretamente com nossa equipe pelo WhatsApp."
//      Botão grande: bg-gold text-white w-full py-5 text-center
//                    "Agendar pelo WhatsApp"
//      Separador: "ou" text-slate text-sm text-center my-4
//      Botão secundário: border border-charcoal text-charcoal w-full py-4
//                        "Ligar: (11) 96618-1448"
//                        href="tel:+5511966181448"

// 3. Embed Google Maps
//    iframe do Google Maps para Alameda dos Nhambiquaras, 881 — Moema
//    URL do embed:
//    https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.5!2d-46.663!3d-23.598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDM1JzUyLjgiUyA0NsKwMzknNDYuOCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890
//    width="100%" height="400" style="border:0" allowFullScreen loading="lazy"
//    Envolver em div com overflow-hidden e borda border border-gold/10
```

---

### 5. Nota sobre tipos

**Não criar `lib/types.ts`** — as interfaces `Post` e `PostsResponse` serão exportadas diretamente do `lib/cms.ts` na Fase 2.1, evitando duplicidade.

O `BlogPreview.tsx` deve definir uma interface local mínima por ora:

```typescript
// Interface provisória em BlogPreview.tsx — será substituída na Fase 2.1
// quando lib/cms.ts existir e exportar o tipo Post completo
interface PostPreview {
  id: string
  title: string
  slug: string
  seo_description: string | null
  thumb_image_url: string | null
  published_at: string
}
```

Na Fase 2.1, substituir essa interface local por:
```typescript
import type { Post } from '@/lib/cms'
```

---

## Constraints obrigatórios
- `FinalCTA.tsx` é `'use client'` (Framer Motion)
- `BlogPreview.tsx` é `'use client'` (Framer Motion) mas recebe dados via props do Server Component
- `app/page.tsx` é **async Server Component** — fetch de posts no servidor
- `app/contato/page.tsx` pode ser Server Component (sem interatividade)
- iframe do Google Maps: sempre com `loading="lazy"` e `title="Localização Fatho Oral Clinic"`
- Nunca usar `<img>` para thumbnails — sempre `next/image` com fallback tratado
- `lib/cms.ts` não existe ainda — `BlogPreview.tsx` usa interface local provisória
- O comentário de import do CMS em `page.tsx` deve ser claro sobre quando descomentar

---

## Critério de sucesso
- Home completa: Hero → Strip → Tratamentos → Sobre → Galeria → Depoimentos → Blog Preview → CTA Final → Footer
- `BlogPreview` exibe fallback elegante (sem erro, sem imagem quebrada)
- `FinalCTA` exibe fundo charcoal com headline em branco e botão dourado
- `/contato` exibe endereço, horários corretos, dois botões de ação e mapa
- Clicar em "Agendar pelo WhatsApp" na página de contato abre WhatsApp com mensagem
- Clicar em "Ligar" no mobile dispara o discador
- `/blog` ainda mostra placeholder (será implementado na Fase 2.2) — sem erro 500
- Todas as 6 rotas do menu navegam sem erro: `/`, `/a-clinica`, `/tratamentos`, `/resultados`, `/blog`, `/contato`