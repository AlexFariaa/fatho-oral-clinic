# Fase 1.7.2 — Página de Tratamento: Restauração

## Pré-requisito
Componentes base já criados na Fase 1.7.1. Não recriar — apenas instanciar com o conteúdo abaixo.

---

## Conteúdo específico: Restauração

### Hero
```
Ícone: Wand2 (Lucide)
Título: "Restauração Dental"
Subtítulo: "Naturalidade e harmonia em cada detalhe."
Breadcrumb: Início > Tratamentos > Restauração
```

### Indication (adicionar em `lib/treatments.ts`)
```typescript
indication: [
  'Dentes com cárie em estágio inicial ou moderado',
  'Dentes fraturados ou lascados',
  'Quem deseja melhorar a estética de dentes manchados',
  'Substituição de restaurações antigas ou escurecidas',
]
```

### Overview — bloco "O que é"
```
Título: "O que é a Restauração Dental?"
Texto: fullDescription do lib/treatments.ts
```

### Overview — bloco "Para quem é indicado"
```
Título: "Para quem é indicado?"
Bullets: indication[] acima
```

### Galeria
```
category: 'restauracao'
```

### CTA
```
Headline: "Pronto para recuperar seu sorriso?"
Mensagem WhatsApp: "Olá! Tenho interesse no tratamento de Restauração da Fatho Oral Clinic."
```

---

## Critério de sucesso
- `/tratamentos/restauracao` carrega sem erro
- Ícone, título e subtítulo corretos no Hero
- Galeria oculta se não houver casos com `category: 'restauracao'`
- Botão WhatsApp abre com mensagem específica de Restauração