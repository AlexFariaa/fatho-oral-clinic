# Fase 1.3 — Seção de Tratamentos

## Objetivo
Implementar a seção de tratamentos na Home com grid dos 10 procedimentos da Fatho Oral Clinic, ícones lineares dourados, descrições curtas e animações de hover e entrada. Também cria o arquivo de dados dos tratamentos que será reutilizado na página `/tratamentos` nas fases seguintes.

---

## Contexto
- 10 procedimentos: Limpeza, Restauração, Canal, Extração, Clareamento, Implantes, Botox, Próteses Fixas, Próteses Móveis, Odontopediatria
- Grid 3 colunas desktop / 2 colunas tablet / 1 coluna mobile
- Hover: card levanta com sombra dourada sutil
- Entrada: animação stagger — cards entram em sequência ao rolar até a seção
- Ícones: Lucide React (lineares, alinhados com o conceito clean)
- Seção com `id="tratamentos"` para o scroll indicator do Hero funcionar

---

## Deliverables

### 1. `lib/treatments.ts`

Arquivo de dados — fonte única da verdade para os procedimentos:

```typescript
import {
  Sparkles,      // Limpeza
  Wand2,         // Restauração
  Activity,      // Canal
  Scissors,      // Extração
  Sun,           // Clareamento
  Anchor,        // Implantes
  Syringe,       // Botox
  Crown,         // Próteses Fixas
  CircleDot,     // Próteses Móveis
  Baby,          // Odontopediatria
} from 'lucide-react'
import { LucideIcon } from 'lucide-react'

export interface Treatment {
  id: string
  slug: string
  name: string
  shortDescription: string
  fullDescription: string
  icon: LucideIcon
  category: 'estetica' | 'reabilitacao' | 'saude' | 'infantil'
}

export const treatments: Treatment[] = [
  {
    id: '01',
    slug: 'limpeza',
    name: 'Limpeza',
    shortDescription: 'Remoção de tártaro e placa bacteriana para saúde e brilho do seu sorriso.',
    fullDescription: 'A limpeza profissional (profilaxia) remove o tártaro e a placa bacteriana que a escovação diária não alcança. Realizada com ultrassom e instrumentos manuais, previne cáries, gengivite e mau hálito, deixando os dentes polidos e o sorriso mais luminoso.',
    icon: Sparkles,
    category: 'saude',
  },
  {
    id: '02',
    slug: 'restauracao',
    name: 'Restauração',
    shortDescription: 'Recuperação de dentes danificados por cárie com materiais de alta estética.',
    fullDescription: 'As restaurações em resina composta devolvem forma, função e estética ao dente afetado por cárie ou fratura. Com técnica de estratificação, o resultado é praticamente indistinguível do dente natural — naturalidade e harmonia em cada detalhe.',
    icon: Wand2,
    category: 'saude',
  },
  {
    id: '03',
    slug: 'canal',
    name: 'Canal',
    shortDescription: 'Tratamento endodôntico moderno para salvar o dente sem dor.',
    fullDescription: 'O tratamento de canal (endodontia) remove a polpa infectada do interior do dente, eliminando a dor e preservando o elemento dental. Com anestesia eficiente e técnicas modernas, o procedimento é muito mais confortável do que se imagina.',
    icon: Activity,
    category: 'saude',
  },
  {
    id: '04',
    slug: 'extracao',
    name: 'Extração',
    shortDescription: 'Extração humanizada com o menor desconforto possível para você.',
    fullDescription: 'Quando necessário, realizamos extrações simples e cirúrgicas com máximo cuidado e conforto. Utilizamos anestesia adequada e técnicas atraumáticas para garantir uma recuperação tranquila e rápida.',
    icon: Scissors,
    category: 'saude',
  },
  {
    id: '05',
    slug: 'clareamento',
    name: 'Clareamento',
    shortDescription: 'Sorriso até 8 tons mais claro com segurança e resultado duradouro.',
    fullDescription: 'Oferecemos clareamento dental de consultório (com luz LED) e caseiro (com moldeiras personalizadas), ou a combinação dos dois para resultados mais expressivos. O protocolo é seguro, supervisionado e respeita a saúde do esmalte.',
    icon: Sun,
    category: 'estetica',
  },
  {
    id: '06',
    slug: 'implantes',
    name: 'Implantes',
    shortDescription: 'Substituição permanente de dentes perdidos com aparência e função naturais.',
    fullDescription: 'O implante dentário é a solução mais próxima de um dente natural. Feito em titânio biocompatível, integra-se ao osso e suporta uma coroa que imita perfeitamente o dente original em estética e função. Realizamos também carga imediata quando indicado.',
    icon: Anchor,
    category: 'reabilitacao',
  },
  {
    id: '07',
    slug: 'botox',
    name: 'Botox',
    shortDescription: 'Harmonização orofacial para um sorriso mais harmonioso e jovial.',
    fullDescription: 'O Botox odontológico trata o sorriso gengival, o bruxismo e assimetrias faciais relacionadas à musculatura. Aplicado com precisão pelo dentista, garante resultados naturais que harmonizam o sorriso com o restante do rosto.',
    icon: Syringe,
    category: 'estetica',
  },
  {
    id: '08',
    slug: 'proteses-fixas',
    name: 'Próteses Fixas',
    shortDescription: 'Coroas e pontes fixas que devolvem estética e função com naturalidade.',
    fullDescription: 'As próteses fixas (coroas unitárias, pontes e próteses sobre implante) são cimentadas ou aparafusadas, sem necessidade de remoção. Confeccionadas em porcelana ou zircônia, reproduzem com fidelidade a cor, forma e translucidez dos dentes naturais.',
    icon: Crown,
    category: 'reabilitacao',
  },
  {
    id: '09',
    slug: 'proteses-moveis',
    name: 'Próteses Móveis',
    shortDescription: 'Próteses removíveis confortáveis e estéticas para reabilitar seu sorriso.',
    fullDescription: 'As próteses removíveis (totais ou parciais) são uma solução acessível e eficaz para reabilitar múltiplos dentes ausentes. Confeccionamos com materiais de alta qualidade para garantir conforto, boa adaptação e estética satisfatória.',
    icon: CircleDot,
    category: 'reabilitacao',
  },
  {
    id: '10',
    slug: 'odontopediatria',
    name: 'Odontopediatria',
    shortDescription: 'Cuidado especializado e acolhedor para a saúde bucal das crianças.',
    fullDescription: 'A odontopediatria cuida da saúde bucal de bebês, crianças e adolescentes com uma abordagem lúdica e acolhedora. O objetivo é criar uma relação positiva com o dentista desde cedo, prevenindo cáries e garantindo um desenvolvimento saudável.',
    icon: Baby,
    category: 'infantil',
  },
]
```

