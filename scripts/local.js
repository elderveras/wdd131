const anoAtualEl = document.querySelector("#ano-atual");
if (anoAtualEl) {
  anoAtualEl.textContent = new Date().getFullYear();
}

const ultimaModificacaoEl = document.querySelector("#ultima-modificacao");
if (ultimaModificacaoEl) {
  ultimaModificacaoEl.textContent = `Última Modificação: ${document.lastModified}`;
}

function calculateWindChill(temperaturaC, velocidadeKmH) {
  return (
    13.12 +
    0.6215 * temperaturaC -
    11.37 * Math.pow(velocidadeKmH, 0.16) +
    0.3965 * temperaturaC * Math.pow(velocidadeKmH, 0.16)
  );
}

const temperaturaEl = document.querySelector("#temperatura-valor");
const ventoEl = document.querySelector("#vento-valor");
const sensacaoEl = document.querySelector("#sensacao-termica");

if (temperaturaEl && ventoEl && sensacaoEl) {
  const temperatura = Number(temperaturaEl.textContent);
  const vento = Number(ventoEl.textContent);

  if (
    !Number.isNaN(temperatura) &&
    !Number.isNaN(vento) &&
    temperatura <= 10 &&
    vento > 4.8
  ) {
    const sensacao = calculateWindChill(temperatura, vento);
    sensacaoEl.textContent = `${sensacao.toFixed(1)} °C`;
  } else {
    sensacaoEl.textContent = "N/A";
  }
}
