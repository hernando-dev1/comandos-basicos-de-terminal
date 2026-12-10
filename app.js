const raiz = document.documentElement;

// Menu acessível: o estado fica em aria-expanded e hidden.
const btnMenu = document.querySelector("#btn-menu");
const menu = document.querySelector("#menu");
if (btnMenu && menu) {
  const mobile = window.matchMedia("(max-width: 700px)");
  function ajustarMenu() {
    if (mobile.matches) {
      menu.hidden = btnMenu.getAttribute("aria-expanded") !== "true";
    } else {
      menu.hidden = false;
      btnMenu.setAttribute("aria-expanded", "true");
    }
  }
  ajustarMenu();
  mobile.addEventListener("change", ajustarMenu);
  btnMenu.addEventListener("click", () => {
    if (!mobile.matches) return;
    const aberto = btnMenu.getAttribute("aria-expanded") === "true";
    btnMenu.setAttribute("aria-expanded", String(!aberto));
    menu.hidden = aberto;
  });
}

// Tema claro/escuro salvo no navegador.
const btnTema = document.querySelector("#btn-tema");
function lerTemaSalvo() {
  try { return localStorage.getItem("tema"); }
  catch { return null; }
}
function salvarTema(tema) {
  try { localStorage.setItem("tema", tema); }
  catch { /* O tema continua funcionando mesmo se o navegador bloquear armazenamento. */ }
}
function aplicarTema(tema) {
  const temaAtual = tema === "escuro" ? "escuro" : "claro";
  raiz.setAttribute("data-tema", temaAtual);
  if (btnTema) {
    btnTema.setAttribute("aria-pressed", String(temaAtual === "escuro"));
    btnTema.textContent = temaAtual === "escuro" ? "☀ Tema claro" : "🌙 Tema escuro";
  }
  salvarTema(temaAtual);
}
aplicarTema(lerTemaSalvo() === "escuro" ? "escuro" : "claro");
btnTema?.addEventListener("click", () => {
  aplicarTema(raiz.getAttribute("data-tema") === "escuro" ? "claro" : "escuro");
});

// Validação do formulário por atributos HTML e mensagens acessíveis.
const formulario = document.querySelector("#form-contato");
if (formulario) {
  const saida = document.querySelector("#msg-form");
  const campos = [...formulario.querySelectorAll("input, textarea")];
  campos.forEach((campo) => {
    campo.addEventListener("input", () => {
      campo.setAttribute("aria-invalid", String(!campo.checkValidity()));
    });
    campo.addEventListener("blur", () => {
      campo.setAttribute("aria-invalid", String(!campo.checkValidity()));
    });
  });
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    campos.forEach((campo) => campo.setAttribute("aria-invalid", String(!campo.checkValidity())));
    if (!formulario.checkValidity()) {
      saida.textContent = "Confira os campos destacados e preencha as informações corretamente.";
      formulario.reportValidity();
      return;
    }
    saida.textContent = "Mensagem validada! Este formulário é demonstrativo e não envia dados para um servidor.";
    formulario.reset();
    campos.forEach((campo) => campo.removeAttribute("aria-invalid"));
  });
}

