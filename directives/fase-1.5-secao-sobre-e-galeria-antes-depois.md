# Fase 1.5 — Seção Sobre + Galeria Antes & Depois

## Objetivo
Implementar o preview "Sobre a Clínica" na Home (split layout com imagem e texto) e a galeria de resultados "Antes & Depois" com modal de visualização. Também estrutura as páginas completas `/a-clinica` e `/resultados`.

---

## Contexto
- Todas as imagens são **placeholders** nesta fase — o cliente inserirá as fotos reais depois
- Os placeholders devem ser **dignos e funcionais**, não quebrados ou feios
- O modal da galeria deve funcionar completamente com teclado (ESC fecha) e clique fora
- Referência de caminhos de imagem documentada em `GUIA-IMAGENS.md`

---

## Deliverables

### 1. `components/home/AboutPreview.tsx`

**Layout:** Split — imagem à esquerda (60%), texto à direita (40%) no desktop. Empilhado no mobile (imagem em cima, texto embaixo).

**Lado esquerdo — imagem:**
```tsx
// Usar next/image com fill dentro de um container com altura fixa
// Caminho: /images/clinic/clinic-preview.webp
// Enquanto imagem não existe: fundo gradiente bg-gradient-to-br from-cream to-champagne
//   com ícone centralizado (Building2 do Lucide, size 48, text-gold/40)
//   e texto "Fatho Oral Clinic · Moema" em font-body text-sm text-slate/60

// Container: relative h-[500px] md:h-auto overflow-hidden
// A imagem deve ter object-fit cover
```

**Lado direito — texto:**
```tsx
// Padding: p-10 md:p-16 flex flex-col justify-center

// Supertítulo: "A Clínica" — DM Sans uppercase tracking-widest text-gold text-xs
// Título: "Um espaço pensado para você" — Cormorant display-lg text-charcoal
// GoldDivider variant="centered" align="left" — linha dourada 60px após o título
// Parágrafo 1: sobre o ambiente e localização em Moema
// Parágrafo 2: sobre o cuidado humanizado e pós-consulta
// CTA: "Conheça Nossa Clínica" → /a-clinica
//   Estilo: border-b border-gold text-charcoal pb-1 hover:text-gold transition
//   (link sublinhado elegante, sem botão cheio)
//   Ícone: ArrowRight do Lucide inline após o texto

// Textos sugeridos:
const paragraph1 = `Localizada no coração de Moema, a Fatho Oral Clinic foi projetada para ser 
um espaço de acolhimento — onde cada detalhe do ambiente transmite tranquilidade e sofisticação.`

const paragraph2 = `Nossa equipe acredita que a odontologia vai além do tratamento: é sobre 
cuidar de pessoas. Por isso, oferecemos um atendimento humanizado do primeiro contato ao pós-consulta.`
```

**Animação:**
```tsx
// Lado esquerdo: entra da esquerda (x: -30 → 0, opacity: 0 → 1)
// Lado direito: entra da direita (x: 30 → 0, opacity: 0 → 1)
// whileInView, viewport once: true
// Ambos com duration: 0.7, ease: 'easeOut'
```

**Fundo da seção:** `bg-champagne` — mesma cor da Home, sem quebrar o fluxo visual.

---

### 2. `components/home/BeforeAfterGallery.tsx`

**Layout da seção:**
```tsx
// Fundo: bg-charcoal (seção escura para destacar as imagens)
// Padding: py-section px-6
// Max-width: max-w-6xl mx-auto

// SectionTitle (versão clara — textos em branco):
//   supertitle="Resultados Reais"  → text-gold
//   title="Antes & Depois"         → text-white font-display
//   subtitle="O resultado que você merece: naturalidade e harmonia."
//             → text-white/60 font-body
//   showDivider={true}
//   align="center"

// Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12
// Exibir 6 pares (ou menos se não houver imagens)
```

