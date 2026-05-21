# Fase 2.3 — Página Individual do Post

## Objetivo
Implementar a página `/blog/[slug]` completa com renderização do HTML do post, metadados SEO dinâmicos, imagem de capa e navegação. Também corrigir o warning de `<img>` no `BlogPreview.tsx`.

---

## Pré-requisitos
- Fase 2.2 concluída — `PostCard` e listagem funcionando
- `lib/cms.ts` com `getPostBySlug()` e `getAllPosts()` funcionando

---

## Deliverables

### 1. `app/blog/[slug]/page.tsx` — implementação completa

```tsx
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllPosts, getPostBySlug, formatPostDate, getPostExcerpt } from '@/lib/cms'

export const revalidate = 60

// Gera rotas estáticas para todos os posts no build
export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

// Metadados SEO dinâmicos por post
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return { title: 'Artigo não encontrado' }
  }

  return {
    title: post.seo_title ?? post.title,
    description: post.seo_description ?? getPostExcerpt(post.content, 160),
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/blog/${slug}`,
    },
    openGraph: {
      title: post.seo_title ?? post.title,
      description: post.seo_description ?? getPostExcerpt(post.content, 160),
      images: post.cover_image_url ? [post.cover_image_url] : [],
      type: 'article',
      publishedTime: post.published_at,
      siteName: 'Fatho Oral Clinic',
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  return (
    <main className="min-h-screen bg-champagne">
      {/* Breadcrumb */}
      {/* Hero do post */}
      {/* Imagem de capa */}
      {/* Corpo do artigo */}
      {/* CTA final */}
    </main>
  )
}
```

---

### 2. Estrutura da página (seções em ordem)

#### Breadcrumb
```tsx
// Início > Blog > [Título truncado]
// py-6 px-6 max-w-4xl mx-auto
// font-body text-xs text-slate
// Título truncado em 40 chars se muito longo
```

#### Hero do post
```tsx
// bg-charcoal py-20 px-6
// max-w-3xl mx-auto text-center

// Data: formatPostDate(post.published_at)
//   font-body text-xs uppercase tracking-[0.3em] text-gold mb-6

// Título (H1): post.title
//   font-display text-display-lg text-white font-light leading-tight
//   max-w-[20ch] mx-auto

// Sem subtítulo — o título já é suficiente
```

#### Imagem de capa
```tsx
// Só renderizar se post.cover_image_url não for null
// Container: w-full max-w-5xl mx-auto my-12 px-6
// next/image com width={1200} height={480}
// object-cover, priority={true} (é o LCP da página)
// className: "w-full h-auto rounded-none" (sem border-radius — padrão do site)
// alt: `Capa do artigo: ${post.title}`
```

#### Corpo do artigo
```tsx
// max-w-[65ch] mx-auto px-6 pb-16

// Renderizar HTML do CMS via dangerouslySetInnerHTML:
<article
  className="prose prose-lg 
             prose-headings:font-display prose-headings:font-normal prose-headings:text-charcoal
             prose-p:font-body prose-p:text-slate prose-p:leading-relaxed
             prose-a:text-gold hover:prose-a:text-gold-light prose-a:no-underline
             prose-strong:text-charcoal
             prose-img:w-full prose-img:rounded-none
             prose-blockquote:border-l-gold prose-blockquote:text-slate
             prose-li:text-slate
             w-full max-w-none"
  dangerouslySetInnerHTML={{ __html: post.content }}
/>

// IMPORTANTE: @tailwindcss/typography já instalado desde a Fase 0.2
// O HTML do CMS já vem sanitizado — usar dangerouslySetInnerHTML é seguro aqui
```

#### Botão "Voltar para o Blog"
```tsx
// Abaixo do artigo, acima do CTA
// Link href="/blog"
// inline-flex items-center gap-2 text-sm text-slate hover:text-gold transition
// ArrowLeft size={14} do Lucide
// mt-12 mb-4
```

#### CTA final do post
```tsx
// Seção de conversão ao final de cada post
// bg-cream border-t border-gold/20 mt-16 py-12 px-6

