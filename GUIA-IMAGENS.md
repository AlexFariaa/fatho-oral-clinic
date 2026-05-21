# Guia de Posicionamento de Imagens — Fatho Oral Clinic

> Este documento descreve **exatamente onde cada imagem deve ser inserida** no site.  
> As imagens reais serão adicionadas pelo cliente após o desenvolvimento.  
> Durante o desenvolvimento, placeholders profissionais serão usados em cada posição.

---

## Como usar este guia

Cada imagem tem:
- **ID** — identificador único para referência
- **Onde aparece** — página e seção
- **Caminho no projeto** — onde o arquivo deve ser colocado
- **Tamanho ideal** — dimensões recomendadas para performance
- **Formato** — WebP obrigatório (o desenvolvedor converte automaticamente se você enviar JPG/PNG)
- **Descrição** — o que a foto deve mostrar

---

## Imagens da Home

| ID | Seção | Caminho no Projeto | Tamanho Ideal | Descrição |
|---|---|---|---|---|
| `IMG-001` | **Hero — Fundo principal** | `public/images/hero/hero-main.webp` | 1920×1080px | Foto de um sorriso natural e luminoso. Pode ser de paciente (com autorização) ou lifestyle. Tons quentes, fundo neutro champagne/creme. É a imagem mais importante do site. |
| `IMG-002` | **Sobre a Clínica — Preview** | `public/images/clinic/clinic-preview.webp` | 800×600px | Foto do ambiente interno da clínica — sala de espera, recepção ou cadeira odontológica. Deve transmitir sofisticação e acolhimento. |
| `IMG-003` | **Blog Preview — Fallback** | `public/images/blog/blog-placeholder.webp` | 800×450px | Imagem genérica de odontologia premium para usar quando um post do blog não tem thumbnail próprio. |

---

## Imagens da Página "A Clínica"

| ID | Seção | Caminho no Projeto | Tamanho Ideal | Descrição |
|---|---|---|---|---|
| `IMG-004` | **Banner da página** | `public/images/clinic/clinic-banner.webp` | 1920×600px | Foto panorâmica do espaço — recepção ou corredor da clínica. |
| `IMG-005` | **Ambiente 1** | `public/images/clinic/clinic-space-1.webp` | 700×500px | Sala de espera ou recepção. |
| `IMG-006` | **Ambiente 2** | `public/images/clinic/clinic-space-2.webp` | 700×500px | Sala de atendimento / cadeira odontológica. |
| `IMG-007` | **Ambiente 3** | `public/images/clinic/clinic-space-3.webp` | 700×500px | Detalhe do espaço (detalhe de equipamento, decoração, etc.). |
| `IMG-008` | **Foto da equipe / dentista** | `public/images/team/team-main.webp` | 600×700px | Foto da dentista responsável (RT Fernanda Albuquerque ou outra da equipe) em ambiente profissional. Sorrindo, com jaleco ou sem. |

---

## Imagens da Galeria "Antes & Depois"

> ⚠️ **LGPD:** Todas as imagens de pacientes precisam de autorização assinada documentada.

Cada par de imagens deve ficar na pasta `public/images/before-after/` com a numeração abaixo:

| ID | Arquivo ANTES | Arquivo DEPOIS | Descrição do Caso |
|---|---|---|---|
| Par 1 | `case-01-before.webp` | `case-01-after.webp` | Sugerir: Faceta de Resina Estratificada |
| Par 2 | `case-02-before.webp` | `case-02-after.webp` | Sugerir: Clareamento Dental |
| Par 3 | `case-03-before.webp` | `case-03-after.webp` | Sugerir: Implante + Prótese |
| Par 4 | `case-04-before.webp` | `case-04-after.webp` | Sugerir: Restauração |
| Par 5 | `case-05-before.webp` | `case-05-after.webp` | Opcional — caso extra |
| Par 6 | `case-06-before.webp` | `case-06-after.webp` | Opcional — caso extra |

**Tamanho ideal por imagem:** 600×450px (proporção 4:3, recorte próximo na região dos dentes).

---

## Imagens da Página de Tratamentos

| ID | Procedimento | Caminho no Projeto | Tamanho Ideal | Descrição |
|---|---|---|---|---|
| `IMG-020` | Limpeza | `public/images/treatments/limpeza.webp` | 600×400px | Foto ilustrativa do procedimento ou resultado |
| `IMG-021` | Restauração | `public/images/treatments/restauracao.webp` | 600×400px | — |
| `IMG-022` | Canal | `public/images/treatments/canal.webp` | 600×400px | — |
| `IMG-023` | Extração | `public/images/treatments/extracao.webp` | 600×400px | — |
| `IMG-024` | Clareamento | `public/images/treatments/clareamento.webp` | 600×400px | Antes/depois de clareamento ou foto de sorriso iluminado |
| `IMG-025` | Implantes | `public/images/treatments/implantes.webp` | 600×400px | — |
| `IMG-026` | Botox | `public/images/treatments/botox.webp` | 600×400px | — |
| `IMG-027` | Próteses Fixas | `public/images/treatments/proteses-fixas.webp` | 600×400px | — |
| `IMG-028` | Próteses Móveis | `public/images/treatments/proteses-moveis.webp` | 600×400px | — |
| `IMG-029` | Odontopediatria | `public/images/treatments/odontopediatria.webp` | 600×400px | Foto de criança sorrindo ou ambiente de atendimento infantil |

> 💡 **Dica:** As imagens da página de tratamentos são **opcionais para o lançamento**. O layout funciona sem elas usando ícones dourados. Adicione quando tiver fotos de qualidade disponíveis.

---

## Favicon e Identidade Digital

| ID | Arquivo | Caminho | Tamanho | Descrição |
|---|---|---|---|---|
| `IMG-030` | Favicon | `public/favicon/favicon.ico` | 32×32px | Ícone do site (aparece na aba do browser). Preferencialmente o "F" do logo FATHO. |
| `IMG-031` | Favicon SVG | `public/favicon/favicon.svg` | — | Versão SVG do favicon (para browsers modernos) |
| `IMG-032` | Apple Touch Icon | `public/favicon/apple-touch-icon.png` | 180×180px | Ícone para quando o site é salvo na tela inicial do iPhone |
| `IMG-033` | OG Image | `public/images/og-image.webp` | 1200×630px | Imagem que aparece quando o link do site é compartilhado no WhatsApp, Instagram, etc. Deve ter o logo FATHO + slogan sobre fundo champagne/dourado. |

---

## Resumo de Prioridade

| Prioridade | IDs | Motivo |
|---|---|---|
| 🔴 **Crítico para o lançamento** | IMG-001, IMG-002, IMG-008, IMG-030, IMG-031, IMG-032, IMG-033 | Afetam a primeira impressão e o SEO |
| 🟡 **Importante (primeiras semanas)** | IMG-004 a IMG-007, Pares 1–4 de Antes/Depois | Completam as páginas principais |
| 🟢 **Pode adicionar depois** | IMG-020 a IMG-029, Pares 5–6 de Antes/Depois | O layout funciona sem elas |

---

## Como enviar as imagens ao desenvolvedor

1. Organize as fotos com os **nomes de arquivo exatos** da coluna "Caminho no Projeto"
2. Pode enviar em JPG ou PNG — o desenvolvedor converte para WebP
3. Quanto maior a resolução original, melhor — o Next.js redimensiona automaticamente
4. Envie via pasta compartilhada (Google Drive, Dropbox ou WeTransfer)

---

*Guia gerado em 12 de maio de 2026 · Fatho Oral Clinic PRD v1.0.0*
