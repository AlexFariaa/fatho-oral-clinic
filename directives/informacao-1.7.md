# Fase 1.7 — Páginas Individuais de Tratamento

## Visão Geral
Criar 10 páginas individuais de tratamento como mini LPs em `/tratamentos/[slug]`. Cada página segue o mesmo template com conteúdo específico do procedimento.

Esta é a diretiva-mãe. As fases 1.7.1 a 1.7.10 são instâncias deste template.

---

## Estrutura de Arquivos

```
app/
└── tratamentos/
    ├── page.tsx              # já existe — listagem de todos
    └── [slug]/
        └── page.tsx          # novo — página individual

components/
└── treatments/
    ├── TreatmentHero.tsx     # hero da página do tratamento
    ├── TreatmentOverview.tsx # o que é + para quem é (split layout)
    ├── TreatmentGallery.tsx  # galeria filtrada por categoria
    ├── DoctorCard.tsx        # card do profissional responsável
    └── TreatmentCTA.tsx      # CTA final com mensagem específica

lib/
└── before-after.ts           # atualizar: adicionar campo category em cada caso
```

---

## Atualização em `lib/before-after.ts`

Adicionar campo `category` em cada `BeforeAfterCase`:

```typescript
export interface BeforeAfterCase {
  id: string
  label: string
  category: string   // ← NOVO — deve corresponder ao slug do tratamento
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
}

// Exemplo:
{
  id: '01',
  label: 'Faceta de Resina Estratificada',
  category: 'restauracao',   // ← slug do tratamento
  beforeSrc: '/images/before-after/case-01-before.webp',
  afterSrc:  '/images/before-after/case-01-after.webp',
  ...
}
```

---

## Template da Mini LP (estrutura de todas as 10 páginas)

```
[ TREATMENT HERO ]
  → Fundo charcoal com grain overlay
  → Ícone do tratamento (Lucide, dourado, grande)
  → Breadcrumb: Início > Tratamentos > [Nome]
  → Título do tratamento (Cormorant display-lg, branco)
  → Subtítulo curto (DM Sans, white/60)

[ TREATMENT OVERVIEW ]
  → Split layout — texto à esquerda, imagem/ícone decorativo à direita
  → Bloco "O que é": título + parágrafo com fullDescription
  → Bloco "Para quem é indicado": lista com 3–4 bullets (ícone CheckCircle dourado)
  → Fundo: bg-champagne

[ TREATMENT GALLERY ]
  → Título: "Resultados" (só exibir se houver casos filtrados para este tratamento)
  → Grid de pares antes/depois filtrados por category === slug
  → Mesmo modal da galeria principal (reutilizar lógica)
  → Se não houver casos: seção oculta (não exibir seção vazia)
  → Fundo: bg-charcoal

[ DOCTOR CARD ]
  → Fundo: bg-cream
  → Split layout: foto à esquerda, dados à direita
  → Foto: /images/team/team-main.webp (placeholder)
  → Supertítulo: "EQUIPE" (DM Sans uppercase tracking-widest text-gold)
  → Nome: "Dra. [Nome]" (Cormorant display-md text-charcoal)
  → CRO: "CRO [número]" (DM Sans text-sm text-slate)
  → Bio: "Profissional comprometida com excelência clínica, estética natural
          e atendimento humanizado para todas as fases do tratamento odontológico."
  → Localização: ícone MapPin + "Moema, São Paulo"

[ TREATMENT CTA ]
  → Fundo: bg-charcoal (mesmo padrão do FinalCTA da Home)
  → Headline: "Pronto para cuidar do seu [tratamento]?"
  → Subtítulo: "Agende sua avaliação e descubra o tratamento ideal para você."
  → Botão: "Agendar pelo WhatsApp"
  → Mensagem WhatsApp específica por tratamento (ver cada diretiva)
  → Linha dourada no topo: border-t border-gold/30 (separador do footer)
```

---

## Componentes Reutilizáveis a Criar

### `components/treatments/DoctorCard.tsx`
```tsx
// Server Component
// Sempre placeholder — nome e CRO serão preenchidos pelo cliente
// Foto: /images/team/team-main.webp com SafeImage (fallback digno)
// Layout idêntico ao que já existe em /a-clinica
// Reutilizável em todas as 10 páginas sem props obrigatórias
```

