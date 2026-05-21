# Fase 1.7.10 — Página de Tratamento: Odontopediatria

## Pré-requisito
Componentes base já criados na Fase 1.7.1. Não recriar — apenas instanciar com o conteúdo abaixo.

---

## Conteúdo específico: Odontopediatria

### Hero
```
Ícone: Baby (Lucide)
Título: "Odontopediatria"
Subtítulo: "Cuidado especializado para o sorriso das crianças."
Breadcrumb: Início > Tratamentos > Odontopediatria
```

### Indication (adicionar em `lib/treatments.ts`)
```typescript
indication: [
  'Bebês a partir da erupção do primeiro dente',
  'Crianças com cárie ou dor de dente',
  'Adolescentes em acompanhamento preventivo',
  'Pais que querem criar uma relação positiva da criança com o dentista',
]
```

### Overview — bloco "O que é"
```
Título: "O que é a Odontopediatria?"
Texto: fullDescription do lib/treatments.ts
```

### Overview — bloco "Para quem é indicado"
```
Título: "Para quem é indicado?"
Bullets: indication[] acima
```

### Nota especial de tom de voz
```
Esta página fala com pais e responsáveis — não com a criança diretamente.
O tom deve ser acolhedor, tranquilizador e transmitir segurança.
Evitar linguagem clínica — usar palavras como "cuidado", "segurança", "confiança".
```

### Galeria
```
category: 'odontopediatria'
```

### CTA
```
Headline: "Seu filho merece o melhor cuidado desde o início."
Mensagem WhatsApp: "Olá! Gostaria de agendar uma consulta de Odontopediatria na Fatho Oral Clinic."
```

---

## Critério de sucesso
- `/tratamentos/odontopediatria` carrega sem erro
- Ícone, título e subtítulo corretos no Hero
- Galeria exibe casos com `category: 'odontopediatria'` se existirem
- Botão WhatsApp abre com mensagem específica de Odontopediatria
- Tom de voz da página é acolhedor e voltado aos pais