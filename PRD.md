# PRD — Fatho Oral Clinic · Site Institucional + Blog

> **Versão:** 1.0.0 · **Data:** 12 de maio de 2026  
> **Modo:** Full Mode (Karo's PRD Builder + A2 Tech Extensions)

---

## Índice

1. [Contexto Operacional (para agentes IA)](#0-contexto-operacional)
2. [Executive One-Pager](#1-executive-one-pager)
3. [Visão Geral e Contexto](#2-visão-geral-e-contexto)
4. [Insights de Cliente e Evidências](#3-insights-de-cliente-e-evidências)
5. [Objetivos e Não-Objetivos](#4-objetivos-e-não-objetivos)
6. [Alternativas Consideradas](#5-alternativas-consideradas)
7. [Personas e Casos de Uso](#6-personas-e-casos-de-uso)
8. [Requisitos](#7-requisitos)
9. [UX & Design](#8-ux--design)
10. [Notas Técnicas](#9-notas-técnicas)
11. [Métricas e Critérios de Sucesso](#10-métricas-e-critérios-de-sucesso)
12. [Riscos e Mitigações](#11-riscos-e-mitigações)
13. [Plano de Rollout](#12-plano-de-rollout) ← SEÇÃO CRÍTICA
14. [Log de Decisões](#13-log-de-decisões)
15. [Narrativa de Sucesso](#14-narrativa-de-sucesso)
16. [Questões Abertas e Premissas](#15-questões-abertas-e-premissas)
17. [Glossário](#16-glossário)

---

## 0. Contexto Operacional

### Ambiente de Desenvolvimento
- **OS recomendado:** macOS ou Linux
- **IDE:** VS Code com GitHub Copilot (Agent Mode)
- **Node.js:** 20 LTS ou superior
- **Gerenciador de pacotes:** npm
- **Deploy:** Netlify (CI/CD via GitHub push para `main`)
- **Repositório:** GitHub (branch `main` = produção)

### Estado Atual do Projeto
Projeto novo — repositório ainda não criado. Este PRD parte do zero.

### Como usar este PRD no fluxo de execução
1. Leia as seções 0–9 para contexto completo antes de qualquer implementação
2. Execute o rollout **subfase por subfase** (Seção 12)
3. Cada subfase referencia um arquivo de diretiva em `directives/`
4. Valide o critério de sucesso de cada subfase antes de avançar
5. Nunca pule subfases — dependências são rígidas

### Arquitetura de Diretivas
```
directives/
├── fase-0.1-project-setup.md
├── fase-0.2-design-tokens.md
├── fase-1.1-layout-shell.md
├── fase-1.2-hero-section.md
├── fase-1.3-services-section.md
├── fase-1.4-social-proof.md
├── fase-1.5-about-section.md
├── fase-1.6-cta-contact.md
├── fase-2.1-blog-integration.md
├── fase-2.2-blog-listing.md
├── fase-2.3-blog-post-page.md
├── fase-3.1-seo-metadata.md
├── fase-3.2-performance.md
└── fase-3.3-deploy-netlify.md
```

---

## 1. Executive One-Pager

| Campo | Detalhe |
|---|---|
| **Produto** | Site institucional + Blog da Fatho Oral Clinic |
| **Problema** | A clínica não possui presença digital própria. Pacientes encontram informações fragmentadas no Instagram/Google. Não há canal de conversão direto nem conteúdo educacional para construção de autoridade. |
| **Objetivo principal** | Criar um site premium que converta visitantes em pacientes agendados via WhatsApp, posicione a clínica como referência em odontologia de alta performance em Moema/SP. |
| **Escopo** | Site institucional (Home, A Clínica, Tratamentos, Resultados, Contato) + Blog integrado ao CMS A2 Creator |
| **Fora do escopo** | Agendamento online automatizado, área do paciente, sistema de prontuário, e-commerce |
| **Métricas de sucesso** | CTR para WhatsApp ≥ 5%, bounce rate < 50%, LCP < 2.5s, posição Google para "Dentista em Moema" na primeira página em 90 dias |
| **Data estimada de lançamento** | A definir com o cliente |

---

## 2. Visão Geral e Contexto

### Por que agora?
A Fatho Oral Clinic tem 4,9 estrelas no Google com avaliações altamente positivas e uma presença ativa no Instagram (5.379 seguidores). A ausência de um site próprio representa uma perda de conversão: potenciais pacientes que pesquisam no Google encontram apenas o perfil do Google Maps, sem uma experiência que transmita o posicionamento premium da clínica.

### Fluxo Atual (com pontos de atrito)
```
Paciente pesquisa "dentista em Moema"
        ↓
Encontra perfil Google Maps → lê avaliações → quer saber mais
        ↓
❌ Sem site para aprofundar → vai para Instagram
        ↓
❌ Feed não é canal de conversão eficiente → abandona
        ↓
❌ Potencial paciente perdido para concorrente com site
```

### Fluxo Alvo (pós-site)
```
Paciente pesquisa "dentista em Moema"
        ↓
Encontra site Fatho no Google (SEO local otimizado)
        ↓
✅ Hero section impactante → sente credibilidade imediata
        ↓
✅ Vê procedimentos, avaliações reais, antes & depois
        ↓
✅ Clica no botão WhatsApp flutuante → agenda consulta
```

### Alinhamento Estratégico
- **Pilar Estética:** Site visualmente premium, alinhado ao conceito "luxo silencioso"
- **Pilar Saúde:** Conteúdo educacional via Blog (autoridade e SEO)
- **Pilar Confiança:** Prova social com avaliações Google em destaque

---

## 3. Insights de Cliente e Evidências

### Pontos de Dor Documentados
- Pacientes com medo de dentista precisam de acolhimento antes mesmo de chegar à clínica — o site deve comunicar isso
- Falta de informação sobre procedimentos específicos e preços (mercado premium não expõe preços; o site direciona para consulta)
- Ausência de galeria "antes & depois" acessível fora do Instagram

### O que já funciona (preservar)
- Identidade visual consolidada: logo FATHO, paleta dourado/off-white/chumbo
- Tom de comunicação: "Não espere sentir dor para ir ao dentista"
- Slogan forte: "Sorrisos autênticos, cuidados de verdade"
- Avaliações Google extremamente positivas (4,9 ★ — 56 avaliações)
- Hashtag de conteúdo: "Mudando Sorrisos, Transformando Vidas"

---

## 4. Objetivos e Não-Objetivos

### Objetivos
- O1: Criar presença digital premium alinhada à identidade visual existente
- O2: Converter visitantes em contatos via WhatsApp (CTA principal)
- O3: Posicionar a clínica no Google para buscas locais de Moema/SP
- O4: Publicar conteúdo educacional via Blog integrado ao CMS A2 Creator
- O5: Transmitir confiança através de prova social (avaliações + antes & depois)

### Não-Objetivos (fora do escopo v1)
- ❌ Sistema de agendamento online automatizado
- ❌ Área restrita do paciente
- ❌ Integração com sistema de gestão de clínica (prontuário)
- ❌ E-commerce ou venda de produtos
- ❌ Chat ao vivo (apenas WhatsApp redirect)
- ❌ Multilíngue (apenas pt-BR)
- ❌ App mobile nativo

---

## 5. Alternativas Consideradas

| Alternativa | Por que rejeitada |
|---|---|
| **WordPress clássico** | Performance inferior; template market gera sites genéricos; não se alinha ao posicionamento premium |
| **Webflow** | Custo recorrente; sem controle de código; CMS proprietário incompatível com A2 Creator |
| **Squarespace / Wix** | Não permite customização suficiente para o nível de design exigido |
| **Site de página única (SPA)** | Prejudica SEO — multi-página é essencial para ranqueamento local |
| **tsParticles** | Rejeitado em favor de Framer Motion com efeitos CSS sutis: partículas podem distrair do conteúdo premium e impactar LCP |

---

## 6. Personas e Casos de Uso

### Persona Principal — "A Paciente Consciente"
- **Nome fictício:** Mariana, 34 anos
- **Contexto:** Mora ou trabalha em Moema/Ibirapuera. Renda acima da média. Valoriza estética e qualidade de vida.
- **Comportamento:** Pesquisa muito antes de decidir. Lê avaliações. Desconfia de clínicas "baratas".
- **Dor:** Medo de dentista + desconforto com ambientes frios e hospitalares
- **Motivação:** Quer um sorriso bonito e cuidados de qualidade em um ambiente acolhedor

### Persona Secundária — "O Pai/Mãe Buscando Odontopediatra"
- **Nome fictício:** Carlos, 40 anos
- **Contexto:** Pai de duas crianças, mora em Moema. Quer clínica especializada e confiável para os filhos.
- **Comportamento:** Busca por "odontopediatra Moema" + lê avaliações detalhadamente
- **Motivação:** Segurança e especialização no atendimento infantil

### Casos de Uso

| ID | Descrição |
|---|---|
| UC-01 | Mariana acessa o site pelo Google, lê sobre clareamento dental, vê avaliações e clica no WhatsApp para agendar |
| UC-02 | Carlos pesquisa odontopediatra em Moema, encontra a página de tratamentos da Fatho e entra em contato |
| UC-03 | Paciente existente indica a clínica e manda o link do site para um amigo |
| UC-04 | Visitante lê artigo do blog sobre "mitos do clareamento" e compartilha nas redes sociais |
| UC-05 | Paciente verifica o endereço e horário de funcionamento antes de ir à clínica |

---

## 7. Requisitos

### Requisitos Funcionais

| ID | Requisito | Prioridade | Objetivo |
|---|---|---|---|
| RF-01 | Exibir botão flutuante de WhatsApp em todas as páginas | Alta | O2 |
| RF-02 | Seção Hero com headline, subheadline e CTA primário | Alta | O2 |
| RF-03 | Listagem de todos os 10 procedimentos com descrição | Alta | O3 |
| RF-04 | Seção de avaliações Google (curadas, estáticas) | Alta | O5 |
| RF-05 | Galeria "Antes & Depois" com modal de visualização | Alta | O5 |
| RF-06 | Formulário/botão de contato linkando para WhatsApp | Alta | O2 |
| RF-07 | Blog integrado ao CMS A2 Creator via API | Alta | O4 |
| RF-08 | Página individual de post do blog renderizando HTML do CMS | Alta | O4 |
| RF-09 | Sitemap.xml gerado automaticamente incluindo posts do blog | Alta | O3 |
| RF-10 | Página "A Clínica" com apresentação do espaço e equipe | Média | O1 |
| RF-11 | Seção de localização com endereço e link Google Maps | Média | O5 |
| RF-12 | Meta tags SEO (title, description, OG) por página | Alta | O3 |
| RF-13 | robots.txt configurado | Média | O3 |
| RF-14 | Fallback no blog quando CMS está offline | Alta | O4 |
| RF-15 | ISR a cada 60s para páginas do blog | Alta | O4 |

### Requisitos Não-Funcionais

| ID | Requisito | Meta |
|---|---|---|
| RNF-01 | LCP (Largest Contentful Paint) | < 2,5s |
| RNF-02 | CLS (Cumulative Layout Shift) | < 0,1 |
| RNF-03 | Lighthouse Performance Score | ≥ 90 |
| RNF-04 | Lighthouse SEO Score | ≥ 95 |
| RNF-05 | Lighthouse Accessibility Score | ≥ 85 |
| RNF-06 | Imagens no formato WebP com lazy loading | Obrigatório |
| RNF-07 | API key do CMS nunca exposta no cliente | Obrigatório |
| RNF-08 | Responsivo: mobile-first, testado em 375px–1440px | Obrigatório |
| RNF-09 | HTTPS via Netlify | Obrigatório |

### Critérios de Aceitação (Gherkin)

```gherkin
Feature: Conversão via WhatsApp

  Scenario: Visitante clica no botão flutuante de WhatsApp
    Given o visitante está em qualquer página do site
    When ele clica no botão flutuante de WhatsApp
    Then é redirecionado para o WhatsApp com número (11) 96618-1448
    And uma mensagem pré-preenchida é sugerida

  Scenario: Blog sem conexão com CMS
    Given o CMS A2 Creator está inacessível
    When o visitante acessa /blog
    Then vê uma mensagem amigável "Novos artigos em breve"
    And o site não retorna erro 500

  Scenario: Post do blog carregado via slug
    Given existe um post publicado com slug "cuidados-pos-clareamento"
    When o visitante acessa /blog/cuidados-pos-clareamento
    Then vê o título, imagem de capa, conteúdo HTML sanitizado e data de publicação
```

---

## 8. UX & Design

### Conceito Visual — "Luxo Silencioso"
O site deve comunicar **sofisticação através da contenção**: espaço em branco generoso, tipografia com personalidade, micro-animações elegantes. Nenhum elemento deve gritar — tudo deve sussurar com autoridade.

### Paleta de Cores (Tokens CSS)
```css
--color-gold:        #B8973E;   /* Dourado fosco premium — detalhes, hovers, linhas */
--color-gold-light:  #D4AF6A;   /* Dourado claro — gradientes sutis */
--color-champagne:   #F5F0E8;   /* Off-white quente — fundo principal */
--color-cream:       #EDE8DC;   /* Creme — fundos de seção alternada */
--color-charcoal:    #1C1C1C;   /* Quase-preto — títulos e textos primários */
--color-slate:       #4A4A4A;   /* Cinza escuro — textos secundários */
--color-white:       #FFFFFF;   /* Branco puro — cards, modais */
```

### Tipografia
```css
/* Títulos — Cormorant Garamond (serifada elegante, evoca tradição e luxo) */
font-family: 'Cormorant Garamond', serif;
/* Peso: 300 (light), 400 (regular), 600 (semi-bold) */

/* Corpo e UI — DM Sans (clean, moderna, excelente legibilidade) */
font-family: 'DM Sans', sans-serif;
/* Peso: 300, 400, 500 */
```

> **Justificativa:** Cormorant Garamond traz a elegância serifada do logo FATHO sem ser pesada. DM Sans garante leiturabilidade perfeita no corpo, sem o clichê do Inter/Montserrat.

### Efeitos e Animações
- **Fade-in com translateY** nas seções ao entrar no viewport (Framer Motion `whileInView`)
- **Hover dourado** em todos os CTAs: borda e texto mudam para `--color-gold`
- **Linha dourada animada** como separador entre seções (width 0→100% ao entrar na viewport)
- **Cursor personalizado** sutil (círculo dourado translúcido no desktop)
- **Parallax leve** na imagem do Hero (deslocamento de 20px no scroll)
- **Modal suave** na galeria Antes & Depois (overlay escuro com scale-in)
- **Sem partículas** — o efeito de atmosfera será criado com grain texture CSS + gradiente radial suave no Hero

### Estrutura de Navegação
```
/                     → Home (A Experiência Fatho)
/a-clinica            → A Clínica (espaço + equipe)
/tratamentos          → Todos os procedimentos
/tratamentos/[slug]   → Página individual do procedimento (futuro — v2)
/resultados           → Galeria Antes & Depois
/blog                 → Listagem de artigos
/blog/[slug]          → Post individual
/contato              → Contato + mapa + WhatsApp
```

### Estrutura da Home (Seções em ordem)
1. **Navbar** — Logo à esquerda, links à direita, CTA "Agendar" dourado
2. **Hero** — Fullscreen, imagem de alta qualidade, headline + slogan + CTA
3. **Social Proof Strip** — "4,9 ★ no Google · +56 avaliações · Moema, SP"
4. **Tratamentos** — Grid 3 colunas, ícones lineares dourados, 10 procedimentos
5. **Sobre a Clínica** — Split layout (imagem + texto), CTA para /a-clinica
6. **Antes & Depois** — Galeria com modal, fundo creme
7. **Depoimentos** — 3–4 avaliações Google curadas em cards elegantes
8. **Blog Preview** — 3 últimos posts do CMS
9. **CTA Final** — Seção escura com headline forte + botão WhatsApp
10. **Footer** — Logo, links, endereço, redes sociais, horários

### Botão WhatsApp Flutuante
- Posição: `fixed bottom-6 right-6` (mobile) / `fixed bottom-8 right-8` (desktop)
- Estilo: círculo verde WhatsApp com ícone branco + pulse animation suave
- Link: `https://wa.me/5511966181448?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Fatho%20Oral%20Clinic.`

### Edge Cases de UI
- Imagem do CMS `null` → fallback para placeholder dourado com logo Fatho
- Post sem `seo_description` → usa início do `content` truncado a 160 chars
- Grid de tratamentos em mobile → 1 coluna (swipeable carousel é v2)
- Galeria sem imagens → seção oculta automaticamente

---

## 9. Notas Técnicas

### Stack Completa

| Camada | Tecnologia | Versão |
|---|---|---|
| Framework | Next.js App Router | 14.x |
| Estilização | Tailwind CSS | 3.x |
| Animações | Framer Motion | 11.x |
| Efeito visual | CSS grain texture + Framer Motion | — |
| Fontes | next/font (Google Fonts) | nativo |
| Ícones | Lucide React | latest |
| Deploy | Netlify | — |
| CI/CD | GitHub (push to main) | — |
| CMS | A2 Creator (A2Agency) | — |
| SEO | next-sitemap | 4.x |

### Arquitetura de Arquivos
```
fatho-oral-clinic/
├── app/
│   ├── layout.tsx              # RootLayout: fontes, WhatsApp flutuante, metadata base
│   ├── page.tsx                # Home
│   ├── a-clinica/
│   │   └── page.tsx
│   ├── tratamentos/
│   │   └── page.tsx
│   ├── resultados/
│   │   └── page.tsx
│   ├── blog/
│   │   ├── page.tsx            # Listagem de posts
│   │   └── [slug]/
│   │       └── page.tsx        # Post individual
│   ├── contato/
│   │   └── page.tsx
│   └── sitemap.ts              # Geração automática de sitemap
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── SocialProofStrip.tsx
│   │   ├── TreatmentsGrid.tsx
│   │   ├── AboutPreview.tsx
│   │   ├── BeforeAfterGallery.tsx
│   │   ├── Testimonials.tsx
│   │   ├── BlogPreview.tsx
│   │   └── FinalCTA.tsx
│   ├── blog/
│   │   ├── PostCard.tsx
│   │   └── PostBody.tsx
│   └── ui/
│       ├── GoldDivider.tsx     # Linha dourada animada
│       ├── SectionTitle.tsx    # Título de seção padronizado
│       └── CustomCursor.tsx    # Cursor dourado (desktop only)
├── lib/
│   └── cms.ts                  # Integração A2 Creator (getAllPosts, getPostBySlug)
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── before-after/
│   │   └── clinic/
│   └── favicon/
├── styles/
│   └── globals.css             # Design tokens CSS, grain texture, custom cursor
├── directives/                 # Diretivas de execução por subfase
├── .env.local                  # Variáveis de ambiente (não versionado)
├── .env.example                # Template de variáveis
├── .gitignore
├── netlify.toml
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

### Integração CMS A2 Creator

```typescript
// lib/cms.ts — implementação completa documentada em BLOG-CMS-INTEGRATION.md

// Variáveis de ambiente (server-only — NUNCA NEXT_PUBLIC_)
CMS_API_URL=https://a2-creator.netlify.app
CMS_SITE_ID=3b5e3eef-67d8-400d-9b3d-247ce966049d
CMS_API_KEY=<ver .env.local>

// Endpoint
GET /api/posts?site_id={id}&api_key={key}&page={n}

// Funções exportadas
getAllPosts()          → Post[]    (máx 5 páginas / 100 posts)
getPostBySlug(slug)   → Post | null

// ISR
export const revalidate = 60  // em todas as páginas de blog
```

### Variáveis de Ambiente

```env
# Públicas (expostas no cliente)
NEXT_PUBLIC_SITE_URL=https://fatho.com.br
NEXT_PUBLIC_WHATSAPP_NUMBER=5511966181448
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/fathooralclinic
NEXT_PUBLIC_GOOGLE_MAPS_URL=https://maps.google.com/?q=Alameda+dos+Nhambiquaras+881+Moema+SP

# Privadas (server-only)
CMS_API_URL=https://a2-creator.netlify.app
CMS_SITE_ID=3b5e3eef-67d8-400d-9b3d-247ce966049d
CMS_API_KEY=<segredo — ver .env.local>
```

### netlify.toml

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "20"
```

### SEO Local — Keywords Prioritárias
- "Dentista em Moema"
- "Clínica odontológica Moema"
- "Implante dentário Moema SP"
- "Clareamento dental São Paulo"
- "Odontopediatra Moema"
- "Facetas dentárias São Paulo"

---

## 10. Métricas e Critérios de Sucesso

| KPI | Meta | Como medir |
|---|---|---|
| CTR botão WhatsApp | ≥ 5% dos visitantes únicos | Google Analytics 4 (evento click) |
| Bounce Rate | < 50% | GA4 |
| LCP | < 2,5s | Lighthouse / PageSpeed Insights |
| Lighthouse Performance | ≥ 90 | Lighthouse CI no deploy |
| Lighthouse SEO | ≥ 95 | Lighthouse CI no deploy |
| Posição Google "Dentista em Moema" | Top 10 em 90 dias | Google Search Console |
| Tempo médio na página | > 1min 30s | GA4 |
| Posts do blog indexados | 100% dos posts publicados | GSC Coverage |

---

## 11. Riscos e Mitigações

| Risco | Severidade | Mitigação |
|---|---|---|
| CMS A2 Creator offline durante build | Alta | Fallback implementado (array vazio + mensagem amigável); ISR de 60s mantém versão anterior |
| API key exposta acidentalmente | Alta | Variável server-only; `NEXT_PUBLIC_` proibido; `.gitignore` rigoroso; revisão no PR |
| Imagens de alta qualidade degradando performance | Alta | WebP obrigatório; `next/image` com lazy loading; tamanhos responsivos definidos |
| Slug de post do blog conflitando com rota do site | Média | Namespacing: todos os posts vivem em `/blog/[slug]` — slugs de páginas nunca conflitam |
| Ausência de imagens reais do cliente no launch | Média | Placeholders profissionais com cor da marca até entrega das fotos; site lança com fotos stock premium |
| SEO sem conteúdo indexável no blog | Baixa | Ao menos 3 posts publicados antes do lançamento para indexação inicial |

---

## 12. Plano de Rollout

> **Regra de ouro:** cada subfase = 1 diretiva = 1 sessão Copilot Agent Mode. Valide o critério de sucesso antes de avançar.

---

### FASE 0 — Fundação do Projeto
**Estado ao final da Fase 0:** Projeto Next.js 14 funcionando localmente, design tokens configurados, estrutura de pastas criada, variáveis de ambiente prontas. `npm run dev` sem erros.

---

#### Fase 0.1 — Setup do Projeto e Configuração Base
**Diretiva:** `directives/fase-0.1-project-setup.md`

**Objetivo:** Criar o projeto Next.js 14 com App Router, instalar dependências, configurar Tailwind CSS, Framer Motion, next/font, Lucide React e netlify.toml.

**Deliverables:**
- `package.json` com todas as dependências instaladas
- `tailwind.config.ts` com configuração base
- `next.config.js` com configurações de imagem e performance
- `netlify.toml` configurado para deploy Next.js
- `.env.example` com todas as variáveis documentadas
- `.gitignore` com `.env.local` e `.next/` incluídos
- Estrutura de pastas criada (`app/`, `components/`, `lib/`, `public/`, `directives/`)

**Critério de sucesso:** `npm run dev` roda sem erros. Acessar `http://localhost:3000` retorna a página padrão do Next.js. `.env.local` não aparece em `git status`.

---

#### Fase 0.2 — Design Tokens e Configuração Visual Global
**Diretiva:** `directives/fase-0.2-design-tokens.md`

**Objetivo:** Implementar o sistema de design completo: tokens CSS, tipografia (Cormorant Garamond + DM Sans via next/font), paleta de cores no Tailwind, grain texture e reset global.

**Deliverables:**
- `styles/globals.css` com variáveis CSS (`--color-gold`, `--color-champagne`, etc.), grain texture CSS, reset customizado
- `tailwind.config.ts` atualizado com cores customizadas mapeando os tokens CSS
- `app/layout.tsx` com `next/font` carregando Cormorant Garamond e DM Sans
- Página temporária de teste de tipografia em `/` para validação visual

**Critério de sucesso:** Acessar `http://localhost:3000` exibe um heading em Cormorant Garamond dourado sobre fundo champagne. Os tokens CSS aparecem no DevTools do browser.

---

### FASE 1 — Site Institucional
**Estado ao final da Fase 1:** Todas as páginas institucionais implementadas com design completo, animações Framer Motion, conteúdo real da clínica e botão WhatsApp flutuante.

---

#### Fase 1.1 — Layout Shell: Navbar, Footer e WhatsApp Flutuante
**Diretiva:** `directives/fase-1.1-layout-shell.md`

**Objetivo:** Implementar o `RootLayout` com Navbar responsiva, Footer completo e botão WhatsApp flutuante que aparece em todas as páginas.

**Deliverables:**
- `components/layout/Navbar.tsx` — logo FATHO à esquerda, links à direita, CTA "Agendar" dourado, menu hamburguer mobile
- `components/layout/Footer.tsx` — logo, links, endereço (Alameda dos Nhambiquaras, 881), horários (Seg/Ter 09:30–18:30 · Qua/Qui/Sex 08:30–19:30 · Sáb 09:30–14:00), redes sociais
- `components/layout/WhatsAppButton.tsx` — botão fixo com pulse animation, link pré-preenchido
- `app/layout.tsx` atualizado com Navbar e Footer envolvendo o conteúdo
- `components/ui/GoldDivider.tsx` — linha dourada animada reutilizável

**Critério de sucesso:** Navbar aparece em todas as páginas. Botão WhatsApp está fixo no canto inferior direito. Clicar no botão abre WhatsApp com mensagem pré-preenchida. Menu mobile abre/fecha corretamente.

---

#### Fase 1.2 — Hero Section
**Diretiva:** `directives/fase-1.2-hero-section.md`

**Objetivo:** Implementar a seção Hero fullscreen com headline, slogan, CTA, imagem de fundo e efeito parallax leve.

**Deliverables:**
- `components/home/Hero.tsx` — fullscreen, headline "Sorrisos Autênticos, Cuidados de Verdade", CTA duplo (Agendar + Conhecer)
- Efeito parallax leve na imagem com Framer Motion `useScroll` + `useTransform`
- Animação de entrada: headline e CTA com fade-in + slideUp (Framer Motion)
- `components/home/SocialProofStrip.tsx` — strip abaixo do hero: "4,9 ★ · +56 avaliações Google · Moema, SP"
- Imagem hero placeholder profissional (será substituída por foto real do cliente)

**Critério de sucesso:** Hero ocupa 100vh. Parallax funciona ao rolar. Animações de entrada disparam ao carregar. Strip de prova social aparece logo abaixo. CTA "Agendar" leva ao WhatsApp.

---

#### Fase 1.3 — Seção de Tratamentos
**Diretiva:** `directives/fase-1.3-services-section.md`

**Objetivo:** Implementar grid de todos os 10 procedimentos com ícones lineares dourados, título, descrição curta e hover elegante.

**Deliverables:**
- `components/home/TreatmentsGrid.tsx` — grid 3 colunas (desktop) / 1 coluna (mobile)
- Dados dos 10 procedimentos em `lib/treatments.ts`: Limpeza, Restauração, Canal, Extração, Clareamento, Implantes, Botox, Próteses Fixas, Próteses Móveis, Odontopediatria
- Ícones Lucide React para cada procedimento
- Hover: card levanta levemente com sombra dourada sutil (Framer Motion `whileHover`)
- Animação stagger de entrada dos cards (cada card entra com 0.1s de delay entre si)

**Critério de sucesso:** Todos os 10 procedimentos aparecem no grid. Em mobile, exibe 1 coluna. Hover funciona com animação suave. Cards entram em sequência ao rolar até a seção.

---

#### Fase 1.4 — Depoimentos e Prova Social
**Diretiva:** `directives/fase-1.4-social-proof.md`

**Objetivo:** Implementar seção de depoimentos com avaliações Google curadas e rating visual.

**Deliverables:**
- `components/home/Testimonials.tsx` — 4 cards de depoimento com nome, estrelas, texto e badge "Google"
- Depoimentos curados (estáticos) baseados nas avaliações reais da clínica
- Layout: grid 2x2 desktop, 1 coluna mobile
- Fundo da seção: `--color-cream` para contrastar com seções adjacentes
- Animação: fade-in com stagger ao entrar no viewport

**Critério de sucesso:** 4 depoimentos aparecem com 5 estrelas douradas cada. Layout responsivo funciona em 375px. Animação de entrada funciona ao rolar.

---

#### Fase 1.5 — Seção Sobre + Galeria Antes & Depois
**Diretiva:** `directives/fase-1.5-about-section.md`

**Objetivo:** Implementar preview "Sobre a Clínica" e galeria de resultados com modal.

**Deliverables:**
- `components/home/AboutPreview.tsx` — split layout: imagem clínica à esquerda, texto + CTA à direita
- `components/home/BeforeAfterGallery.tsx` — grid de 4–6 pares antes/depois
- Modal de visualização com overlay escuro e navegação entre fotos
- Placeholders visuais profissionais para imagens pendentes do cliente
- `app/resultados/page.tsx` — página completa da galeria (versão expandida)
- `app/a-clinica/page.tsx` — página completa sobre a clínica

**Critério de sucesso:** Modal abre ao clicar em uma imagem. ESC e clique fora fecham o modal. Galeria exibe placeholders dignos enquanto aguarda fotos reais.

---

#### Fase 1.6 — CTA Final, Contato e Blog Preview
**Diretiva:** `directives/fase-1.6-cta-contact.md`

**Objetivo:** Implementar seção CTA final escura, página de contato e preview dos últimos posts do blog na Home.

**Deliverables:**
- `components/home/FinalCTA.tsx` — seção escura (`--color-charcoal`), headline forte "Pronto para Transformar seu Sorriso?", botão dourado WhatsApp
- `components/home/BlogPreview.tsx` — 3 últimos posts via `getAllPosts()`, cards com thumbnail, título e data
- `app/contato/page.tsx` — endereço completo, horários, link Google Maps, botão WhatsApp principal
- `app/tratamentos/page.tsx` — listagem completa de todos os procedimentos com descrições detalhadas

**Critério de sucesso:** CTA final aparece antes do footer. Blog preview carrega posts reais do CMS (ou mostra placeholder se offline). Página de contato exibe todas as informações corretas.

---

### FASE 2 — Blog Integrado ao CMS
**Estado ao final da Fase 2:** Blog totalmente funcional, buscando posts do A2 Creator, com listagem paginada, páginas individuais, ISR configurado e fallback de erro.

---

#### Fase 2.1 — Integração com CMS A2 Creator
**Diretiva:** `directives/fase-2.1-blog-integration.md`

**Objetivo:** Implementar `lib/cms.ts` completo com todas as funções de integração, tipagem TypeScript e tratamento de erros.

**Deliverables:**
- `lib/cms.ts` com: `getCmsConfig()`, `createPostsUrl()`, `getPostsPage()`, `getAllPosts()`, `getPostBySlug()`
- Tipagem completa: interface `Post`, `PostsResponse`, `CmsConfig`
- Tratamento de erro robusto (retorna array vazio, nunca quebra o build)
- ISR: `export const revalidate = 60` nas páginas do blog
- Limite máximo de 5 páginas (100 posts) no `getAllPosts()`
- Teste manual: `curl` da API documentado no arquivo de diretiva

**Critério de sucesso:** Rodar `getAllPosts()` em um script Node temporário retorna array de posts. `getPostBySlug('slug-inexistente')` retorna `null` sem erro. Com `CMS_API_URL` errada, a função retorna `[]` sem quebrar.

---

#### Fase 2.2 — Página de Listagem do Blog
**Diretiva:** `directives/fase-2.2-blog-listing.md`

**Objetivo:** Implementar a página `/blog` com grid de posts, PostCard component e estado de fallback.

**Deliverables:**
- `app/blog/page.tsx` — Server Component, chama `getAllPosts()`, passa para grid
- `components/blog/PostCard.tsx` — thumbnail (ou placeholder dourado), título, excerpt (seo_description), data formatada em pt-BR, link para `/blog/[slug]`
- Grid responsivo: 3 colunas desktop, 2 tablet, 1 mobile
- Estado vazio: "Novos artigos em breve" com ícone e layout elegante
- Animação de entrada nos cards com stagger (Framer Motion)

**Critério de sucesso:** `/blog` exibe posts reais do CMS. Se CMS offline, exibe mensagem de fallback elegante sem erro 500. Cada card linka corretamente para `/blog/[slug]`.

---

#### Fase 2.3 — Página Individual do Post
**Diretiva:** `directives/fase-2.3-blog-post-page.md`

**Objetivo:** Implementar a página `/blog/[slug]` com renderização do HTML do post, metadados SEO e navegação de volta.

**Deliverables:**
- `app/blog/[slug]/page.tsx` — chama `getPostBySlug()`, retorna `notFound()` se null
- `generateStaticParams()` gerando rotas estáticas para todos os posts no build
- `generateMetadata()` usando `seo_title` e `seo_description` do post
- `components/blog/PostBody.tsx` — renderiza `content` HTML sanitizado com estilos tipográficos Tailwind prose
- Imagem de capa fullwidth com `next/image`
- Breadcrumb: Home → Blog → [Título do Post]
- Botão "Voltar para o Blog"

**Critério de sucesso:** Acessar `/blog/[slug-real]` renderiza o post completo. `<title>` da página usa `seo_title` do CMS. Slug inválido retorna 404 elegante. HTML do conteúdo é renderizado corretamente (não aparece como texto bruto).

---

### FASE 3 — SEO, Performance e Deploy
**Estado ao final da Fase 3:** Site publicado em produção no Netlify, com Lighthouse ≥ 90, sitemap gerado, robots.txt configurado e metadados SEO em todas as páginas.

---

#### Fase 3.1 — SEO: Metadados, Sitemap e Robots
**Diretiva:** `directives/fase-3.1-seo-metadata.md`

**Objetivo:** Implementar metadata API do Next.js em todas as páginas, gerar sitemap.xml dinâmico e configurar robots.txt.

**Deliverables:**
- `app/layout.tsx` — metadata base (title template, description padrão, OG image, viewport)
- Metadata específica por página: Home, A Clínica, Tratamentos, Resultados, Contato
- `app/sitemap.ts` — gera URLs de todas as páginas estáticas + posts do blog via `getAllPosts()`
- `app/robots.ts` — permite indexação de tudo exceto `/api/`
- Structured Data (JSON-LD) na Home: `LocalBusiness` com endereço, telefone, horários, avaliação

**Critério de sucesso:** `http://localhost:3000/sitemap.xml` retorna XML válido com todas as URLs incluindo posts do blog. `http://localhost:3000/robots.txt` retorna conteúdo correto. DevTools → Elements mostra `<title>` e `<meta description>` corretos em cada página.

---

#### Fase 3.2 — Otimização de Performance
**Diretiva:** `directives/fase-3.2-performance.md`

**Objetivo:** Garantir Lighthouse Performance ≥ 90 com otimização de imagens, fontes e bundle.

**Deliverables:**
- Todas as imagens usando `next/image` com `width`, `height`, `priority` (hero) e `loading="lazy"` (demais)
- Imagens convertidas para WebP em `public/images/`
- `next.config.js` com `images.formats: ['image/webp']` e domínios do CMS permitidos
- Fontes com `display: 'swap'` e preload configurado
- Bundle analyzer rodado (`@next/bundle-analyzer`) e resultado documentado
- Qualquer componente pesado movido para dynamic import com `next/dynamic`

**Critério de sucesso:** Lighthouse Performance ≥ 90 em modo incógnito. LCP < 2,5s medido no PageSpeed Insights. CLS < 0,1. Nenhuma imagem sem `width` e `height`.

---

#### Fase 3.3 — Deploy em Produção no Netlify
**Diretiva:** `directives/fase-3.3-deploy-netlify.md`

**Objetivo:** Configurar repositório GitHub, variáveis de ambiente no Netlify e realizar o primeiro deploy de produção.

**Deliverables:**
- Repositório GitHub criado e código commitado
- Netlify conectado ao repositório (deploy automático no push para `main`)
- Todas as variáveis de ambiente configuradas no Netlify (Settings → Build & Deploy → Environment)
- `@netlify/plugin-nextjs` instalado e `netlify.toml` validado
- Domínio customizado configurado (se disponível) ou subdomínio Netlify temporário
- Primeiro deploy bem-sucedido validado

**Critério de sucesso:** Push para `main` dispara deploy automático. URL de produção carrega o site completo. Variáveis de ambiente do CMS funcionam em produção (blog carrega posts). Netlify não mostra erros de build.

---

## 13. Log de Decisões

| Data | Decisão | Justificativa |
|---|---|---|
| 2026-05-12 | Tipografia: Cormorant Garamond + DM Sans | Cormorant traz elegância serifada alinhada ao logo FATHO; DM Sans oferece leiturabilidade sem o clichê do Montserrat/Inter |
| 2026-05-12 | Sem tsParticles — substituído por grain texture CSS | Partículas podem distrair em site de serviço premium e impactam LCP; grain texture cria atmosfera sem custo de performance |
| 2026-05-12 | Blog via ISR (60s) em vez de SSR | Balance perfeito entre velocidade (HTML estático) e atualização automática de conteúdo |
| 2026-05-12 | CTA principal = WhatsApp (não formulário) | Alinhado ao comportamento real dos pacientes em clínicas premium brasileiras; conversão direta e rápida |
| 2026-05-12 | API key do CMS server-only | Segurança: nunca expor credenciais no cliente via `NEXT_PUBLIC_` |
| 2026-05-12 | Sem agendamento online v1 | Fora do escopo; requer integração com sistema de gestão que a clínica usa internamente |

---

## 14. Narrativa de Sucesso

É uma terça-feira às 13h. Mariana, 34 anos, sente uma sensibilidade em um dente enquanto almoça no Itaim. Pega o celular, pesquisa "dentista em Moema" — e o site da Fatho Oral Clinic aparece no topo.

Ela clica. A tela abre com uma foto linda de uma mulher sorrindo naturalmente. Lê: *"Sorrisos autênticos, cuidados de verdade."* Desce a página — vê os procedimentos, os depoimentos com 5 estrelas, os resultados reais. Em 90 segundos, já confiou o suficiente.

Clica no botão verde do WhatsApp. A mensagem já vem pré-escrita: *"Olá! Gostaria de agendar uma consulta na Fatho Oral Clinic."*

Ela só precisa apertar enviar.

---

## 15. Questões Abertas e Premissas

### Questões Abertas
| ID | Questão | Impacto | Status |
|---|---|---|---|
| Q-01 | O cliente tem fotos profissionais do espaço e da equipe? | Alto | ✅ Resolvido — algumas fotos já disponíveis; demais serão providenciadas pelo cliente. Placeholders documentados por posição no layout. |
| Q-02 | Há imagens de antes & depois já aprovadas para publicação? | Alto | ✅ Resolvido — imagens serão adicionadas pelo cliente diretamente no site após o desenvolvimento. LGPD confirmada. |
| Q-03 | O domínio `fatho.com.br` já está registrado? | Médio | ✅ Resolvido — domínio será comprado posteriormente. Deploy inicial usa subdomínio Netlify (`fatho.netlify.app`). |
| Q-04 | A RT Fernanda Albuquerque deve ser apresentada como responsável técnica na página A Clínica? | Baixo | ⏳ Aguarda confirmação do cliente |
| Q-05 | O cliente deseja Google Analytics 4? | Baixo | ⏳ Aguarda confirmação do cliente — pode ser adicionado em post-launch |

### Premissas Explícitas
- P-01: O CMS A2 Creator permanecerá ativo durante e após o desenvolvimento
- P-02: O número de WhatsApp (11) 96618-1448 é o canal oficial de agendamento
- P-03: O site será em pt-BR apenas
- P-04: As avaliações Google exibidas serão curadas manualmente (não integração API real)
- P-05: Framer Motion é suficiente para todas as animações necessárias (sem GSAP)
- P-06: Domínio de produção inicial será subdomínio Netlify; domínio próprio configurado posteriormente
- P-07: Imagens reais (clínica, equipe, antes/depois) serão inseridas pelo cliente após entrega do desenvolvimento — o PRD documenta a posição exata de cada imagem no layout
- P-08: Conformidade LGPD das imagens de pacientes confirmada pelo cliente

---

## 16. Glossário

| Termo | Definição |
|---|---|
| **Diretiva** | Arquivo Markdown em `directives/` que contém instruções de implementação para uma subfase específica, legível por humano e agente IA |
| **Subfase** | Unidade mínima de trabalho do rollout, implementável em uma única sessão Copilot Agent Mode (30–90 min) |
| **ISR** | Incremental Static Regeneration — técnica Next.js que gera páginas estáticas e as revalida periodicamente em background |
| **LCP** | Largest Contentful Paint — métrica de performance que mede tempo até o maior elemento visível carregar |
| **CLS** | Cumulative Layout Shift — métrica que mede instabilidade visual do layout durante carregamento |
| **A2 Creator** | CMS próprio da A2Agency usado para gerenciar posts do blog da Fatho Oral Clinic |
| **App Router** | Sistema de roteamento do Next.js 14 baseado em pastas dentro de `app/`, com suporte nativo a Server Components |
| **Server Component** | Componente React renderizado no servidor, sem acesso a APIs do browser — usado para fetch do CMS com segurança |
| **Luxo Silencioso** | Conceito estético do site: sofisticação através da contenção — espaço em branco, tipografia elegante, paleta restrita |
| **CTA** | Call to Action — elemento (botão, link) que convida o usuário a tomar uma ação específica |
| **OG** | Open Graph — protocolo de metadados para redes sociais (Facebook, WhatsApp preview de links) |
| **JSON-LD** | Formato de dados estruturados para SEO, interpretado pelo Google para enriquecer resultados de busca |
| **WebP** | Formato de imagem moderno com compressão superior ao JPEG/PNG, suportado por todos os browsers modernos |
