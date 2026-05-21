# Fase 2.2 — Página de Listagem do Blog

## Objetivo
Implementar a página `/blog` completa com grid de posts, componente `PostCard`, estado de fallback elegante e animações de entrada. Os dados vêm do `lib/cms.ts` implementado na Fase 2.1.

---

## Pré-requisitos
- Fase 2.1 concluída — `lib/cms.ts` funcionando e retornando posts reais
- `export const revalidate = 60` obrigatório na página

---

## Deliverables

### 1. `app/blog/page.tsx` — substituir placeholder

```tsx
import { getAllPosts } from '@/lib/cms'
import PostCard from '@/components/blog/PostCard'
import SectionTitle from '@/components/ui/SectionTitle'

export const revalidate = 60

export const metadata = {
  title: 'Blog',
  description: 'Dicas, mitos e verdades sobre saúde bucal. Conteúdo educacional da Fatho Oral Clinic em Moema, SP.',
}

export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <main className="min-h-screen bg-champagne">

      {/* Hero da página */}
      <section className="bg-charcoal py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold mb-4">
            Fatho Oral Clinic
          </p>
          <h1 className="font-display text-display-lg text-white font-light">
            Saúde Bucal em Pauta
          </h1>
          <p className="font-body text-white/60 text-lg mt-4 max-w-xl mx-auto">
            Dicas, mitos e verdades sobre odontologia para você cuidar do seu sorriso.
          </p>
        </div>
      </section>

      {/* Grid de posts */}
      <section className="py-section px-6">
        <div className="max-w-6xl mx-auto">
          {posts.length === 0 ? (
            <EmptyState />
          ) : (
            <PostGrid posts={posts} />
          )}
        </div>
      </section>

    </main>
  )
}
```

---

### 2. `components/blog/PostCard.tsx`

```tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { formatPostDate, getPostExcerpt } from '@/lib/cms'
import type { Post } from '@/lib/cms'

interface PostCardProps {
  post: Post
  index: number // para stagger de entrada
}

// Estrutura do card:
// 1. Thumbnail (aspect-[16/9])
//    - Se thumb_image_url: next/image com fill, object-cover
//    - Se null: placeholder bg-cream com ícone BookOpen text-gold/40 centralizado
//    - Hover: scale(1.05) com overflow-hidden no container (zoom suave)

// 2. Conteúdo (p-6):
//    - Data: formatPostDate(published_at)
//      DM Sans text-xs text-gold uppercase tracking-wide
//    - Título: font-display text-xl text-charcoal leading-snug mt-2
//      Máximo 2 linhas (line-clamp-2)
//    - Excerpt: getPostExcerpt(seo_description ?? content, 120)
//      font-body text-sm text-slate leading-relaxed mt-2 line-clamp-3
//    - "Ler artigo →": inline-flex items-center gap-1.5 mt-4
//      text-xs uppercase tracking-widest text-gold hover:text-gold-light
//      ArrowRight size={12} com group-hover:translate-x-1

// Card inteiro é clicável via Link href={`/blog/${post.slug}`}
// Usar group no Link para o hover da seta funcionar

// Animação de entrada:
const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' }
  })
}

// Hover: y: -4, shadow-card-hover (Framer Motion whileHover)
```

---

### 3. `PostGrid` (componente interno em `app/blog/page.tsx`)

```tsx
// Client Component para animações
'use client'

import { motion } from 'framer-motion'
import PostCard from '@/components/blog/PostCard'
import type { Post } from '@/lib/cms'

// Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6
// whileInView no container, viewport once: true
// Passa index para cada PostCard para o stagger funcionar
```

---

### 4. `EmptyState` (componente interno em `app/blog/page.tsx`)

```tsx
// Centralizado, padding generoso py-24
// Ícone: BookOpen size={48} text-gold/30
// Título: "Novos artigos em breve"
//   font-display text-2xl text-charcoal
// Subtítulo: "Estamos preparando conteúdo sobre saúde bucal para você."
//   font-body text-sm text-slate mt-2
// Sem CTA — apenas informativo e elegante
```

---

### 5. `app/blog/page.tsx` — breadcrumb

Adicionar breadcrumb logo abaixo do Hero:

```tsx
// Início > Blog
// font-body text-xs text-slate
// Separador: /
// "Início" linka para /
// "Blog" é texto estático (página atual)
// Padding: pt-8 pb-0 px-6 max-w-6xl mx-auto
```

---

## Constraints obrigatórios
- `app/blog/page.tsx` é **async Server Component** — fetch no servidor
- `PostGrid` e `PostCard` são `'use client'` — animações Framer Motion
- `export const revalidate = 60` obrigatório em `app/blog/page.tsx`
- Thumbnail com `next/image`: domínio do CMS já deve estar em `next.config.js`
  ```js
  // next.config.js — confirmar que existe:
  images: {
    remotePatterns: [
      { hostname: 'a2-creator.netlify.app' },
    ]
  }
  ```
- `line-clamp-2` e `line-clamp-3`: já disponíveis no Tailwind v3 — não instalar plugin
- Nunca usar `<img>` — sempre `next/image` com fallback tratado via `onError`

---

## Critério de sucesso
- `/blog` exibe grid de posts reais do CMS com thumbnail, data, título e excerpt
- Cards entram em sequência (stagger) ao carregar a página
- Hover: card levanta 4px com sombra mais pronunciada
- Thumbnail ausente (`null`): exibe placeholder com ícone — sem imagem quebrada
- Clicar em qualquer card navega para `/blog/[slug]` (ainda é placeholder — será implementado na Fase 2.3)
- Com CMS offline: exibe EmptyState elegante sem erro 500
- `revalidate = 60` presente e funcionando (verificar no log do Netlify após deploy)
- Em mobile (375px): 1 coluna, sem overflow horizontal