// Layout: max-w-3xl mx-auto flex flex-col md:flex-row items-center 
//         justify-between gap-8

// Lado esquerdo (texto):
//   Título: "Cuide do seu sorriso com quem entende."
//   font-display text-2xl text-charcoal
//   Subtítulo: "Agende sua avaliação na Fatho Oral Clinic em Moema, SP."
//   font-body text-sm text-slate mt-2

// Lado direito (botão):
//   "Agendar pelo WhatsApp"
//   bg-gold text-white px-8 py-4 hover:bg-gold-light transition
//   shrink-0 w-full md:w-auto text-center
//   Link WhatsApp com mensagem:
//   "Olá! Li um artigo no blog da Fatho Oral Clinic e gostaria de agendar uma consulta."
```

---

### 3. `app/blog/not-found.tsx` — página 404 elegante

```tsx
// Exibida quando getPostBySlug retorna null
// bg-champagne min-h-screen flex items-center justify-center

// Conteúdo centralizado:
// Supertítulo: "404" — font-display text-8xl text-gold/20 font-light
// Título: "Artigo não encontrado"  — font-display text-3xl text-charcoal
// Subtítulo: "O artigo que você procura não existe ou foi removido."
//   font-body text-slate mt-2
// Botão: "Voltar para o Blog" → /blog
//   border border-gold text-gold px-8 py-3 hover:bg-gold hover:text-white mt-8
```

---

### 4. Corrigir warning `<img>` em `BlogPreview.tsx`

Substituir qualquer `<img>` por `next/image` com tratamento de fallback:

```tsx
// ANTES (causando warning):
<img src={post.thumb_image_url} alt={post.title} />

// DEPOIS:
{post.thumb_image_url ? (
  <div className="relative w-full aspect-[16/9] overflow-hidden">
    <Image
      src={post.thumb_image_url}
      alt={post.title}
      fill
      className="object-cover transition-transform duration-500 group-hover:scale-105"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    />
  </div>
) : (
  <div className="w-full aspect-[16/9] bg-cream flex items-center justify-center">
    <BookOpen size={32} className="text-gold/40" />
  </div>
)}
```

---

### 5. Confirmar `next.config.js` com domínio do CMS

```js
// next.config.js — deve conter:
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'a2-creator.netlify.app',
    },
    // Se as imagens do CMS forem servidas de outro domínio (CDN, S3, etc.)
    // adicionar aqui também
  ],
},
```

> Se as imagens do CMS usarem um domínio diferente do `a2-creator.netlify.app`,
> adicionar o hostname correto para evitar erro de `next/image` com domínio não autorizado.

---

## Constraints obrigatórios
- `app/blog/[slug]/page.tsx` é **async Server Component** — sem `'use client'`
- `generateStaticParams` obrigatório — gera rotas estáticas no build
- `priority={true}` na imagem de capa — é o LCP da página
- `dangerouslySetInnerHTML` permitido aqui — o HTML vem do CMS próprio e já é sanitizado
- Nunca usar `<img>` — todos os warnings devem ser eliminados nesta fase
- `prose` classes do Tailwind Typography para estilizar o HTML do post
- `revalidate = 60` obrigatório

---

## Critério de sucesso
- Acessar `/blog/[slug-real]` renderiza o post completo sem erro
- `<title>` da página usa `seo_title` do CMS (verificar no DevTools → Elements)
- Imagem de capa renderiza com `next/image` quando `cover_image_url` não é null
- HTML do conteúdo renderiza corretamente com estilos `prose`
- Slug inválido retorna página 404 elegante (não erro 500)
- Zero warnings de `<img>` no console do Next.js
- Botão WhatsApp do CTA final abre com mensagem específica do blog
- Breadcrumb: Início > Blog > [Título] todos funcionando
- Em mobile (375px): texto legível, sem overflow horizontal