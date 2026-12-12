const CHAVE_AVALIACOES = "avaliacoesCasesIphoneS05";

function lerAvaliacoesSalvas() {
  try {
    const salvo = localStorage.getItem(CHAVE_AVALIACOES);
    if (!salvo) {
      return [];
    }
    const lista = JSON.parse(salvo);
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

function gravarAvaliacoes(lista) {
  try {
    localStorage.setItem(CHAVE_AVALIACOES, JSON.stringify(lista));
  } catch {
    // Ignora falhas de armazenamento local em contextos restritos
  }
}

function pegarDadosDaUrl() {
  const params = new URLSearchParams(window.location.search);
  const modelo = params.get("modeloCapa") || "";
  const nota = params.get("notaGeral") || "";
  const data = params.get("dataAvaliacao") || "";
  const nome = params.get("nomeUsuario") || "";
  const obs = params.get("observacoes") || "";
  const recursos = params.getAll("recursos");

  if (modelo && nota && data && nome) {
    return {
      modelo,
      nota,
      data,
      recursos,
      nome,
      obs,
    };
  }
  return null;
}

function atualizarListaComEnvio() {
  const envio = pegarDadosDaUrl();
  if (!envio) {
    return lerAvaliacoesSalvas();
  }

  const lista = lerAvaliacoesSalvas();
  const topo = lista[0];

  const jaExisteNoTopo =
    topo &&
    topo.modelo === envio.modelo &&
    topo.nota === envio.nota &&
    topo.data === envio.data &&
    topo.nome === envio.nome &&
    topo.obs === envio.obs &&
    JSON.stringify(topo.recursos || []) ===
      JSON.stringify(envio.recursos || []);

  if (!jaExisteNoTopo) {
    lista.unshift(envio);
    gravarAvaliacoes(lista);
  }

  return lista;
}

function mostrarAvaliacoes() {
  const lista = atualizarListaComEnvio();
  const contadorEl = document.querySelector("#contador-avaliacoes");
  const resumoEl = document.querySelector("#resumo-envio");
  const listaEl = document.querySelector("#lista-avaliacoes");

  if (contadorEl) {
    contadorEl.textContent = `${lista.length}`;
  }

  if (resumoEl) {
    resumoEl.replaceChildren();

    if (lista.length === 0) {
      const p = document.createElement("p");
      p.textContent = "Nenhuma avaliação de case registrada ainda.";
      resumoEl.appendChild(p);
    } else {
      const atual = lista[0];

      const p1 = document.createElement("p");
      p1.textContent = `Modelo do case: ${atual.modelo} | Nota: ${atual.nota}/5`;

      const p2 = document.createElement("p");
      p2.textContent = `Avaliador: ${atual.nome} | Data: ${atual.data}`;

      const textoRecursos =
        Array.isArray(atual.recursos) && atual.recursos.length > 0
          ? atual.recursos.join(", ")
          : "Nenhum selecionado";
      const p3 = document.createElement("p");
      p3.textContent = `Recursos: ${textoRecursos}`;

      resumoEl.append(p1, p2, p3);

      if (atual.obs) {
        const p4 = document.createElement("p");
        p4.textContent = `Observações sobre o case: ${atual.obs}`;
        resumoEl.appendChild(p4);
      }
    }
  }

  if (listaEl) {
    listaEl.replaceChildren();

    if (lista.length === 0) {
      const li = document.createElement("li");
      li.className = "item-avaliacao";
      li.textContent = "Nenhum case no histórico de avaliações.";
      listaEl.appendChild(li);
    } else {
      lista.forEach((item) => {
        const li = document.createElement("li");
        li.className = "item-avaliacao";
        li.textContent = `${item.modelo} — Nota ${item.nota}/5 (${item.nome}, ${item.data})`;
        listaEl.appendChild(li);
      });
    }
  }
}

function prepararBotaoLimpar() {
  const botaoLimpar = document.querySelector("#btn-limpar");
  if (!botaoLimpar) {
    return;
  }

  botaoLimpar.addEventListener("click", () => {
    try {
      localStorage.removeItem(CHAVE_AVALIACOES);
    } catch {
      // Ignora falhas de armazenamento local
    }
    window.history.replaceState({}, document.title, "avaliacao.html");
    mostrarAvaliacoes();
  });
}

function preencherRodape() {
  const anoSpan = document.querySelector("#ano-atual");
  const modP = document.querySelector("#ultima-modificacao");

  if (anoSpan) {
    anoSpan.textContent = `${new Date().getFullYear()}`;
  }

  if (modP) {
    modP.textContent = `Última modificação: ${document.lastModified}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  mostrarAvaliacoes();
  prepararBotaoLimpar();
  preencherRodape();
});
