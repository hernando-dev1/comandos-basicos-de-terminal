const lista = document.querySelector("#lista-comandos");
const modelo = document.querySelector("#modelo-comando");
const busca = document.querySelector("#busca");
const categoria = document.querySelector("#categoria");
const ordem = document.querySelector("#ordem");
const somenteFavoritos = document.querySelector("#somente-favoritos");
const mensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");

let comandos = [];
let favoritos = carregarFavoritos();

function carregarFavoritos() {
  try {
    const salvos = JSON.parse(localStorage.getItem("comandosFavoritos"));
    return Array.isArray(salvos) ? salvos : [];
  } catch (erro) {
    return [];
  }
}

function salvarFavoritos() {
  localStorage.setItem("comandosFavoritos", JSON.stringify(favoritos));
}

function montarCategorias() {
  const categorias = [...new Set(comandos.map(comando => comando.categoria))].sort();
  categorias.forEach(nome => {
    const opcao = document.createElement("option");
    opcao.value = nome;
    opcao.textContent = nome;
    categoria.appendChild(opcao);
  });
}

function obterResultados() {
  const termo = busca.value.trim().toLowerCase();

  let resultados = comandos.filter(comando => {
    const texto = [
      comando.nome,
      comando.descricao,
      comando.categoria,
      ...comando.tags
    ].join(" ").toLowerCase();

    const correspondeBusca = texto.includes(termo);
    const correspondeCategoria = !categoria.value || comando.categoria === categoria.value;
    const correspondeFavorito = !somenteFavoritos.checked || favoritos.includes(comando.id);

    return correspondeBusca && correspondeCategoria && correspondeFavorito;
  });

  if (ordem.value === "nome-asc") {
    resultados.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  } else if (ordem.value === "nome-desc") {
    resultados.sort((a, b) => b.nome.localeCompare(a.nome, "pt-BR"));
  } else if (ordem.value === "nivel-asc") {
    resultados.sort((a, b) => a.nivel - b.nivel);
  } else if (ordem.value === "nivel-desc") {
    resultados.sort((a, b) => b.nivel - a.nivel);
  }

  return resultados;
}

function atualizarResumo(resultados) {
  const total = resultados.length;
  document.querySelector("#total").textContent = total;

  if (total === 0) {
    document.querySelector("#media").textContent = "—";
    document.querySelector("#menor").textContent = "—";
    document.querySelector("#maior").textContent = "—";
    return;
  }

  const soma = resultados.reduce((acumulado, comando) => acumulado + comando.nivel, 0);
  const niveis = resultados.map(comando => comando.nivel);
  const menor = Math.min(...niveis);
  const maior = Math.max(...niveis);

  document.querySelector("#media").textContent = (soma / total).toFixed(1);
  document.querySelector("#menor").textContent = menor;
  document.querySelector("#maior").textContent = maior;
}

function criarCartao(comando) {
  const copia = modelo.content.cloneNode(true);
  const cartao = copia.querySelector(".cartao-comando");
  const botao = copia.querySelector(".botao-favorito");
  const favorito = favoritos.includes(comando.id);

  copia.querySelector(".comando-nome").textContent = comando.nome;
  copia.querySelector(".comando-categoria").textContent = comando.categoria;
  copia.querySelector(".comando-descricao").textContent = comando.descricao;
  copia.querySelector(".comando-sintaxe").textContent = comando.sintaxe;
  copia.querySelector(".comando-exemplo").textContent = comando.exemplo;
  copia.querySelector(".comando-nivel").textContent = `Nível: ${comando.nivel}`;
  copia.querySelector(".comando-tags").textContent = `Tags: ${comando.tags.join(", ")}`;

  botao.textContent = favorito ? "★ Favorito" : "☆ Favoritar";
  botao.setAttribute("aria-pressed", favorito);
  botao.addEventListener("click", () => {
    if (favoritos.includes(comando.id)) {
      favoritos = favoritos.filter(id => id !== comando.id);
    } else {
      favoritos.push(comando.id);
    }

    salvarFavoritos();
    renderizar();
  });

  return copia;
}

function renderizar() {
  const resultados = obterResultados();
  lista.replaceChildren();

  resultados.forEach(comando => {
    lista.appendChild(criarCartao(comando));
  });

  atualizarResumo(resultados);
  contador.textContent = `${resultados.length} de ${comandos.length} comandos exibidos`;

  if (resultados.length === 0) {
    mensagem.textContent = "Nenhum comando encontrado. Tente mudar a busca ou o filtro.";
  } else {
    mensagem.textContent = "";
  }
}

async function carregarComandos() {
  try {
    const resposta = await fetch("dados.json");

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar os dados.");
    }

    comandos = await resposta.json();

    if (!Array.isArray(comandos)) {
      throw new Error("O arquivo de dados está em um formato inválido.");
    }

    montarCategorias();
    renderizar();
  } catch (erro) {
    mensagem.textContent = "Não foi possível carregar os comandos. Atualize a página ou tente novamente mais tarde.";
    contador.textContent = "Falha ao carregar os dados.";
  }
}

busca.addEventListener("input", renderizar);
categoria.addEventListener("change", renderizar);
ordem.addEventListener("change", renderizar);
somenteFavoritos.addEventListener("change", renderizar);

carregarComandos();