---

### 2. `components/home/TreatmentsGrid.tsx`

**Layout:**
```tsx
// Seção com id="tratamentos" (para scroll do Hero)
// Fundo: bg-champagne
// SectionTitle centralizado no topo:
//   supertitle="Nossos Serviços"
//   title="Cuidado completo para o seu sorriso"
//   showDivider={true}
//   align="center"

// Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6
// Padding da seção: py-section px-6 max-w-6xl mx-auto
```

**TreatmentCard (componente interno ou separado):**
```tsx
// Fundo: bg-white
// Border: border border-transparent hover:border-gold/30
// Padding: p-8
// Border-radius: rounded-none (estética premium, sem bordas arredondadas)
// Sombra: shadow-card hover:shadow-gold-sm
// Transição: transition-all duration-300

// Estrutura interna:
// 1. Ícone Lucide: tamanho 28px, cor gold, strokeWidth={1.5}
// 2. GoldDivider variant="centered" com largura fixa 40px (não animado aqui)
// 3. Nome do tratamento: font-display text-xl text-charcoal
// 4. Descrição curta: font-body text-sm text-slate leading-relaxed

// Hover com Framer Motion whileHover:
// { y: -4, boxShadow: '0 4px 24px rgba(184, 151, 62, 0.2)' }
// transition: { duration: 0.2 }
```

**Animação stagger de entrada:**
```tsx
// Usar Framer Motion whileInView no container
// viewport: { once: true, margin: '-100px' }
// staggerChildren: 0.08 (rápido — 10 cards)
// Cada card: opacity 0→1, y 20→0

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
}

const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}
```

**CTA abaixo do grid:**
```tsx
// Texto: "Quer saber mais sobre algum tratamento?"
// Botão: "Fale pelo WhatsApp"
// Link WhatsApp com mensagem: "Olá! Gostaria de saber mais sobre os tratamentos da Fatho Oral Clinic."
// Estilo: botão outline dourado (border-gold text-gold hover:bg-gold hover:text-white)
// Centralizado, mt-12
```

---

### 3. `app/page.tsx` — atualizar

Adicionar `TreatmentsGrid` após o `SocialProofStrip`:

```tsx
import Hero from '@/components/home/Hero'
import SocialProofStrip from '@/components/home/SocialProofStrip'
import TreatmentsGrid from '@/components/home/TreatmentsGrid'

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProofStrip />
      <TreatmentsGrid />
      {/* Próximas seções: Fase 1.4 em diante */}
    </>
  )
}
```

---

### 4. `app/tratamentos/page.tsx` — versão básica

Substituir o placeholder com uma listagem simples usando os dados de `lib/treatments.ts`:

```tsx
// SectionTitle no topo da página
// Mesmo grid da Home (pode reutilizar TreatmentsGrid ou recriar inline)
// Descrição completa (fullDescription) em vez da curta
// Sem CTA de WhatsApp no final — a página terá seu próprio CTA depois
// Metadata da página:
export const metadata = {
  title: 'Tratamentos',
  description: 'Conheça todos os procedimentos da Fatho Oral Clinic: limpeza, restauração, clareamento, implantes, botox, próteses e odontopediatria em Moema, SP.',
}
```

---

## Constraints obrigatórios
- `TreatmentsGrid.tsx` é `'use client'` (Framer Motion `whileInView` e `whileHover`)
- `lib/treatments.ts` é Server-safe — sem imports de componentes client
- Ícones Lucide: sempre `strokeWidth={1.5}` (estilo linear, não filled)
- Cards sem border-radius (`rounded-none`) — estética minimalista premium
- `id="tratamentos"` obrigatório na seção para o scroll indicator do Hero funcionar
- Não criar imagens para os cards — apenas ícone + texto (imagens são v2)

---

## Critério de sucesso
- 10 cards de tratamento aparecem no grid
- Em desktop: 3 colunas; em tablet: 2 colunas; em mobile: 1 coluna
- Hover em cada card: levanta 4px com sombra dourada visível
- Cards entram em sequência (stagger) ao rolar até a seção
- Clicar em "Fale pelo WhatsApp" abre WhatsApp com mensagem sobre tratamentos
- `/tratamentos` exibe a listagem com `fullDescription` sem erro 404
- Scroll indicator do Hero (seta para baixo) rola suavemente até `#tratamentos`