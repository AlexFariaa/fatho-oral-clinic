# Fase 1.7.7 — Página de Tratamento: Botox

## Pré-requisito
Componentes base já criados na Fase 1.7.1. Não recriar — apenas instanciar com o conteúdo abaixo.

---

## Conteúdo específico: Botox

### Hero
```
Ícone: Syringe (Lucide)
Título: "Botox Odontológico"
Subtítulo: "Harmonização facial com precisão e naturalidade."
Breadcrumb: Início > Tratamentos > Botox
```

### Indication (adicionar em `lib/treatments.ts`)
```typescript
indication: [
  'Sorriso gengival (gengiva aparece muito ao sorrir)',
  'Bruxismo — ranger ou apertar os dentes involuntariamente',
  'Assimetrias faciais relacionadas à musculatura',
  'Quem busca harmonização orofacial com resultado natural',
]
```

### Overview — bloco "O que é"
```
Título: "O que é o Botox Odontológico?"
Texto: fullDescription do lib/treatments.ts
```

### Overview — bloco "Para quem é indicado"
```
Título: "Para quem é indicado?"
Bullets: indication[] acima
```

### Galeria
```
category: 'botox'
```

### CTA
```
Headline: "Pronto para harmonizar seu sorriso?"
Mensagem WhatsApp: "Olá! Tenho interesse no tratamento de Botox Odontológico da Fatho Oral Clinic."
```

---

## Critério de sucesso
- `/tratamentos/botox` carrega sem erro
- Ícone, título e subtítulo corretos no Hero
- Galeria exibe casos com `category: 'botox'` se existirem
- Botão WhatsApp abre com mensagem específica de Botox