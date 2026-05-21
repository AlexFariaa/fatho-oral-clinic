# Fase 1.7.3 — Página de Tratamento: Canal

## Pré-requisito
Componentes base já criados na Fase 1.7.1. Não recriar — apenas instanciar com o conteúdo abaixo.

---

## Conteúdo específico: Canal

### Hero
```
Ícone: Activity (Lucide)
Título: "Tratamento de Canal"
Subtítulo: "Salve seu dente. Elimine a dor."
Breadcrumb: Início > Tratamentos > Canal
```

### Indication (adicionar em `lib/treatments.ts`)
```typescript
indication: [
  'Dor de dente intensa ou espontânea',
  'Dente com infecção ou abscesso',
  'Sensibilidade extrema ao quente e frio que não passa',
  'Dente escurecido sem motivo aparente',
]
```

### Overview — bloco "O que é"
```
Título: "O que é o Tratamento de Canal?"
Texto: fullDescription do lib/treatments.ts
```

### Overview — bloco "Para quem é indicado"
```
Título: "Para quem é indicado?"
Bullets: indication[] acima
```

### Galeria
```
category: 'canal'
```

### CTA
```
Headline: "Está com dor? A gente resolve."
Mensagem WhatsApp: "Olá! Tenho interesse no tratamento de Canal da Fatho Oral Clinic."
```

---

## Critério de sucesso
- `/tratamentos/canal` carrega sem erro
- Ícone, título e subtítulo corretos no Hero
- Galeria oculta se não houver casos com `category: 'canal'`
- Botão WhatsApp abre com mensagem específica de Canal