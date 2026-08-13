# SEO — Reforma360

Checklist pós-deploy para indexação no Google.

## 1. Domínio final (obrigatório)

Após publicar na Vercel, atualize a URL em:

- `seo/site-config.js` → `SEO_SITE.url`
- `robots.txt` → linha `Sitemap:`
- `sitemap.xml` → todas as `<loc>`
- `scripts/generate-seo-meta.mjs` → `SEO_SITE.url` (e rode `node scripts/generate-seo-meta.mjs`)

## 2. Google Search Console

1. Acesse [search.google.com/search-console](https://search.google.com/search-console)
2. Adicione a propriedade (domínio ou prefixo de URL)
3. Copie o código de verificação em `seo/site-config.js` → `googleSiteVerification`
4. Faça deploy e clique em **Verificar**
5. Envie o sitemap: `https://SEU-DOMINIO/sitemap.xml`

## 3. O que já está implementado

| Item | Arquivo / local |
|------|-----------------|
| Título e description únicos por página | Todas as HTML + `seo/pages-config.js` |
| Canonical e hreflang pt-BR | Meta tags em cada página |
| Open Graph + Twitter Card | Meta tags em cada página |
| JSON-LD (Organization, WebSite, WebApplication, WebPage, Breadcrumb) | `scripts/seo.js` |
| Landing SEO na home | `index.html` + `styles/landing.css` |
| robots.txt | `/robots.txt` |
| sitemap.xml | `/sitemap.xml` (10 URLs) |
| llms.txt | `/llms.txt` |
| Web App Manifest | `/site.webmanifest` |
| Favicon + ícone Apple | `/assets/favicon.svg` |
| Imagem OG | `/assets/og-image.svg` |
| Vercel Web Analytics | Snippet em todas as HTML (`/_vercel/insights/script.js`) |
| Headers de segurança (Vercel) | `vercel.json` |

## 4. Vercel Web Analytics

O snippet oficial está em **todas as 10 páginas HTML**, após o bloco SEO:

```html
<!-- Vercel Web Analytics -->
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
```

- Funciona **somente em produção na Vercel** (não carrega em `localhost`).
- Ative em **Project → Analytics → Web Analytics** no dashboard Vercel.
- Ao regenerar SEO: `node scripts/generate-seo-meta.mjs` (preserva o analytics).

## 5. Regenerar meta tags

Se alterar títulos ou descriptions centralizados:

```bash
node scripts/generate-seo-meta.mjs
```

## 6. Próximos passos recomendados (marketing)

- Criar **Google Analytics 4** e **Google Tag Manager**
- Configurar domínio customizado (ex.: `app.reforma360.com.br`)
- Publicar conteúdo externo (blog, LinkedIn) linkando para a landing
- Substituir `og-image.svg` por PNG/JPG 1200×630 com screenshot real do produto
- Adicionar **FAQ** com schema `FAQPage` na landing (rich results)
