const templos = [
  {
    nomeDoTemplo: "Aba Nigeria",
    localizacao: "Aba, Nigéria",
    consagracao: "2005, 7 de agosto",
    area: 11500,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg",
  },
  {
    nomeDoTemplo: "Manti Utah",
    localizacao: "Manti, Utah, Estados Unidos",
    consagracao: "1888, 21 de maio",
    area: 74792,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg",
  },
  {
    nomeDoTemplo: "Payson Utah",
    localizacao: "Payson, Utah, Estados Unidos",
    consagracao: "2015, 7 de junho",
    area: 96630,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg",
  },
  {
    nomeDoTemplo: "Yigo Guam",
    localizacao: "Yigo, Guam",
    consagracao: "2020, 2 de maio",
    area: 6861,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg",
  },
  {
    nomeDoTemplo: "Washington D.C.",
    localizacao: "Kensington, Maryland, Estados Unidos",
    consagracao: "1974, 19 de novembro",
    area: 156558,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg",
  },
  {
    nomeDoTemplo: "Lima Peru",
    localizacao: "Lima, Peru",
    consagracao: "1986, 10 de janeiro",
    area: 9600,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg",
  },
  {
    nomeDoTemplo: "Cidade do México, México",
    localizacao: "Cidade do México, México",
    consagracao: "1983, 2 de dezembro",
    area: 116642,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg",
  },
  {
    nomeDoTemplo: "Recife Brazil",
    localizacao: "Recife, Pernambuco, Brasil",
    consagracao: "2000, 15 de dezembro",
    area: 37200,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/recife-brazil/400x250/recife-brazil-temple-lds-700226-wallpaper.jpg",
  },
  {
    nomeDoTemplo: "Logan Utah",
    localizacao: "Logan, Utah, Estados Unidos",
    consagracao: "1884, 17 de maio",
    area: 119619,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/logan-utah/400x250/logan-temple-768119-wallpaper.jpg",
  },
  {
    nomeDoTemplo: "Fortaleza Brazil",
    localizacao: "Fortaleza, Ceará, Brasil",
    consagracao: "2019, 2 de junho",
    area: 36000,
    urlDaImagem: "semana04/guiada/imagens/templo-fortaleza.webp",
  },
];

const linksFiltro = document.querySelectorAll(".menu-navegacao > ul a");
const tituloSecao = document.querySelector("#titulo-secao");
const botaoMenu = document.querySelector("#btn-menu");
const menuNavegacao = document.querySelector("#menu-navegacao");

function obterAnoConsagracao(textoConsagracao) {
  const correspondencia = textoConsagracao.match(/\d{4}/);
  return correspondencia ? Number(correspondencia[0]) : 0;
}

function criarLinhaInfo(rotulo, valor) {
  const paragrafo = document.createElement("p");
  paragrafo.classList.add("info-templo");

  const forte = document.createElement("strong");
  forte.textContent = `${rotulo}: `;

  const texto = document.createTextNode(valor);
  paragrafo.append(forte, texto);
  return paragrafo;
}

function renderizarCartoes(lista) {
  const grade = document.querySelector("#grade-templos");
  if (!grade) return;

  grade.replaceChildren();

  const fragmento = document.createDocumentFragment();

  lista.forEach((templo) => {
    const cartao = document.createElement("article");
    cartao.classList.add("cartao-templo");

    const cabecalho = document.createElement("div");

    const h2 = document.createElement("h2");
    h2.textContent = templo.nomeDoTemplo;

    const pLocal = criarLinhaInfo("Localização", templo.localizacao);
    const pConsagracao = criarLinhaInfo("Consagração", templo.consagracao);
    const pArea = criarLinhaInfo(
      "Área",
      `${templo.area.toLocaleString("en-US")} pés²`,
    );

    cabecalho.append(h2, pLocal, pConsagracao, pArea);

    const img = document.createElement("img");
    img.src = templo.urlDaImagem;
    img.alt = `Templo de ${templo.nomeDoTemplo} em ${templo.localizacao}`;
    img.width = 400;
    img.height = 250;
    img.loading = "lazy";
    img.classList.add("imagem-templo");

    cartao.append(cabecalho, img);
    fragmento.appendChild(cartao);
  });

  grade.appendChild(fragmento);
}

function aplicarFiltro(criterio) {
  let filtrados = templos;
  let rotulo = "Página Inicial";

  if (criterio === "antigos") {
    filtrados = templos.filter(
      (t) => obterAnoConsagracao(t.consagracao) < 1900,
    );
    rotulo = "Antigos";
  } else if (criterio === "novos") {
    filtrados = templos.filter(
      (t) => obterAnoConsagracao(t.consagracao) > 2000,
    );
    rotulo = "Novos";
  } else if (criterio === "grandes") {
    filtrados = templos.filter((t) => t.area > 90000);
    rotulo = "Grandes";
  } else if (criterio === "pequenos") {
    filtrados = templos.filter((t) => t.area < 10000);
    rotulo = "Pequenos";
  }

  if (tituloSecao) {
    tituloSecao.textContent = rotulo;
  }

  linksFiltro.forEach((link) => {
    const estaAtivo = link.dataset.filtro === criterio;
    link.classList.toggle("ativo", estaAtivo);
    if (estaAtivo) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  renderizarCartoes(filtrados);
}

if (botaoMenu && menuNavegacao) {
  botaoMenu.addEventListener("click", () => {
    const estaAberto = menuNavegacao.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(estaAberto));
    botaoMenu.textContent = estaAberto ? "✕" : "☰";
  });
}

linksFiltro.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    aplicarFiltro(link.dataset.filtro);
    if (menuNavegacao && menuNavegacao.classList.contains("aberto")) {
      menuNavegacao.classList.remove("aberto");
      if (botaoMenu) {
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.textContent = "☰";
      }
    }
  });
});

function atualizarRodape() {
  const elementoAno = document.querySelector("#ano-atual");
  const elementoModificacao = document.querySelector("#ultima-modificacao");

  if (elementoAno) {
    elementoAno.textContent = String(new Date().getFullYear());
  }

  if (elementoModificacao) {
    elementoModificacao.textContent = `Última modificação: ${document.lastModified}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  aplicarFiltro("inicio");
  atualizarRodape();
});
