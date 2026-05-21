# Fase 1.4 — Depoimentos e Prova Social

## Objetivo
Implementar a seção de depoimentos na Home com avaliações reais do Google curadas manualmente. Esta seção reforça a confiança do visitante com prova social autêntica — um dos elementos de conversão mais importantes do site.

---

## Contexto
- Avaliações reais da Fatho Oral Clinic no Google (4,9 ★ · 56 avaliações)
- Dados estáticos curados manualmente (não integração API — decisão documentada no PRD)
- 4 depoimentos em grid 2x2 desktop / 1 coluna mobile
- Fundo da seção: `bg-cream` para contrastar com a seção de tratamentos (`bg-champagne`)
- Animação stagger de entrada com Framer Motion `whileInView`

---

## Deliverables

### 1. `lib/testimonials.ts`

Arquivo de dados com os depoimentos curados:

```typescript
export interface Testimonial {
  id: string
  name: string
  rating: number
  text: string
  date: string
  initials: string // para o avatar com iniciais
}

export const testimonials: Testimonial[] = [
  {
    id: '01',
    name: 'Camila R.',
    rating: 5,
    text: 'Ambiente muito bom, profissionais super qualificados e um pós-consulta ótimo! Me senti acolhida desde a primeira visita. Com certeza voltarei.',
    date: 'março de 2026',
    initials: 'CR',
  },
  {
    id: '02',
    name: 'Patricia M.',
    rating: 5,
    text: 'Ótima localização, preço justo e atendimento impecável. Super recomendo a Fatho para quem busca qualidade e cuidado de verdade.',
    date: 'fevereiro de 2026',
    initials: 'PM',
  },
  {
    id: '03',
    name: 'Fernanda L.',
    rating: 5,
    text: 'Saí muito satisfeita com o serviço e com o resultado do meu tratamento. Profissionais atenciosos e ambiente muito agradável. Indico a todos!',
    date: 'janeiro de 2026',
    initials: 'FL',
  },
  {
    id: '04',
    name: 'Roberto S.',
    rating: 5,
    text: 'Excelente clínica! Fiz meu clareamento e o resultado superou minhas expectativas. Equipe muito profissional e atenciosa em todos os detalhes.',
    date: 'dezembro de 2025',
    initials: 'RS',
  },
]
```

---

### 2. `components/home/Testimonials.tsx`

**Layout da seção:**
```tsx
// Fundo: bg-cream
// Padding: py-section px-6
// Max-width: max-w-6xl mx-auto

// SectionTitle:
//   supertitle="O que dizem nossos pacientes"
//   title="Experiências que falam por si"
//   showDivider={true}
//   align="center"

// Grid: grid-cols-1 md:grid-cols-2 gap-6 mt-12
// 4 cards de depoimento
```

**TestimonialCard (componente interno):**
```tsx
// Fundo: bg-white
// Border: border border-gold/10
// Padding: p-8
// Sem border-radius: rounded-none
// Sombra: shadow-card

// Estrutura interna (de cima para baixo):

// 1. Cabeçalho: avatar + nome + badge Google
<div className="flex items-center justify-between mb-6">
  
  // Avatar com iniciais
  <div className="flex items-center gap-3">
    <div className="w-11 h-11 rounded-full bg-gold/10 border border-gold/20 
                    flex items-center justify-center">
      <span className="font-display text-sm text-gold font-semibold">
        {initials}
      </span>
    </div>
    <div>
      <p className="font-body font-medium text-charcoal text-sm">{name}</p>
      <p className="font-body text-xs text-slate">{date}</p>
    </div>
  </div>

  // Badge Google (SVG inline — não usar imagem externa)
  <div className="flex items-center gap-1 opacity-60">
    <svg viewBox="0 0 24 24" width="16" height="16">
      // G colorido do Google — cores oficiais: #4285F4, #EA4335, #FBBC05, #34A853
    </svg>
    <span className="font-body text-xs text-slate">Google</span>
  </div>

</div>

// 2. Estrelas
<div className="flex gap-0.5 mb-4">
  {Array.from({ length: rating }).map((_, i) => (
    <Star key={i} size={14} className="fill-gold text-gold" />
  ))}
</div>

// 3. Texto do depoimento
<p className="font-body text-slate text-sm leading-relaxed italic">
  "{text}"
</p>
```

**SVG do Google (inline no card):**
```tsx
<svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
</svg>
```

**Animação stagger de entrada:**
```tsx
// whileInView no container
// viewport: { once: true, margin: '-80px' }
// staggerChildren: 0.12
// Cada card: opacity 0→1, y 20→0, duration 0.5

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
}

const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}
```

**Rodapé da seção — link para Google:**
```tsx
// Abaixo do grid, centralizado
// Texto: "4,9 ★ · Média de 56 avaliações no Google"
// Link: abre Google Maps da Fatho em nova aba
// URL: https://maps.google.com/?q=Fatho+Oral+Clinic+Moema+SP
// Estilo: font-body text-sm text-slate hover:text-gold transition
//         flex items-center gap-2 (ícone ExternalLink do Lucide, size 14)
// mt-10 text-center
```

---

### 3. `app/page.tsx` — atualizar

```tsx
import Hero from '@/components/home/Hero'
import SocialProofStrip from '@/components/home/SocialProofStrip'
import TreatmentsGrid from '@/components/home/TreatmentsGrid'
import Testimonials from '@/components/home/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProofStrip />
      <TreatmentsGrid />
      <Testimonials />
      {/* Próximas seções: Fase 1.5 em diante */}
    </>
  )
}
```

---

## Constraints obrigatórios
- `Testimonials.tsx` é `'use client'` (Framer Motion `whileInView`)
- `lib/testimonials.ts` é Server-safe — sem imports de componentes client
- SVG do Google deve ser inline — nunca usar `<img>` com URL externa de logo de terceiros
- Ícone `Star` do Lucide: usar `fill-gold` além de `text-gold` para a estrela aparecer preenchida
- Avatar com iniciais — não usar foto de paciente (privacidade)
- Textos dos depoimentos são baseados nas avaliações reais mas levemente adaptados para fluidez
- `rounded-none` nos cards — consistência com o padrão visual do site

---

## Critério de sucesso
- 4 cards de depoimento aparecem no grid 2x2 (desktop) / 1 coluna (mobile)
- Cada card exibe: avatar com iniciais douradas, nome, data, badge Google, 5 estrelas preenchidas e texto
- Cards entram em sequência (stagger) ao rolar até a seção
- Fundo da seção é visivelmente diferente da seção anterior (`cream` vs `champagne`)
- Link "avaliações no Google" abre o Maps em nova aba
- Em mobile (375px): cards empilham em 1 coluna sem overflow