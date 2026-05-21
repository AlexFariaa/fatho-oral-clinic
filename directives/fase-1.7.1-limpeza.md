# Fase 1.7.1 — Página de Tratamento: Limpeza

## Pré-requisito
Ler `directives/fase-1.7-treatment-pages-template.md` antes de implementar.
Esta fase cria os componentes base reutilizáveis + a primeira página de tratamento.
As fases 1.7.2 a 1.7.10 reutilizam esses componentes — não recriar.

---

## O que criar nesta fase

### 1. Todos os componentes base (só nesta fase)
- `components/treatments/TreatmentHero.tsx`
- `components/treatments/TreatmentOverview.tsx`
- `components/treatments/TreatmentGallery.tsx`
- `components/treatments/DoctorCard.tsx`
- `components/treatments/TreatmentCTA.tsx`
- `app/tratamentos/[slug]/page.tsx` (rota dinâmica)

### 2. Atualizar `lib/treatments.ts`
Adicionar campo `indication: string[]` em todos os 10 tratamentos agora.

### 3. Atualizar `lib/before-after.ts`
Adicionar campo `category: string` em todos os casos existentes.

---

## Conteúdo específico: Limpeza

### Dados do tratamento (`lib/treatments.ts`)
```typescript
{
  id: '01',
  slug: 'limpeza',
  name: 'Limpeza',
  shortDescription: 'Remoção de tártaro e placa bacteriana para saúde e brilho do seu sorriso.',
  fullDescription: 'A limpeza profissional (profilaxia) remove o tártaro e a placa bacteriana que a escovação diária não alcança. Realizada com ultrassom e instrumentos manuais, previne cáries, gengivite e mau hálito, deixando os dentes polidos e o sorriso mais luminoso.',
  indication: [
    'Pessoas com acúmulo de tártaro visível',
    'Quem sente sangramento na gengiva ao escovar',
    'Pacientes com mau hálito persistente',
    'Prevenção — recomendado a cada 6 meses para todos',
  ],
  icon: Sparkles,
  category: 'saude',
}
```

### Hero
```
Ícone: Sparkles (Lucide)
Título: "Limpeza Dental"
Subtítulo: "Prevenção que transforma. Saúde que aparece."
Breadcrumb: Início > Tratamentos > Limpeza
```

### Overview — bloco "O que é"
```
Título: "O que é a Limpeza Dental?"
Texto: fullDescription acima
```

### Overview — bloco "Para quem é indicado"
```
Título: "Para quem é indicado?"
Bullets: indication[] acima
```

### Galeria
```
category: 'limpeza'
(provavelmente sem casos no início — seção ficará oculta automaticamente)
```

### CTA
```
Headline: "Pronto para cuidar da sua saúde bucal?"
Mensagem WhatsApp: "Olá! Tenho interesse no tratamento de Limpeza da Fatho Oral Clinic."
```

---

## Critério de sucesso
- `/tratamentos/limpeza` carrega sem erro
- Todos os 5 componentes base existem e são reutilizáveis
- `lib/treatments.ts` tem campo `indication` nos 10 tratamentos
- `lib/before-after.ts` tem campo `category` em todos os casos
- `generateStaticParams` gera as 10 rotas (verificar no build ou via log)
- DoctorCard exibe placeholder com imagem digna
- Botão WhatsApp abre com mensagem específica de Limpeza