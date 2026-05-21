# Fase AJUSTE-01 — Botões nos Cards de Tratamento + Centralizar Último Card

## Objetivo
Dois ajustes visuais na listagem de tratamentos:
1. Adicionar botão "Saiba mais" em cada card — tanto na Home (`TreatmentsGrid`) quanto na página `/tratamentos`
2. Centralizar o último card quando o grid tiver número ímpar de itens (ex: 10 cards = última linha com 1 card centralizado)

---

## Ajuste 1 — Botão nos Cards

### Onde aplicar
- `components/home/TreatmentsGrid.tsx` — cards da Home
- `app/tratamentos/page.tsx` — cards da página de listagem

### Botão a adicionar em cada card
```tsx
// Posicionado no rodapé do card, após a descrição
// Estilo: link sutil com seta — não um botão cheio (para não pesar visualmente)

<Link
  href={`/tratamentos/${treatment.slug}`}
  className="inline-flex items-center gap-1.5 mt-6 text-xs font-body 
             uppercase tracking-widest text-gold hover:text-gold-light 
             transition-colors group"
>
  Saiba mais
  <ArrowRight
    size={12}
    className="transition-transform group-hover:translate-x-1"
  />
</Link>
```

### Comportamento
- Clique navega para `/tratamentos/[slug]`
- Seta desloca 4px para a direita no hover (micro-interação)
- Não muda o tamanho do card — o botão faz parte do fluxo do conteúdo

---

## Ajuste 2 — Último Card Centralizado

### Problema
Grid de 10 itens em 3 colunas:
```
[  1  ] [  2  ] [  3  ]
[  4  ] [  5  ] [  6  ]
[  7  ] [  8  ] [  9  ]
[ 10  ]                    ← alinhado à esquerda — visualmente desequilibrado
```

### Solução desejada
```
[  1  ] [  2  ] [  3  ]
[  4  ] [  5  ] [  6  ]
[  7  ] [  8  ] [  9  ]
         [ 10  ]           ← centralizado
```

### Implementação
```tsx
// Opção A — CSS puro (mais simples, recomendada)
// No container do grid, adicionar classe que centraliza o último filho
// quando ele está sozinho na linha

// tailwind.config.ts — adicionar plugin ou usar variante
// OU usar a abordagem com CSS diretamente em globals.css:

/* Em globals.css */
.treatments-grid > *:last-child:nth-child(3n - 2) {
  /* último item sozinho na linha de grid de 3 colunas */
  grid-column: 2; /* força a coluna do meio */
}

// Opção B — className condicional no map (mais explícita)
{treatments.map((treatment, index) => (
  <motion.div
    key={treatment.id}
    className={cn(
      "...", // classes base do card
      // Se é o último item E o total não é múltiplo de 3
      index === treatments.length - 1 && treatments.length % 3 !== 0
        ? "lg:col-start-2"  // centraliza na coluna do meio
        : ""
    )}
  >
    ...
  </motion.div>
))}
```

> **Usar a Opção B** — mais legível e sem risco de afetar outros grids do site.

### Aplicar em
- `components/home/TreatmentsGrid.tsx`
- `app/tratamentos/page.tsx`

### Comportamento em mobile e tablet
- Em mobile (1 coluna): não há problema de alinhamento — ignorar a lógica
- Em tablet (2 colunas): 10 itens = 5 linhas completas — não há último sozinho
- A lógica `lg:col-start-2` só ativa no breakpoint `lg` (3 colunas) em diante

---

## Constraints
- Não alterar tamanho, padding ou espaçamento dos cards
- Não alterar animações de hover ou stagger existentes
- `ArrowRight` já disponível no Lucide React — não instalar nova lib
- A lógica de centralização só deve ativar se `treatments.length % 3 !== 0`

---

## Critério de sucesso
- Cada card exibe "Saiba mais →" no rodapé
- Hover no "Saiba mais" desloca a seta para a direita
- Clicar em qualquer card navega para `/tratamentos/[slug]`
- Em desktop (3 colunas): último card aparece centralizado na linha
- Em mobile e tablet: layout não quebra
- Comportamento idêntico na Home e na página `/tratamentos`