**Dados dos pares (estático em `lib/before-after.ts`):**
```typescript
export interface BeforeAfterCase {
  id: string
  label: string       // ex: "Faceta de Resina"
  beforeSrc: string   // caminho da imagem
  afterSrc: string
  beforeAlt: string
  afterAlt: string
}

export const cases: BeforeAfterCase[] = [
  {
    id: '01',
    label: 'Faceta de Resina Estratificada',
    beforeSrc: '/images/before-after/case-01-before.webp',
    afterSrc:  '/images/before-after/case-01-after.webp',
    beforeAlt: 'Antes: caso 1 de faceta de resina',
    afterAlt:  'Depois: resultado de faceta de resina estratificada',
  },
  {
    id: '02',
    label: 'Clareamento Dental',
    beforeSrc: '/images/before-after/case-02-before.webp',
    afterSrc:  '/images/before-after/case-02-after.webp',
    beforeAlt: 'Antes: caso 2 de clareamento dental',
    afterAlt:  'Depois: resultado de clareamento dental',
  },
  {
    id: '03',
    label: 'Implante com Prótese',
    beforeSrc: '/images/before-after/case-03-before.webp',
    afterSrc:  '/images/before-after/case-03-after.webp',
    beforeAlt: 'Antes: caso 3 de implante',
    afterAlt:  'Depois: resultado de implante com prótese',
  },
  {
    id: '04',
    label: 'Restauração Estética',
    beforeSrc: '/images/before-after/case-04-before.webp',
    afterSrc:  '/images/before-after/case-04-after.webp',
    beforeAlt: 'Antes: caso 4 de restauração',
    afterAlt:  'Depois: resultado de restauração estética',
  },
  {
    id: '05',
    label: 'Reabilitação Oral',
    beforeSrc: '/images/before-after/case-05-before.webp',
    afterSrc:  '/images/before-after/case-05-after.webp',
    beforeAlt: 'Antes: caso 5 de reabilitação',
    afterAlt:  'Depois: resultado de reabilitação oral',
  },
  {
    id: '06',
    label: 'Prótese com Implante',
    beforeSrc: '/images/before-after/case-06-before.webp',
    afterSrc:  '/images/before-after/case-06-after.webp',
    beforeAlt: 'Antes: caso 6 de prótese',
    afterAlt:  'Depois: resultado de prótese com implante',
  },
]
```

**BeforeAfterCard (componente interno):**
```tsx
// Container clicável que abre o modal
// Exibe APENAS a imagem "depois" no card (foto de resultado)
// Label do procedimento sobreposta no canto inferior esquerdo
//   bg-charcoal/70 backdrop-blur-sm text-white text-xs px-3 py-1
// Badge "Antes & Depois" no canto superior direito
//   bg-gold text-white text-[10px] uppercase tracking-widest px-2 py-1

// Placeholder quando imagem não existe:
//   Fundo: bg-slate/30 border border-white/10
//   Conteúdo centralizado: ícone ImageOff (Lucide) text-white/20
//   Texto: "Imagem em breve" text-white/30 text-xs
//   → NÃO usar next/image com src inválido (quebraria o build)
//   → Verificar se o arquivo existe OU usar sempre placeholder visual

// Hover: scale(1.02) com overflow-hidden no container
// Cursor: pointer
// Aspect ratio: aspect-[4/3]

// Estratégia de placeholder segura:
// Criar um componente <SafeImage> que tenta carregar a imagem
// Se onError: mostra o placeholder de fundo sólido
```

**Modal de visualização:**
```tsx
// Ativado ao clicar em qualquer card
// AnimatePresence do Framer Motion para entrada/saída suave

// Overlay: fixed inset-0 bg-charcoal/95 z-50
//   Clique no overlay: fecha o modal
// Container central: max-w-4xl mx-auto flex flex-col md:flex-row gap-4 p-6

// Dentro do modal:
// - Botão X no canto superior direito (X do Lucide, text-white)
// - Label do procedimento em Cormorant text-gold text-xl
// - Dois painéis lado a lado (antes | depois)
//   Cada painel: imagem + label "ANTES" / "DEPOIS" abaixo
//   Labels: DM Sans uppercase tracking-widest text-white/60 text-xs

// Fechar com ESC:
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') closeModal()
  }
  window.addEventListener('keydown', handleKeyDown)
  return () => window.removeEventListener('keydown', handleKeyDown)
}, [])

// Bloquear scroll do body quando modal aberto:
useEffect(() => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
  return () => { document.body.style.overflow = '' }
}, [isOpen])

// Animação do modal:
// initial: { opacity: 0, scale: 0.95 }
// animate: { opacity: 1, scale: 1 }
// exit:    { opacity: 0, scale: 0.95 }
// transition: { duration: 0.2 }
```

