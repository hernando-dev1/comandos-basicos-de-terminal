s# Relatório de SEO — Atividade 2

**Projeto:** Comandos Básicos de Terminal  
**Disciplina:** Linguagem de Script para Web — IFTM  
**Data das alterações:** 26/11/2026

## 1. Palavras-chave escolhidas

- **comandos básicos de terminal** — termo principal da página inicial.
- **comandos Linux para iniciantes** — expressão relacionada ao público e ao conteúdo.
- **aprender a usar o terminal** — intenção informacional de quem está começando.

As palavras-chave foram distribuídas naturalmente entre títulos, descrições e conteúdo. Não foram repetidas artificialmente.

## 2. Decisões de otimização

- Cada página recebeu `title`, `meta description` e URL canonical próprios.
- Foram adicionadas propriedades Open Graph e Twitter Card para compartilhamento.
- Foi criado um favicon SVG.
- A página inicial utiliza dados estruturados `TechArticle`; a página institucional utiliza `AboutPage`.
- Foram criados `robots.txt` e `sitemap.xml` na raiz do projeto.
- Os links internos usam textos descritivos e conectam `index.html` e `sobre.html`.
- As imagens de conteúdo foram convertidas para WebP, receberam texto alternativo, dimensões explícitas e carregamento tardio nas imagens que não aparecem inicialmente.
- Foi criada uma imagem Open Graph de 1200 × 630 pixels.

## 3. Validação

- HTML: executar novamente no Nu HTML Checker após publicar.
- JSON-LD: validar as URLs publicadas em https://validator.schema.org/.
- Lighthouse: executar em modo **Mobile**, nas categorias Performance, Accessibility, Best Practices e SEO.

## 4. Lighthouse — antes e depois

> As notas da coluna “Antes” foram registradas a partir do relatório Lighthouse enviado em 26/11/2026. As notas da coluna “Depois” foram registradas a partir do relatório Lighthouse da versão publicada após as otimizações, também em modo Mobile.

| Categoria | Antes (Mobile) | Depois (Mobile) |
|---|---:|---:|
| Performance | 99 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 91 | 100 |

**Metas solicitadas na atividade:** SEO ≥ 95 e Accessibility ≥ 90 após as otimizações.


## 4.1. Validação dos dados estruturados (Schema.org)

- Página inicial (`index.html`): validada em https://validator.schema.org/ em 26/11/2026. O resultado exibiu o tipo `TechArticle`, com **0 erros e 0 avisos**.
- Página `sobre.html`: validada em https://validator.schema.org/ em 26/11/2026. O resultado exibiu o tipo `AboutPage`, com **0 erros e 0 avisos**.

## 5. Observações finais

As alterações foram planejadas para melhorar a descoberta das páginas pelos mecanismos de busca, a apresentação dos links compartilhados, a organização da navegação e o carregamento das imagens. As notas finais devem ser inseridas somente depois da medição do site publicado.
