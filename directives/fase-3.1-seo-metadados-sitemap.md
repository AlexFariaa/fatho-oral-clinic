# Fase 3.1 — SEO: Metadados, Sitemap e Robots

## Objetivo
Implementar a camada completa de SEO do site: metadata API do Next.js em todas as páginas, sitemap.xml dinâmico incluindo posts do blog, robots.txt e Structured Data (JSON-LD) para SEO local.

---

## Pré-requisitos
- Fases 2.1, 2.2 e 2.3 concluídas — blog funcionando com posts reais
- `NEXT_PUBLIC_SITE_URL` configurado no `.env.local`

---

## Deliverables

### 1. `app/layout.tsx` — metadata base global

```tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fatho.com.br'),
  title: {
    template: '%s | Fatho Oral Clinic',
    default: 'Fatho Oral Clinic — Odontologia Premium em Moema, São Paulo',
  },
  description: 'Sorrisos autênticos, cuidados de verdade. Clínica odontológica premium em Moema, SP. Limpeza, implantes, clareamento, botox e muito mais. 4,9 ★ no Google.',
  keywords: [
    'dentista em Moema',
    'clínica odontológica Moema',
    'implante dentário Moema SP',
    'clareamento dental São Paulo',
    'odontopediatra Moema',
    'facetas dentárias São Paulo',
    'botox odontológico SP',
    'dentista São Paulo',
  ],
  authors: [{ name: 'Fatho Oral Clinic' }],
  creator: 'Fatho Oral Clinic',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Fatho Oral Clinic',
    images: [
      {
        url: '/images/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Fatho Oral Clinic — Odontologia Premium em Moema, São Paulo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/og-image.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
}
```

---

### 2. Metadata específica por página

Adicionar `export const metadata` em cada página que ainda não tem:

#### `app/page.tsx` (Home)
```tsx
export const metadata: Metadata = {
  title: 'Fatho Oral Clinic — Odontologia Premium em Moema, São Paulo',
  description: 'Sorrisos autênticos, cuidados de verdade. Clínica odontológica premium em Moema, SP. 4,9 ★ no Google. Agende sua consulta.',
  openGraph: {
    title: 'Fatho Oral Clinic — Odontologia Premium em Moema, São Paulo',
    description: 'Sorrisos autênticos, cuidados de verdade. Clínica odontológica premium em Moema, SP.',
    url: '/',
  },
}
```

#### `app/a-clinica/page.tsx`
```tsx
export const metadata: Metadata = {
  title: 'A Clínica',
  description: 'Conheça a Fatho Oral Clinic em Moema, SP. Ambiente sofisticado, equipe qualificada e atendimento humanizado. Alameda dos Nhambiquaras, 881.',
  openGraph: { url: '/a-clinica' },
}
```

#### `app/tratamentos/page.tsx`
```tsx
export const metadata: Metadata = {
  title: 'Tratamentos',
  description: 'Limpeza, restauração, canal, clareamento, implantes, botox, próteses e odontopediatria. Conheça todos os tratamentos da Fatho Oral Clinic em Moema, SP.',
  openGraph: { url: '/tratamentos' },
}
```

#### `app/resultados/page.tsx`
```tsx
export const metadata: Metadata = {
  title: 'Resultados',
  description: 'Galeria de resultados reais da Fatho Oral Clinic. Casos de clareamento, facetas, implantes e reabilitação oral em Moema, SP.',
  openGraph: { url: '/resultados' },
}
```

#### `app/blog/page.tsx`
```tsx
// Já implementado na Fase 2.2 — confirmar que está presente
export const metadata: Metadata = {
  title: 'Blog',
  description: 'Dicas, mitos e verdades sobre saúde bucal. Conteúdo educacional da Fatho Oral Clinic em Moema, SP.',
  openGraph: { url: '/blog' },
}
```

#### `app/contato/page.tsx`
```tsx
export const metadata: Metadata = {
  title: 'Contato',
  description: 'Entre em contato com a Fatho Oral Clinic em Moema, SP. Agende sua consulta pelo WhatsApp: (11) 96618-1448. Alameda dos Nhambiquaras, 881.',
  openGraph: { url: '/contato' },
}
```

#### `app/tratamentos/[slug]/page.tsx`
```tsx
// Já implementado na Fase 1.7.1 via generateMetadata
// Confirmar que está usando treatment.fullDescription.slice(0, 160)
// e que openGraph.url está setado corretamente
```

---

### 3. `app/sitemap.ts` — sitemap dinâmico

```typescript
import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/cms'
import { treatments } from '@/lib/treatments'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fatho.com.br'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts()

  // Páginas estáticas
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/a-clinica`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tratamentos`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/resultados`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/contato`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
  ]

  // Páginas de tratamento individuais
  const treatmentPages: MetadataRoute.Sitemap = treatments.map((t) => ({
    url: `${BASE_URL}/tratamentos/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // Posts do blog
  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.published_at),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...treatmentPages, ...postPages]
}
```

---

### 4. `app/robots.ts`

```typescript
import type { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fatho.com.br'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
```

---

### 5. JSON-LD Structured Data — `LocalBusiness` na Home

Adicionar em `app/page.tsx` ou em um componente `JsonLd` dedicado:

```tsx
// components/JsonLd.tsx — Server Component
export default function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: 'Fatho Oral Clinic',
    description: 'Clínica odontológica premium em Moema, São Paulo. Estética, saúde e reabilitação.',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fatho.com.br',
    telephone: '+55-11-96618-1448',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Alameda dos Nhambiquaras, 881',
      addressLocality: 'São Paulo',
      addressRegion: 'SP',
      postalCode: '04090-011',
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -23.598,
      longitude: -46.663,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday'],
        opens: '09:30',
        closes: '18:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Wednesday', 'Thursday', 'Friday'],
        opens: '08:30',
        closes: '19:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:30',
        closes: '14:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '56',
      bestRating: '5',
    },
    priceRange: '$$',
    currenciesAccepted: 'BRL',
    paymentAccepted: 'Cash, Credit Card',
    image: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fatho.com.br'}/images/og-image.webp`,
    sameAs: [
      'https://instagram.com/fathooralclinic',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// Adicionar em app/page.tsx dentro do <main> ou no app/layout.tsx
```

---

## Constraints obrigatórios
- `metadataBase` obrigatório no layout raiz — sem ele as URLs do OG ficam relativas
- `NEXT_PUBLIC_SITE_URL` deve estar no `.env.local` — usar `https://fatho.com.br` ou o subdomínio Netlify atual
- Sitemap não pode quebrar o build se o CMS estiver offline — `getAllPosts()` já tem fallback
- JSON-LD deve ser Server Component — sem `'use client'`
- Não instalar bibliotecas externas de SEO — usar apenas a Metadata API nativa do Next.js 14

---

## Critério de sucesso
- `http://localhost:3000/sitemap.xml` retorna XML válido com todas as URLs:
  - 6 páginas estáticas
  - 10 páginas de tratamento
  - Todos os posts do blog
- `http://localhost:3000/robots.txt` retorna conteúdo correto com link do sitemap
- DevTools → Elements → `<head>` de cada página mostra `<title>` e `<meta name="description">` corretos
- DevTools → Elements → Home mostra `<script type="application/ld+json">` com dados da clínica
- Compartilhar URL no WhatsApp mostra preview com imagem OG (testar após deploy)
- Google Rich Results Test (https://search.google.com/test/rich-results) valida o JSON-LD sem erros