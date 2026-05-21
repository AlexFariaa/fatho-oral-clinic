# Fase 1.7.5 — Página de Tratamento: Clareamento

## Pré-requisito
Componentes base já criados na Fase 1.7.1. Não recriar — apenas instanciar com o conteúdo abaixo.

---

## Conteúdo específico: Clareamento

### Hero
```
Ícone: Sun (Lucide)
Título: "Clareamento Dental"
Subtítulo: "Até 8 tons mais claro. Com segurança e resultado duradouro."
Breadcrumb: Início > Tratamentos > Clareamento
```

### Indication (adicionar em `lib/treatments.ts`)
```typescript
indication: [
  'Dentes amarelados ou manchados por café, chá ou cigarro',
  'Quem deseja um sorriso mais luminoso e confiante',
  'Pessoas que se preparando para eventos importantes',
  'Pacientes com dentes saudáveis sem sensibilidade severa',
]
```

### Overview — bloco "O que é"
```
Título: "O que é o Clareamento Dental?"
Texto: fullDescription do lib/treatments.ts
```

### Overview — bloco "Para quem é indicado"
```
Título: "Para quem é indicado?"
Bullets: indication[] acima
```

### Galeria
```
category: 'clareamento'
```

### CTA
```
Headline: "Pronto para um sorriso mais iluminado?"
Mensagem WhatsApp: "Olá! Tenho interesse no tratamento de Clareamento Dental da Fatho Oral Clinic."
```

---

## Critério de sucesso
- `/tratamentos/clareamento` carrega sem erro
- Ícone, título e subtítulo corretos no Hero
- Galeria exibe casos com `category: 'clareamento'` se existirem
- Botão WhatsApp abre com mensagem específica de Clareamento