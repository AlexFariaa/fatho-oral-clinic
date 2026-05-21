# Fase 3.2 — Otimização de Performance

## Objetivo
Garantir Lighthouse Performance ≥ 90 com otimização de imagens, fontes, bundle e configurações do Next.js. Esta fase não cria novas funcionalidades — apenas otimiza o que já existe.

---

## Pré-requisitos
- Todas as fases anteriores concluídas
- Site funcionando completamente em `localhost:3000`

---

## Checklist de otimizações

### 1. `next.config.js` — configurações de performance

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Formato WebP automático para todas as imagens
  images: {
    formats: ['image/webp', 'image/avif'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'a2-creator.netlify.app',
      },
    ],
    // Tamanhos de dispositivo para srcset responsivo
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  // Compressão
  compress: true,

  // Headers de segurança e cache
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        // Cache longo para assets estáticos
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

---

### 2. Auditoria de `next/image` — verificar todos os usos

Percorrer todos os componentes e garantir:

```tsx
// ✅ Hero (LCP) — obrigatório priority={true}
<Image priority={true} ... />

// ✅ Imagem de capa do post (LCP) — obrigatório priority={true}
<Image priority={true} ... />

// ✅ Demais imagens — lazy loading (padrão, não precisa declarar)
<Image loading="lazy" ... />
// ou simplesmente omitir loading (padrão é lazy)

// ✅ Sempre declarar width e height OU usar fill com container relativo
// ❌ Nunca omitir dimensões — causa CLS

// ✅ Sempre declarar sizes para imagens responsivas
<Image
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  ...
/>
```

**Componentes a auditar:**
- `components/home/Hero.tsx` → `priority={true}`
- `components/home/BeforeAfterGallery.tsx` → `loading="lazy"`
- `components/home/AboutPreview.tsx` → `loading="lazy"`
- `components/home/BlogPreview.tsx` → `loading="lazy"`
- `components/blog/PostCard.tsx` → `loading="lazy"` + `sizes`
- `app/blog/[slug]/page.tsx` → `priority={true}` na capa
- `components/treatments/DoctorCard.tsx` → `loading="lazy"`
- `app/a-clinica/page.tsx` → auditar todas as imagens

---

### 3. Fontes — confirmar configuração otimizada

```tsx
// app/layout.tsx — confirmar que está assim:
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',      // ← obrigatório para evitar FOIT
  preload: true,        // ← preload automático do next/font
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',      // ← obrigatório
  preload: true,
})

// next/font carrega automaticamente com preload e self-hosting
// Nunca usar @import ou <link> para Google Fonts — já está otimizado
```

---

### 4. Framer Motion — dynamic import para reduzir bundle inicial

Componentes pesados com Framer Motion que não são visíveis no primeiro viewport:

```tsx
// Componentes que aparecem abaixo do fold — carregar dinamicamente
import dynamic from 'next/dynamic'

const BeforeAfterGallery = dynamic(
  () => import('@/components/home/BeforeAfterGallery'),
  { ssr: false }  // modal usa window — seguro desabilitar SSR
)

const Testimonials = dynamic(
  () => import('@/components/home/Testimonials')
)

// NÃO usar dynamic import em:
// - Hero (above the fold — LCP)
// - Navbar (sempre visível)
// - SocialProofStrip (logo abaixo do Hero)
```

---

### 5. Converter imagens existentes para WebP

Para qualquer imagem em `public/images/` que ainda esteja em JPG ou PNG:

```bash
# Instalar ferramenta de conversão (se não tiver)
# Opção 1: usar sharp via script Node
# Opção 2: converter manualmente com squoosh.app

# Verificar arquivos existentes:
find public/images -name "*.jpg" -o -name "*.png"

# Se existirem JPGs/PNGs:
# Criar script execution/convert-images.js que usa sharp para converter
# OU documentar que o cliente deve enviar as imagens já em WebP
```

> Se ainda não há imagens reais em `public/images/` (apenas placeholders CSS),
> esta etapa pode ser pulada — documentar para quando o cliente enviar as fotos.

---

### 6. Verificar e eliminar re-renders desnecessários

```tsx
// Componentes client-side com estado que podem causar re-renders:
// - Navbar (scroll detection) — verificar se useCallback está sendo usado
// - BeforeAfterGallery (modal state)
// - TreatmentsGrid (expand/collapse state)

// Garantir que funções passadas como props usam useCallback:
const handleToggle = useCallback(() => {
  setIsExpanded(prev => !prev)
}, [])

// Garantir que objetos/arrays constantes estão fora do componente:
// ❌ const ITEMS = [...] dentro do componente (recria a cada render)
// ✅ const ITEMS = [...] fora do componente (criado uma vez)
```

---

### 7. Rodar Lighthouse e documentar resultado

Após todas as otimizações acima:

```bash
# 1. Build de produção local
npm run build
npm run start

# 2. Abrir http://localhost:3000 no Chrome
# 3. DevTools → Lighthouse → Desktop → Analyze page load
# 4. Anotar scores:
#    Performance: meta ≥ 90
#    Accessibility: meta ≥ 85
#    Best Practices: meta ≥ 90
#    SEO: meta ≥ 95

# 5. Se Performance < 90, verificar:
#    - LCP: qual elemento está demorando?
#    - CLS: algum elemento se move ao carregar?
#    - FID/INP: algum handler bloqueando a thread?
```

---

### 8. Verificar `npm run build` sem warnings

```bash
npm run build

# Verificar no output:
# ✅ Sem erros de TypeScript
# ✅ Sem warnings de next/image (<img> tags)
# ✅ Todas as rotas geradas (verificar lista de páginas)
# ✅ Tamanho do bundle First Load JS < 200kB para a Home
```

---

## Constraints obrigatórios
- Não remover funcionalidades existentes em nome da performance
- `priority={true}` apenas no Hero e na capa do post — não em todas as imagens
- Dynamic imports com `ssr: false` apenas para componentes que usam APIs do browser (window, document)
- Não instalar bibliotecas adicionais nesta fase

---

## Critério de sucesso
- `npm run build` sem erros ou warnings
- Lighthouse Performance ≥ 90 (modo desktop, janela anônima)
- Lighthouse SEO ≥ 95
- LCP < 2,5s medido no Lighthouse
- CLS < 0,1
- Zero warnings de `<img>` no console do Next.js
- First Load JS da Home < 200kB (verificar no output do build)
- Todas as 18+ rotas geradas no build:
  - 6 páginas estáticas
  - 10 páginas de tratamento
  - Posts do blog (quantidade variável)