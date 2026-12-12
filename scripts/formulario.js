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

function pegarRecursosMarcados() {
  const marcados = [];
  const caixas = document.querySelectorAll('input[name="recursos"]:checked');

  caixas.forEach((item) => {
    marcados.push(item.value);
  });

  return marcados;
}

function prepararFormulario() {
  const form = document.querySelector("#form-avaliacao");
  if (!form) {
    return;
  }

  form.addEventListener("submit", () => {
    const modeloCampo = document.querySelector("#modelo-capa");
    const notaCampo = document.querySelector('input[name="notaGeral"]:checked');
    const dataCampo = document.querySelector("#data-avaliacao");
    const nomeCampo = document.querySelector("#nome-usuario");
    const obsCampo = document.querySelector("#observacoes");

    const modelo = modeloCampo ? modeloCampo.value : "";
    const nota = notaCampo ? notaCampo.value : "";
    const data = dataCampo ? dataCampo.value : "";
    const nome = nomeCampo ? nomeCampo.value.trim() : "";
    const obs = obsCampo ? obsCampo.value.trim() : "";
    const recursos = pegarRecursosMarcados();

    if (modelo && nota && data && nome) {
      const novaAvaliacao = {
        modelo,
        nota,
        data,
        recursos,
        nome,
        obs,
      };

      const lista = lerAvaliacoesSalvas();
      lista.unshift(novaAvaliacao);
      gravarAvaliacoes(lista);
    }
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
  prepararFormulario();
  preencherRodape();
});
