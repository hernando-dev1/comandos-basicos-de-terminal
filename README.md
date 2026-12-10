D# Comandos Básicos de Terminal

Projeto desenvolvido para a disciplina Linguagem de Script para Web — IFTM, Campus Uberaba Parque Tecnológico.

## Páginas
- `index.html` — apresentação, comandos em destaque, tabela e formulário.
- `atividade3.html` — catálogo dinâmico com busca, filtros, ordenação, favoritos e janela de detalhes.
- `sobre.html` — proposta e objetivos do projeto.

## Arquivos principais
- `style.css` — estilos compartilhados, variáveis de tema e responsividade.
- `atividade3.css` — estilos do catálogo.
- `app.js` — menu, tema, formulário, catálogo e dialog.
- `dados.json` — dados dos comandos Linux.
- `img/terminal.svg` — ilustração local utilizada na página e nos detalhes.

## Recursos implementados na Atividade 4
- Menu responsivo controlado por `aria-expanded` e `hidden`.
- Navegação com `aria-current="page"`.
- Tema claro/escuro com `data-tema` e persistência em `localStorage`.
- Cards gerados a partir de `dados.json`, com atributos `data-id`, `data-nivel` e `data-categoria`.
- Filtros por nível, categoria, texto e favoritos; botões de nível usam `dataset` e classe ativa.
- Detalhes em `<dialog>`, com atualização dos atributos `src` e `alt` por `setAttribute`.
- Formulário com `required`, `pattern`, `minlength`, `aria-invalid` e mensagens na tela.
- Funcionalidade extra: salvar comandos favoritos no `localStorage`.

## Publicação
O projeto pode ser publicado pelo GitHub Pages:
1. Envie todos os arquivos e a pasta `img` para a raiz do repositório.
2. No GitHub, abra **Settings → Pages**.
3. Selecione a branch `main` e a pasta `/root`.
4. Aguarde a publicação e teste as três páginas pela URL pública.

## Verificações antes da entrega
- Abra o site por um servidor local ou pelo GitHub Pages (o catálogo usa `fetch` para ler `dados.json`).
- Teste o menu, a troca de tema, os filtros, os favoritos, o dialog e o formulário.
- Execute o Lighthouse em modo Mobile nas categorias Performance, Accessibility, Best Practices e SEO. A meta da atividade é obter nota igual ou superior a 90 em cada categoria. As notas devem ser registradas somente depois da medição real.
- Atualize este README com os prints e os links finais do repositório e do site publicado.

## Navegação principal
A página inicial mantém as abas **Comandos**, **Resumo**, **Dicas**, **Sobre o projeto** e **Contato**, conforme a navegação solicitada. Em telas pequenas, o botão Menu recolhe ou expande essas abas; em telas maiores, elas permanecem visíveis.


## Ajustes finais
- A barra superior fica fixa no topo durante a rolagem (position: sticky).
- O tema escuro altera o fundo, textos, cartões, tabelas, formulários, filtros e caixas de diálogo.
- A preferência de tema é salva no navegador; se o armazenamento estiver bloqueado, a alternância ainda funciona durante a página aberta.
