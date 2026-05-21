# Fase 1.7.9 — Página de Tratamento: Próteses Móveis

## Pré-requisito
Componentes base já criados na Fase 1.7.1. Não recriar — apenas instanciar com o conteúdo abaixo.

---

## Conteúdo específico: Próteses Móveis

### Hero
```
Ícone: CircleDot (Lucide)
Título: "Próteses Móveis"
Subtítulo: "Conforto, estética e qualidade de vida."
Breadcrumb: Início > Tratamentos > Próteses Móveis
```

### Indication (adicionar em `lib/treatments.ts`)
```typescript
indication: [
  'Perda de múltiplos dentes sem condição para implantes',
  'Pacientes que buscam solução acessível e funcional',
  'Quem usa prótese antiga deteriorada e precisa de nova',
  'Reabilitação oral completa (prótese total)',
]
```

### Overview — bloco "O que é"
```
Título: "O que são Próteses Móveis?"
Texto: fullDescription do lib/treatments.ts
```

### Overview — bloco "Para quem é indicado"
```
Título: "Para quem é indicado?"
Bullets: indication[] acima
```

### Galeria
```
category: 'proteses-moveis'
```

### CTA
```
Headline: "Pronto para reabilitar seu sorriso?"
Mensagem WhatsApp: "Olá! Tenho interesse no tratamento de Próteses Móveis da Fatho Oral Clinic."
```

---

## Critério de sucesso
- `/tratamentos/proteses-moveis` carrega sem erro
- Ícone, título e subtítulo corretos no Hero
- Galeria exibe casos com `category: 'proteses-moveis'` se existirem
- Botão WhatsApp abre com mensagem específica de Próteses Móveis