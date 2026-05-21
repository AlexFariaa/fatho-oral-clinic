# Fase 1.7.6 — Página de Tratamento: Implantes

## Pré-requisito
Componentes base já criados na Fase 1.7.1. Não recriar — apenas instanciar com o conteúdo abaixo.

---

## Conteúdo específico: Implantes

### Hero
```
Ícone: Anchor (Lucide)
Título: "Implante Dental"
Subtítulo: "A solução mais próxima de um dente natural."
Breadcrumb: Início > Tratamentos > Implantes
```

### Indication (adicionar em `lib/treatments.ts`)
```typescript
indication: [
  'Perda de um ou mais dentes por cárie, fratura ou doença periodontal',
  'Quem usa prótese móvel e busca mais conforto e estabilidade',
  'Pacientes com osso suficiente para receber o implante',
  'Pessoas que desejam reabilitar o sorriso com resultado definitivo',
]
```

### Overview — bloco "O que é"
```
Título: "O que é o Implante Dental?"
Texto: fullDescription do lib/treatments.ts
```

### Overview — bloco "Para quem é indicado"
```
Título: "Para quem é indicado?"
Bullets: indication[] acima
```

### Galeria
```
category: 'implantes'
```

### CTA
```
Headline: "Pronto para recuperar seu dente definitivamente?"
Mensagem WhatsApp: "Olá! Tenho interesse no tratamento de Implantes da Fatho Oral Clinic."
```

---

## Critério de sucesso
- `/tratamentos/implantes` carrega sem erro
- Ícone, título e subtítulo corretos no Hero
- Galeria exibe casos com `category: 'implantes'` se existirem
- Botão WhatsApp abre com mensagem específica de Implantes