# Fase 2.1 — Integração com o CMS A2 Creator

## Objetivo
Implementar o `lib/cms.ts` completo com todas as funções de integração, tipagem TypeScript, funções utilitárias e tratamento de erros. Ao final desta fase, o site consegue buscar posts reais do CMS A2 Creator com segurança, ISR e fallback robusto.

---

## Pré-requisitos
- Ler `BLOG-CMS-INTEGRATION.md` antes de implementar — contém a documentação completa da API
- Variáveis de ambiente já documentadas em `.env.example` desde a Fase 0.1
- Criar `.env.local` com os valores reais antes de testar

---

## Variáveis de ambiente

### `.env.local` (não versionado)
```env
CMS_API_URL=https://a2-creator.netlify.app
CMS_SITE_ID=3b5e3eef-67d8-400d-9b3d-247ce966049d
CMS_API_KEY=3ce7d2544df40b288ad8221fa31b25c2eaa1afabaa9d0c909a32331fcb5bd5dd
```

### Regra de segurança — NUNCA violar
- Estas variáveis são **server-only** — jamais usar prefixo `NEXT_PUBLIC_`
- Todas as chamadas ao CMS ocorrem em Server Components ou em `lib/cms.ts`
- Nunca importar `lib/cms.ts` em componentes client-side (`'use client'`)

---

## Deliverable principal: `lib/cms.ts`

Implementar exatamente conforme o padrão documentado no `BLOG-CMS-INTEGRATION.md`:

### Interfaces e tipos
```typescript
export interface Post {
  id: string
  title: string
  slug: string
  seo_title: string | null
  seo_description: string | null
  cover_image_url: string | null
  thumb_image_url: string | null
  content: string
  published_at: string
  created_at: string
}

export interface PostsResponse {
  data: Post[]
  total: number
  page: number
  per_page: number
  has_more: boolean
}

const EMPTY_POSTS_RESPONSE: PostsResponse = {
  data: [],
  total: 0,
  page: 1,
  per_page: 20,
  has_more: false,
}
```

### Constantes
```typescript
const CMS_REVALIDATE_SECONDS = 60
const MAX_PAGES = 5
```

### Funções internas
```typescript
// Valida variáveis de ambiente — retorna null se alguma estiver ausente
function getCmsConfig(): { apiUrl: string; siteId: string; apiKey: string } | null

// Monta a URL com query params de autenticação e paginação
function createPostsUrl(page: number): URL | null
```

### Funções utilitárias exportadas
```typescript
// Remove todas as tags HTML de uma string
export function stripHtml(html: string): string

// Gera excerpt do content quando seo_description é null
// maxLength padrão: 120 caracteres
export function getPostExcerpt(content: string, maxLength?: number): string

// Formata data ISO 8601 para pt-BR legível
// Ex: "2026-05-12T00:00:00Z" → "12 de maio de 2026"
export function formatPostDate(date: string): string
```

### Funções principais exportadas
```typescript
// Busca uma página específica de posts com ISR
export async function getPostsPage(page: number): Promise<PostsResponse>

// Busca todos os posts iterando páginas (máx 5 páginas / 100 posts)
// startPage opcional para paginação futura
export async function getAllPosts(startPage?: number): Promise<Post[]>

// Busca post por slug — filtra no lado Next.js
// Retorna null se não encontrado (nunca lança exceção)
export async function getPostBySlug(slug: string): Promise<Post | null>
```

### Tratamento de erros — comportamento obrigatório
```typescript
// ✅ CMS offline ou erro de rede → retorna EMPTY_POSTS_RESPONSE (não quebra o build)
// ✅ Variáveis de ambiente ausentes → loga erro + retorna array vazio
// ✅ Resposta não-ok (4xx, 5xx) → loga status + retorna fallback
// ✅ Slug não encontrado → retorna null (não lança exceção)
// ❌ Nunca propagar exceções para fora do lib/cms.ts
// ❌ Nunca retornar undefined — sempre Post | null ou Post[]
```

### ISR
```typescript
// Todas as páginas que usam lib/cms.ts devem ter:
export const revalidate = 60
// Isso já existe nas páginas de blog — confirmar que está presente
```

---

## Atualizar `app/page.tsx` (Home)

Descomentar o import do CMS no `getBlogPosts()`:

```typescript
// ANTES (Fase 1.6 — placeholder):
async function getBlogPosts() {
  try {
    // const { getAllPosts } = await import('@/lib/cms')
    // return await getAllPosts()
    return []
  } catch {
    return []
  }
}

// DEPOIS (Fase 2.1 — real):
import { getAllPosts } from '@/lib/cms'

async function getBlogPosts() {
  try {
    const posts = await getAllPosts()
    return posts.slice(0, 3) // apenas 3 para o preview da Home
  } catch {
    return []
  }
}
```

## Atualizar `components/home/BlogPreview.tsx`

Substituir a interface local provisória pelo tipo real:

```typescript
// ANTES:
interface PostPreview {
  id: string
  title: string
  ...
}

// DEPOIS:
import type { Post } from '@/lib/cms'

// Atualizar prop do componente:
interface BlogPreviewProps {
  posts: Post[]
}
```

---

## Verificação de segurança pós-implementação

Antes de considerar a fase concluída, verificar:

```bash
# 1. Confirmar que CMS_API_KEY não aparece em nenhum bundle client-side
# No browser: DevTools → Sources → procurar pela API key
# Se encontrar: PARAR e revisar — há um import incorreto em componente client

# 2. Testar conexão com o CMS
# Rodar npm run dev e acessar /blog
# Deve exibir posts reais OU fallback elegante (nunca erro 500)

# 3. Testar fallback
# Temporariamente alterar CMS_API_URL para URL inválida no .env.local
# /blog deve exibir "Novos artigos em breve" sem quebrar
# Restaurar a URL correta após o teste
```

---

## Constraints obrigatórios
- `lib/cms.ts` é **Server-only** — sem `'use client'`, sem imports de React
- `formatPostDate` usa `Intl.DateTimeFormat` com locale `pt-BR` — não instalar biblioteca de data
- `stripHtml` usa regex puro — não instalar biblioteca de sanitização
- Logs de erro com prefixo `[cms]` para facilitar debug: `console.error('[cms] ...')`
- `getPostBySlug` chama `getAllPosts()` internamente — não criar novo endpoint
- Variáveis de ambiente lidas dentro de `getCmsConfig()` — não no topo do módulo

---

## Critério de sucesso
- `npm run dev` sem erros de TypeScript
- Acessar `/blog` exibe posts reais do CMS A2 Creator
- Home (`/`) exibe até 3 posts reais no BlogPreview
- Com `CMS_API_URL` inválida: `/blog` mostra fallback, build não quebra
- DevTools do browser não expõe `CMS_API_KEY` em nenhum arquivo JS
- `formatPostDate('2026-05-12T00:00:00Z')` retorna `"12 de maio de 2026"`
- `getPostExcerpt('<p>Texto longo...</p>', 50)` retorna texto sem tags HTML truncado em 50 chars