// Catálogo dinâmico construído a partir de dados.json.
const lista = document.querySelector("#lista-comandos");
if (lista) {
  const busca = document.querySelector("#busca");
  const categoria = document.querySelector("#categoria");
  const ordem = document.querySelector("#ordem");
  const somenteFavoritos = document.querySelector("#somente-favoritos");
  const botoesNivel = [...document.querySelectorAll("button[data-nivel]")];
  const favoritos = new Set(JSON.parse(localStorage.getItem("favoritos-comandos") || "[]"));
  let comandos = [];
  let nivelSelecionado = "todos";

  const imagensPorComando = {
    cd: "img/comando-cd.png",
    ls: "img/comando-ls.png",
    chmod: "img/comando-chmod.png"
  };

  const nivelTexto = (nivel) => ({1:"Fácil", 2:"Moderado", 3:"Difícil"}[nivel] || "Não informado");
  const salvarFavoritos = () => localStorage.setItem("favoritos-comandos", JSON.stringify([...favoritos]));

  function criarCartao(comando) {
    const artigo = document.createElement("article");
    artigo.className = "cartao-comando";
    artigo.dataset.id = comando.id;
    artigo.dataset.nivel = String(comando.nivel);
    artigo.dataset.categoria = comando.categoria;

    const topo = document.createElement("div");
    topo.className = "cartao-topo";
    const identificacao = document.createElement("div");
    const titulo = document.createElement("h3");
    titulo.textContent = comando.nome;
    const categoriaTexto = document.createElement("span");
    categoriaTexto.className = "comando-categoria";
    categoriaTexto.textContent = comando.categoria;
    identificacao.append(titulo, categoriaTexto);

    const favorito = document.createElement("button");
    favorito.type = "button";
    favorito.className = "botao-favorito";
    favorito.dataset.acao = "favorito";
    favorito.setAttribute("aria-pressed", String(favoritos.has(comando.id)));
    favorito.textContent = favoritos.has(comando.id) ? "★ Favorito" : "☆ Favoritar";
    topo.append(identificacao, favorito);

    const descricao = document.createElement("p");
    descricao.textContent = comando.descricao;
    const sintaxe = document.createElement("p");
    sintaxe.append("Sintaxe: ");
    const sintaxeCode = document.createElement("code");
    sintaxeCode.textContent = comando.sintaxe;
    sintaxe.append(sintaxeCode);
    const exemplo = document.createElement("p");
    exemplo.append("Exemplo: ");
    const exemploCode = document.createElement("code");
    exemploCode.textContent = comando.exemplo;
    exemplo.append(exemploCode);

    const rodape = document.createElement("div");
    rodape.className = "cartao-rodape";
    const nivel = document.createElement("span");
    nivel.textContent = `Nível: ${nivelTexto(comando.nivel)}`;
    const tags = document.createElement("span");
    tags.textContent = `Tags: ${(comando.tags || []).join(", ")}`;
    rodape.append(nivel, tags);

    const detalhes = document.createElement("button");
    detalhes.type = "button";
    detalhes.className = "botao-detalhe";
    detalhes.dataset.acao = "detalhes";
    detalhes.textContent = "Ver detalhes";
    artigo.append(topo, descricao, sintaxe, exemplo, rodape, detalhes);
    return artigo;
  }

  function atualizarResumo(resultado) {
    document.querySelector("#total").textContent = resultado.length;
    const niveis = resultado.map((item) => Number(item.nivel)).filter(Number.isFinite);
    document.querySelector("#media").textContent = niveis.length
      ? (niveis.reduce((soma, n) => soma + n, 0) / niveis.length).toFixed(1) : "0";
    document.querySelector("#menor").textContent = niveis.length ? Math.min(...niveis) : "—";
    document.querySelector("#maior").textContent = niveis.length ? Math.max(...niveis) : "—";
    document.querySelector("#contador").textContent = `${resultado.length} comando(s) encontrado(s).`;
  }

  function renderizar() {
    const termo = busca.value.trim().toLocaleLowerCase("pt-BR");
    let resultado = comandos.filter((item) => {
      const texto = [item.nome, item.descricao, item.categoria, ...(item.tags || [])]
        .join(" ").toLocaleLowerCase("pt-BR");
      const correspondeBusca = texto.includes(termo);
      const correspondeCategoria = !categoria.value || item.categoria === categoria.value;
      const correspondeNivel = nivelSelecionado === "todos" || String(item.nivel) === nivelSelecionado;
      const correspondeFavorito = !somenteFavoritos.checked || favoritos.has(item.id);
      return correspondeBusca && correspondeCategoria && correspondeNivel && correspondeFavorito;
    });

    const [campo, direcao] = ordem.value.split("-");
    resultado.sort((a, b) => {
      const comparacao = campo === "nome"
        ? a.nome.localeCompare(b.nome, "pt-BR")
        : Number(a.nivel) - Number(b.nivel);
      return direcao === "desc" ? -comparacao : comparacao;
    });

    lista.replaceChildren(...resultado.map(criarCartao));
    atualizarResumo(resultado);
    document.querySelector("#mensagem").textContent = resultado.length ? "" : "Nenhum comando corresponde aos filtros selecionados.";
  }

  async function iniciarCatalogo() {
    try {
      const resposta = await fetch("dados.json");
      if (!resposta.ok) throw new Error("Não foi possível carregar dados.json");
      comandos = await resposta.json();
      const categorias = [...new Set(comandos.map((item) => item.categoria))].sort((a,b) => a.localeCompare(b, "pt-BR"));
      categorias.forEach((nome) => {
        const opcao = document.createElement("option");
        opcao.value = nome;
        opcao.textContent = nome;
        categoria.append(opcao);
      });
      renderizar();
    } catch (erro) {
      document.querySelector("#mensagem").textContent = "Não foi possível carregar o catálogo. Verifique se o site está sendo aberto por um servidor ou GitHub Pages.";
      document.querySelector("#contador").textContent = "Erro ao carregar os comandos.";
    }
  }

  [busca, categoria, ordem, somenteFavoritos].forEach((controle) => {
    controle.addEventListener("input", renderizar);
    controle.addEventListener("change", renderizar);
  });

  document.querySelector(".filtros-nivel").addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-nivel]");
    if (!botao) return;
    nivelSelecionado = botao.dataset.nivel;
    botoesNivel.forEach((item) => {
      const ativo = item === botao;
      item.classList.toggle("ativo", ativo);
      item.setAttribute("aria-pressed", String(ativo));
    });
    renderizar();
  });

  lista.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;
    const cartao = botao.closest(".cartao-comando");
    const comando = comandos.find((item) => String(item.id) === cartao.dataset.id);
    if (!comando) return;

    if (botao.dataset.acao === "favorito") {
      if (favoritos.has(comando.id)) favoritos.delete(comando.id);
      else favoritos.add(comando.id);
      salvarFavoritos();
      renderizar();
    }

    if (botao.dataset.acao === "detalhes") {
      const dialogo = document.querySelector("#detalhe");
      const imagem = document.querySelector("#imagem-detalhe");
      const caminhoImagem = imagensPorComando[comando.nome] || "img/terminal.svg";
      document.querySelector("#titulo-detalhe").textContent = `Comando ${comando.nome}`;
      document.querySelector("#descricao-detalhe").textContent = comando.descricao;
      document.querySelector("#sintaxe-detalhe").textContent = comando.sintaxe;
      document.querySelector("#exemplo-detalhe").textContent = comando.exemplo;
      imagem.setAttribute("src", caminhoImagem);
      imagem.setAttribute("alt", `Ilustração de terminal para explicar o comando ${comando.nome}`);
      dialogo.showModal();
    }
  });

  document.querySelector("#fechar-dialog").addEventListener("click", () => {
    document.querySelector("#detalhe").close();
  });
  iniciarCatalogo();
}