### `components/treatments/TreatmentCTA.tsx`
```tsx
// Client Component (Framer Motion)
interface TreatmentCTAProps {
  treatmentName: string   // ex: "Limpeza"
  whatsappMessage: string // mensagem pré-codificada para o WhatsApp
}

// Link WhatsApp:
// `https://wa.me/5511966181448?text=${encodeURIComponent(whatsappMessage)}`
```

### `components/treatments/TreatmentGallery.tsx`
```tsx
// Client Component (modal + Framer Motion)
interface TreatmentGalleryProps {
  category: string  // slug do tratamento — filtra cases automaticamente
}

// Importa todos os cases de lib/before-after.ts
// Filtra: cases.filter(c => c.category === category)
// Se filtrado.length === 0: retorna null (não renderiza nada)
// Se filtrado.length > 0: renderiza grid + modal (mesmo padrão da BeforeAfterGallery)
```

---

## Rota Dinâmica: `app/tratamentos/[slug]/page.tsx`

```tsx
import { treatments } from '@/lib/treatments'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }) {
  const treatment = treatments.find(t => t.slug === params.slug)
  if (!treatment) return {}
  return {
    title: treatment.name,
    description: treatment.fullDescription.slice(0, 160),
  }
}

export default function TreatmentPage({ params }) {
  const treatment = treatments.find(t => t.slug === params.slug)
  if (!treatment) notFound()

  return (
    <>
      <TreatmentHero treatment={treatment} />
      <TreatmentOverview treatment={treatment} />
      <TreatmentGallery category={treatment.slug} />
      <DoctorCard />
      <TreatmentCTA
        treatmentName={treatment.name}
        whatsappMessage={`Olá! Tenho interesse no tratamento de ${treatment.name} da Fatho Oral Clinic.`}
      />
    </>
  )
}
```

---

## Atualização em `lib/treatments.ts`

Adicionar campo `indication` em cada tratamento (bullets "para quem é indicado"):

```typescript
export interface Treatment {
  // ... campos existentes ...
  indication: string[]  // ← NOVO — 3 a 4 bullets
}
```

Exemplos por tratamento — ver cada diretiva 1.7.x para os valores específicos.

---

## Mensagens WhatsApp por Tratamento

| Slug | Mensagem |
|---|---|
| limpeza | "Olá! Tenho interesse no tratamento de Limpeza da Fatho Oral Clinic." |
| restauracao | "Olá! Tenho interesse no tratamento de Restauração da Fatho Oral Clinic." |
| canal | "Olá! Tenho interesse no tratamento de Canal da Fatho Oral Clinic." |
| extracao | "Olá! Tenho interesse no tratamento de Extração da Fatho Oral Clinic." |
| clareamento | "Olá! Tenho interesse no tratamento de Clareamento Dental da Fatho Oral Clinic." |
| implantes | "Olá! Tenho interesse no tratamento de Implantes da Fatho Oral Clinic." |
| botox | "Olá! Tenho interesse no tratamento de Botox Odontológico da Fatho Oral Clinic." |
| proteses-fixas | "Olá! Tenho interesse no tratamento de Próteses Fixas da Fatho Oral Clinic." |
| proteses-moveis | "Olá! Tenho interesse no tratamento de Próteses Móveis da Fatho Oral Clinic." |
| odontopediatria | "Olá! Gostaria de agendar uma consulta de Odontopediatria na Fatho Oral Clinic." |

---

## Critério de Sucesso Global (válido para todas as 1.7.x)
- Acessar `/tratamentos/[slug]` renderiza a página sem erro 404
- `generateStaticParams` gera as 10 rotas estáticas no build
- Galeria só aparece se houver casos com aquela categoria
- DoctorCard exibe placeholder digno sem imagem real
- Botão WhatsApp abre com mensagem específica do tratamento
- Em mobile (375px): layout empilhado, sem overflow horizontal
- Linha dourada `border-t border-gold/30` separa TreatmentCTA do Footer