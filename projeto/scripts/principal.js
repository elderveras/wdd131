const CHAVE_FAVORITAS = "rotasNordesteFavoritas";

const rotas = [
  {
    id: "orla-olinda",
    nome: "Orla e Farol de Olinda",
    categoria: "costeira",
    distanciaKm: 5.4,
    duracao: "1h 30min",
    imagem: "imagens/rota-olinda.webp",
    descricao:
      "Caminhada à beira-mar com trechos planos, vista para o mar e pontos históricos.",
  },
  {
    id: "mirante-brejo",
    nome: "Mirante do Brejo",
    categoria: "serra",
    distanciaKm: 8.2,
    duracao: "2h 50min",
    imagem: "imagens/rota-brejo.webp",
    descricao:
      "Percurso em área de altitude com clima mais ameno, casario tradicional e subidas moderadas.",
  },
  {
    id: "reserva-mangues",
    nome: "Reserva dos Mangues",
    categoria: "costeira",
    distanciaKm: 4.1,
    duracao: "1h 10min",
    imagem: "imagens/rota-mangue.webp",
    descricao:
      "Trilha sombreada margeando o estuário, ideal para observação da natureza local.",
  },
  {
    id: "trilha-falesias",
    nome: "Trilha das Falésias",
    categoria: "costeira",
    distanciaKm: 6.8,
    duracao: "2h 15min",
    imagem: "imagens/rota-falesias.webp",
    descricao:
      "Caminhada costeira entre formações coloridas e trechos de areia com maré baixa.",
  },
  {
    id: "caminhada-engenho",
    nome: "Caminhada do Engenho",
    categoria: "serra",
    distanciaKm: 5.8,
    duracao: "1h 45min",
    imagem: "imagens/rota-engenho.webp",
    descricao:
      "Rota rural entre trechos sombreados, subidas leves e caminhos de terra batida.",
  },
  {
    id: "passarela-porto",
    nome: "Passarela Costeira",
    categoria: "curta",
    distanciaKm: 3.5,
    duracao: "55min",
    imagem: "imagens/rota-passarela.webp",
    descricao:
      "Passeio leve de curta distância com acesso simples e vista ampla do litoral.",
  },
];

let filtroAtual = "todas";

function carregarFavoritas() {
  const bruto = localStorage.getItem(CHAVE_FAVORITAS);
  if (!bruto) {
    return [];
  }
  const dados = JSON.parse(bruto);
  return Array.isArray(dados) ? dados : [];
}

function salvarFavoritas(listaIds) {
  localStorage.setItem(CHAVE_FAVORITAS, JSON.stringify(listaIds));
}

function alternarFavorita(idRota) {
  const favoritas = carregarFavoritas();
  const jaExiste = favoritas.includes(idRota);

  const atualizada = jaExiste
    ? favoritas.filter((id) => id !== idRota)
    : [...favoritas, idRota];

  salvarFavoritas(atualizada);
  renderizarRotas(filtroAtual);
}

function configurarMenuMobile() {
  const botaoMenu = document.querySelector("#btn-menu");
  const navPrincipal = document.querySelector("#nav-principal");

  if (!botaoMenu || !navPrincipal) {
    return;
  }

  botaoMenu.addEventListener("click", () => {
    const aberto = navPrincipal.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", `${aberto}`);
    botaoMenu.textContent = aberto ? "✕" : "☰";
  });
}

function filtrarRotas(categoria) {
  if (categoria === "costeira") {
    return rotas.filter((rota) => rota.categoria === "costeira");
  } else if (categoria === "serra") {
    return rotas.filter((rota) => rota.categoria === "serra");
  } else if (categoria === "curta") {
    return rotas.filter((rota) => rota.distanciaKm <= 6);
  } else if (categoria === "favoritas") {
    const favoritas = carregarFavoritas();
    return rotas.filter((rota) => favoritas.includes(rota.id));
  } else {
    return rotas;
  }
}

function criarCartaoRota(rota, indice, favoritas) {
  const artigo = document.createElement("article");
  artigo.className = "cartao cartao-rota-item";

  const corpo = document.createElement("div");
  corpo.className = "cartao-rota-corpo";

  const titulo = document.createElement("h3");
  titulo.textContent = `${rota.nome}`;

  const meta = document.createElement("p");
  meta.className = "meta-rota";
  meta.textContent = `${rota.distanciaKm} km • ${rota.duracao}`;

  const desc = document.createElement("p");
  desc.textContent = `${rota.descricao}`;

  const ehFavorita = favoritas.includes(rota.id);
  const botaoFav = document.createElement("button");
  botaoFav.type = "button";
  botaoFav.className = ehFavorita
    ? "btn-favoritar favoritada"
    : "btn-favoritar";
  botaoFav.textContent = ehFavorita
    ? "★ Salva nos Favoritos"
    : "☆ Favoritar Rota";
  botaoFav.addEventListener("click", () => {
    alternarFavorita(rota.id);
  });

  corpo.append(titulo, meta, desc, botaoFav);

  const midia = document.createElement("div");
  midia.className = "midia-rota";

  const img = document.createElement("img");
  img.src = `${rota.imagem}`;
  img.alt = `Vista do percurso ${rota.nome}`;
  img.width = 600;
  img.height = 400;

  if (indice >= 2) {
    img.loading = "lazy";
  }

  midia.appendChild(img);
  artigo.append(corpo, midia);
  return artigo;
}

function renderizarRotas(categoria = "todas") {
  const grade = document.querySelector("#grade-rotas");
  const resumo = document.querySelector("#resumo-filtro");

  if (!grade) {
    return;
  }

  filtroAtual = categoria;
  const listaFiltrada = filtrarRotas(categoria);
  const favoritas = carregarFavoritas();
  grade.innerHTML = "";

  if (listaFiltrada.length === 0) {
    const avisoBox = document.createElement("div");
    avisoBox.className = "cartao";
    const aviso = document.createElement("p");
    aviso.textContent = `Nenhuma rota encontrada no filtro "${categoria}".`;
    avisoBox.appendChild(aviso);
    grade.appendChild(avisoBox);
  } else {
    listaFiltrada.forEach((rota, indice) => {
      grade.appendChild(criarCartaoRota(rota, indice, favoritas));
    });
  }

  if (resumo) {
    const nomesExibidos = listaFiltrada.map((item) => item.nome).join(", ");
    resumo.textContent =
      listaFiltrada.length > 0
        ? `Exibindo ${listaFiltrada.length} rota(s): ${nomesExibidos}.`
        : `Exibindo 0 rota(s) no filtro "${categoria}".`;
  }
}

function configurarFiltros() {
  const botoes = document.querySelectorAll(".btn-filtro");
  if (botoes.length === 0) {
    return;
  }

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      const categoria = botao.dataset.categoria || "todas";
      botoes.forEach((b) => b.classList.remove("ativo"));
      botao.classList.add("ativo");
      renderizarRotas(categoria);
    });
  });
}

function atualizarRodape() {
  const spanAno = document.querySelector("#ano-atual");
  const pModificacao = document.querySelector("#ultima-modificacao");

  if (spanAno) {
    spanAno.textContent = `${new Date().getFullYear()}`;
  }

  if (pModificacao) {
    pModificacao.textContent = `Última modificação: ${document.lastModified}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  configurarMenuMobile();
  configurarFiltros();
  renderizarRotas("todas");
  atualizarRodape();
});