**CTA abaixo da galeria:**
```tsx
// Texto: "Veja mais resultados"
// Botão: border border-white/40 text-white hover:border-white hover:bg-white/10
// Link: /resultados
// Centralizado, mt-10
```

---

### 3. `app/page.tsx` — atualizar

```tsx
import Hero from '@/components/home/Hero'
import SocialProofStrip from '@/components/home/SocialProofStrip'
import TreatmentsGrid from '@/components/home/TreatmentsGrid'
import Testimonials from '@/components/home/Testimonials'
import AboutPreview from '@/components/home/AboutPreview'
import BeforeAfterGallery from '@/components/home/BeforeAfterGallery'

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProofStrip />
      <TreatmentsGrid />
      <AboutPreview />
      <BeforeAfterGallery />
      <Testimonials />
      {/* Próximas seções: Fase 1.6 */}
    </>
  )
}
```

> **Ordem das seções:** AboutPreview e BeforeAfterGallery entram antes de Testimonials para criar o fluxo narrativo: serviços → quem somos → resultados → o que dizem.

---

### 4. `app/a-clinica/page.tsx` — versão completa

```tsx
// Metadata:
export const metadata = {
  title: 'A Clínica',
  description: 'Conheça a Fatho Oral Clinic em Moema, SP. Ambiente sofisticado, equipe qualificada e atendimento humanizado.',
}

// Estrutura da página:
// 1. Hero da página: banner bg-charcoal com título "A Clínica" e subtítulo
// 2. Seção split (mesma lógica do AboutPreview, mas com mais texto)
// 3. Grid de fotos do espaço (3 colunas) — placeholders por ora
//    Caminhos: /images/clinic/clinic-space-1.webp, clinic-space-2.webp, clinic-space-3.webp
// 4. Seção da equipe: foto + nome + CRO
//    Caminho: /images/team/team-main.webp
//    Nome: placeholder "Dra. [Nome]" até confirmação do cliente
// 5. CTA final: botão WhatsApp
```

---

### 5. `app/resultados/page.tsx` — versão completa

```tsx
// Metadata:
export const metadata = {
  title: 'Resultados',
  description: 'Galeria de resultados reais da Fatho Oral Clinic. Casos de clareamento, facetas, implantes e reabilitação oral em Moema, SP.',
}

// Estrutura da página:
// 1. Hero da página: bg-charcoal, título "Antes & Depois"
// 2. Nota LGPD discreta: "Imagens publicadas com autorização dos pacientes."
//    font-body text-xs text-slate text-center mt-4
// 3. Grid expandido: mesmos 6 casos do BeforeAfterGallery + modal
//    Pode reutilizar o componente BeforeAfterGallery passando prop showCTA={false}
//    OU recriar inline — decisão do agente
// 4. CTA final: "Agende sua avaliação" → WhatsApp
```

---

## Constraints obrigatórios
- `AboutPreview.tsx` e `BeforeAfterGallery.tsx` são `'use client'` (Framer Motion + modal state)
- `lib/before-after.ts` é Server-safe
- **Nunca** usar `next/image` com `src` de arquivo que pode não existir sem tratamento de erro — usar `<SafeImage>` com `onError` ou placeholder CSS puro
- Modal deve bloquear scroll do body enquanto aberto
- Modal deve fechar com ESC e clique no overlay
- Nota LGPD obrigatória na página `/resultados`
- `rounded-none` em todos os cards — consistência visual

---

## Critério de sucesso
- `AboutPreview` exibe split layout correto em desktop / empilhado em mobile
- Placeholder de imagem da clínica é visualmente digno (não broken image icon)
- Grid de 6 cards da galeria aparece sobre fundo charcoal
- Clicar em qualquer card abre o modal com os dois painéis (antes/depois)
- ESC fecha o modal
- Clicar fora do modal (no overlay) fecha o modal
- Scroll do body fica bloqueado com modal aberto
- `/a-clinica` e `/resultados` carregam sem erro 404
- Nota LGPD visível em `/resultados`