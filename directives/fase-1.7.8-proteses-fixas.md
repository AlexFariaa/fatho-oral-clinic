# Fase 1.7.8 — Página de Tratamento: Próteses Fixas

## Pré-requisito
Componentes base já criados na Fase 1.7.1. Não recriar — apenas instanciar com o conteúdo abaixo.

---

## Conteúdo específico: Próteses Fixas

### Hero
```
Ícone: Crown (Lucide)
Título: "Próteses Fixas"
Subtítulo: "Estética e função que você não precisa remover."
Breadcrumb: Início > Tratamentos > Próteses Fixas
```

### Indication (adicionar em `lib/treatments.ts`)
```typescript
indication: [
  'Dentes com destruição extensa que precisam de coroa',
  'Ausência de dentes com implantes já osseointegrados',
  'Quem deseja substituir próteses removíveis por fixas',
  'Pacientes que buscam resultado estético de alta qualidade',
]
```

### Overview — bloco "O que é"
```
Título: "O que são Próteses Fixas?"
Texto: fullDescription do lib/treatments.ts
```

### Overview — bloco "Para quem é indicado"
```
Título: "Para quem é indicado?"
Bullets: indication[] acima
```

### Galeria
```
category: 'proteses-fixas'
```

### CTA
```
Headline: "Pronto para um sorriso fixo e natural?"
Mensagem WhatsApp: "Olá! Tenho interesse no tratamento de Próteses Fixas da Fatho Oral Clinic."
```

---

## Critério de sucesso
- `/tratamentos/proteses-fixas` carrega sem erro
- Ícone, título e subtítulo corretos no Hero
- Galeria exibe casos com `category: 'proteses-fixas'` se existirem
- Botão WhatsApp abre com mensagem específica de Próteses Fixas