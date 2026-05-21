# Fase 1.7.4 — Página de Tratamento: Extração

## Pré-requisito
Componentes base já criados na Fase 1.7.1. Não recriar — apenas instanciar com o conteúdo abaixo.

---

## Conteúdo específico: Extração

### Hero
```
Ícone: Scissors (Lucide)
Título: "Extração Dental"
Subtítulo: "Cuidado e conforto em cada etapa."
Breadcrumb: Início > Tratamentos > Extração
```

### Indication (adicionar em `lib/treatments.ts`)
```typescript
indication: [
  'Dente com destruição extensa que não tem salvação',
  'Dente do siso impactado ou em posição incorreta',
  'Preparação para tratamento ortodôntico',
  'Infecção severa sem resposta ao tratamento',
]
```

### Overview — bloco "O que é"
```
Título: "O que é a Extração Dental?"
Texto: fullDescription do lib/treatments.ts
```

### Overview — bloco "Para quem é indicado"
```
Título: "Para quem é indicado?"
Bullets: indication[] acima
```

### Galeria
```
category: 'extracao'
```

### CTA
```
Headline: "Precisando de uma extração? Estamos aqui."
Mensagem WhatsApp: "Olá! Tenho interesse no tratamento de Extração da Fatho Oral Clinic."
```

---

## Critério de sucesso
- `/tratamentos/extracao` carrega sem erro
- Ícone, título e subtítulo corretos no Hero
- Galeria oculta se não houver casos com `category: 'extracao'`
- Botão WhatsApp abre com mensagem específica de Extração