# Fase 3.3 — Deploy em Produção no Netlify

## Objetivo
Configurar o repositório GitHub, conectar ao Netlify, configurar todas as variáveis de ambiente em produção e realizar o primeiro deploy bem-sucedido. Ao final desta fase, o site está publicado e acessível via URL pública.

---

## Pré-requisitos
- Fase 3.2 concluída — `npm run build` sem erros localmente
- Conta no GitHub com repositório criado
- Conta no Netlify conectada ao GitHub
- Domínio `fatho.com.br` ainda não disponível — usar subdomínio Netlify no lançamento

---

## Deliverables

### 1. Confirmar `netlify.toml`

Verificar se o arquivo existe na raiz do projeto com o conteúdo correto:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "20"

# Redirects para SPA behavior (Next.js App Router)
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
  force = false
```

---

### 2. Instalar plugin do Netlify para Next.js

```bash
npm install @netlify/plugin-nextjs --save-dev
```

> Este plugin é obrigatório para o Next.js 14 com App Router funcionar
> corretamente no Netlify — ISR, Server Components e rotas dinâmicas dependem dele.

---

### 3. `.env.example` — confirmar que está atualizado

```env
# Site
NEXT_PUBLIC_SITE_URL=https://seu-subdominio.netlify.app

# Redes Sociais
NEXT_PUBLIC_WHATSAPP_NUMBER=5511966181448
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/fathooralclinic
NEXT_PUBLIC_GOOGLE_MAPS_URL=https://maps.google.com/?q=Alameda+dos+Nhambiquaras+881+Moema+SP

# CMS A2 Creator (server-only — nunca usar NEXT_PUBLIC_)
CMS_API_URL=https://a2-creator.netlify.app
CMS_SITE_ID=seu-site-id-aqui
CMS_API_KEY=sua-api-key-aqui
```

---

### 4. `.gitignore` — confirmar entradas obrigatórias

```gitignore
# Variáveis de ambiente — NUNCA versionar
.env
.env.local
.env.production
.env.*.local

# Next.js
.next/
out/

# Node
node_modules/

# Netlify
.netlify/
```

---

### 5. Primeiro commit e push

```bash
# Confirmar que .env.local não está no staging
git status  # .env.local NÃO deve aparecer

# Commit final
git add .
git commit -m "feat: site completo Fatho Oral Clinic v1.0.0"
git push origin main
```

---

### 6. Configurar variáveis de ambiente no Netlify

Acessar: **Netlify Dashboard → Site → Site Configuration → Environment Variables**

Adicionar todas as variáveis:

| Variável | Valor | Escopo |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL do subdomínio Netlify (ex: `https://fatho-oral-clinic.netlify.app`) | All scopes |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `5511966181448` | All scopes |
| `NEXT_PUBLIC_INSTAGRAM_URL` | `https://instagram.com/fathooralclinic` | All scopes |
| `NEXT_PUBLIC_GOOGLE_MAPS_URL` | URL do Google Maps | All scopes |
| `CMS_API_URL` | `https://a2-creator.netlify.app` | All scopes |
| `CMS_SITE_ID` | `3b5e3eef-67d8-400d-9b3d-247ce966049d` | All scopes |
| `CMS_API_KEY` | valor real da chave | All scopes |

> ⚠️ `CMS_API_KEY` e `CMS_SITE_ID` devem ser configuradas como **sensitive** no Netlify
> para não aparecerem nos logs de build.

---

### 7. Trigger do primeiro deploy

Após configurar as variáveis:

```
Netlify Dashboard → Deploys → Trigger deploy → Deploy site
```

Ou automaticamente via push para `main`.

---

### 8. Validação pós-deploy

Acessar a URL pública do Netlify e verificar:

```
✅ Home carrega com visual correto
✅ Navbar funciona em todas as páginas
✅ Botão WhatsApp flutuante aparece após 2s
✅ /blog carrega posts reais do CMS
✅ /blog/[slug] renderiza posts individuais
✅ /tratamentos/limpeza (e outros) carregam sem erro 404
✅ /sitemap.xml retorna XML válido
✅ /robots.txt retorna conteúdo correto
✅ Compartilhar link no WhatsApp mostra preview OG com imagem
✅ Deploy automático funciona: fazer push de uma mudança pequena
   e confirmar que o Netlify inicia novo deploy automaticamente
```

---

### 9. Configurar domínio customizado (quando disponível)

> Esta etapa é para quando `fatho.com.br` for registrado.
> Documentada aqui para referência futura.

```
Netlify Dashboard → Domain Management → Add custom domain
→ Inserir: fatho.com.br
→ Netlify gera registros DNS para configurar no registrador do domínio
→ Após propagação DNS (até 48h): HTTPS automático via Let's Encrypt

Após configurar o domínio:
→ Atualizar NEXT_PUBLIC_SITE_URL para https://fatho.com.br
→ Fazer novo deploy para regenerar sitemap com URL correta
```

---

## Constraints obrigatórios
- `CMS_API_KEY` nunca deve aparecer nos logs públicos do Netlify — configurar como sensitive
- `.env.local` nunca deve ser commitado — verificar `git status` antes do push
- `@netlify/plugin-nextjs` obrigatório para Next.js 14 App Router
- `NODE_VERSION = "20"` no `netlify.toml` — evitar usar versão desatualizada
- `NEXT_PUBLIC_SITE_URL` deve ser a URL real do Netlify — sem trailing slash

---

## Critério de sucesso
- Deploy concluído sem erros no log do Netlify
- URL pública acessível e site carregando corretamente
- `/blog` exibe posts reais (CMS conectado em produção)
- `/sitemap.xml` acessível e com todas as URLs
- Push para `main` dispara novo deploy automaticamente
- `CMS_API_KEY` não aparece em nenhum log público do Netlify
- Preview OG aparece ao compartilhar link no WhatsApp

---

## Pós-deploy — próximos passos recomendados

Após o deploy bem-sucedido, estas são as tarefas remanescentes fora do escopo do desenvolvimento:

1. **Imagens reais** — substituir placeholders pelas fotos da clínica (ver `GUIA-IMAGENS.md`)
2. **Domínio** — registrar `fatho.com.br` e configurar no Netlify
3. **Google Search Console** — adicionar o site e submeter o sitemap
4. **Google Analytics 4** — adicionar tag de rastreamento (decisão pendente do cliente)
5. **Ajustes visuais** — separador dourado entre FinalCTA e Footer (Ajuste pendente)
6. **Conteúdo do blog** — publicar primeiros artigos no CMS A2 Creator
7. **Nome do médico** — atualizar `DoctorCard` com nome e CRO reais