const CHAVE_STORAGE = "rotasNordesteAvaliacoes";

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

function carregarAvaliacoes() {
  const bruto = localStorage.getItem(CHAVE_STORAGE);
  if (!bruto) {
    return [];
  }
  const dados = JSON.parse(bruto);
  return Array.isArray(dados) ? dados : [];
}

function salvarAvaliacoes(lista) {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista));
}

function mostrarMensagem(texto, tipo) {
  const el = document.querySelector("#mensagem-retorno");
  if (!el) {
    return;
  }
  el.textContent = `${texto}`;
  el.className = `mensagem-retorno ${tipo}`;
}

function renderizarHistorico() {
  const listaEl = document.querySelector("#lista-avaliacoes");
  const totalEl = document.querySelector("#total-avaliacoes");
  const avaliacoes = carregarAvaliacoes();

  if (totalEl) {
    totalEl.textContent = `${avaliacoes.length}`;
  }

  if (!listaEl) {
    return;
  }

  listaEl.innerHTML = "";

  if (avaliacoes.length === 0) {
    const vazio = document.createElement("li");
    vazio.className = "item-avaliacao";
    vazio.textContent = `Nenhuma avaliação salva neste navegador ainda.`;
    listaEl.appendChild(vazio);
    return;
  }

  avaliacoes.forEach((item) => {
    const li = document.createElement("li");
    li.className = "item-avaliacao";

    const titulo = document.createElement("strong");
    titulo.textContent = `${item.rota} — Nota ${item.nota}/5`;

    const autor = document.createElement("p");
    autor.textContent = item.dataVisita
      ? `Enviado por ${item.nome} em ${item.dataVisita}`
      : `Enviado por ${item.nome}`;

    li.append(titulo, autor);

    if (item.comentario) {
      const obs = document.createElement("p");
      obs.textContent = `${item.comentario}`;
      li.appendChild(obs);
    }

    listaEl.appendChild(li);
  });
}

function configurarFormulario() {
  const form = document.querySelector("#form-avaliacao");
  if (!form) {
    return;
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nomeInput = document.querySelector("#nome-visitante");
    const rotaSelect = document.querySelector("#rota-selecionada");
    const notaSelect = document.querySelector("#nota-rota");
    const dataInput = document.querySelector("#data-visita");
    const comentarioInput = document.querySelector("#comentario-rota");

    const nome = nomeInput ? nomeInput.value.trim() : "";
    const rota = rotaSelect ? rotaSelect.value : "";
    const nota = notaSelect ? notaSelect.value : "";
    const dataVisita = dataInput ? dataInput.value : "";
    const comentario = comentarioInput ? comentarioInput.value.trim() : "";

    if (!nome || !rota || !nota) {
      mostrarMensagem(
        `Preencha seu nome, a rota e a nota antes de salvar.`,
        `erro`,
      );
      return;
    }

    const novaAvaliacao = {
      nome: nome,
      rota: rota,
      nota: nota,
      dataVisita: dataVisita,
      comentario: comentario,
    };

    const atual = carregarAvaliacoes();
    atual.unshift(novaAvaliacao);
    salvarAvaliacoes(atual);

    form.reset();
    mostrarMensagem(`Avaliação para "${rota}" salva com sucesso.`, `sucesso`);
    renderizarHistorico();
  });
}

function configurarLimpeza() {
  const botaoLimpar = document.querySelector("#btn-limpar-avaliacoes");
  if (!botaoLimpar) {
    return;
  }

  botaoLimpar.addEventListener("click", () => {
    localStorage.removeItem(CHAVE_STORAGE);
    mostrarMensagem(`Histórico de avaliações removido.`, `sucesso`);
    renderizarHistorico();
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
  configurarFormulario();
  configurarLimpeza();
  renderizarHistorico();
  atualizarRodape();
});
