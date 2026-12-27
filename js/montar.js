/*
 * ============================================================
 *  MONTAR: o que "Monte seu bolo" e "Monte seus brigadeiros" têm em comum
 * ============================================================
 * Botões de opção, sorteio e o envio para o pedido. As regras e os desenhos
 * de cada um ficam nos arquivos bolo-*.js e brigadeiro-*.js.
 */

// Sorteio com semente: o desenho sai igual toda vez.
function sorteador(semente) {
  return () => {
    semente = (semente * 16807) % 2147483647;
    return semente / 2147483647;
  };
}

function umDe(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

// Bolinha de cor de cada opção: lisa, com pedaços ou em duas cores.
function fundoDaCor(opcao) {
  const { cor, calda, pedacos } = opcao;
  if (pedacos) {
    return `radial-gradient(circle at 35% 40%, ${pedacos} 0 18%, transparent 19%), radial-gradient(circle at 68% 62%, ${pedacos} 0 16%, transparent 17%), ${cor}`;
  }
  return calda ? `linear-gradient(${calda} 45%, ${cor} 45%)` : cor;
}

// tipo: "radio" (escolhe uma) ou "checkbox" (escolhe várias).
function renderizarOpcoes(grupo, opcoes, tipo = "radio") {
  document.getElementById("opcoes-" + grupo).innerHTML = opcoes.map((o) => {
    const temCor = o.cor && o.cor !== "transparent";
    return `
    <label class="opcao${temCor ? "" : " opcao--sem-cor"}">
      <input type="${tipo}" name="${grupo}" value="${o.id}">
      ${temCor ? `<span class="opcao__cor" style="background:${fundoDaCor(o)}"></span>` : ""}
      <span>${o.nome}</span>
    </label>`;
  }).join("");
}

// Deixa marcados na tela os botões que estão na escolha.
function marcarOpcoes(escolha) {
  document.querySelectorAll(".montar .opcao input").forEach((campo) => {
    campo.checked = [].concat(escolha[campo.name]).includes(campo.value);
  });
}

// Botão "Colocar no pedido". "guardar" salva a escolha no carrinho.
function prepararEnvio(guardar, mudando) {
  const botao = document.getElementById("guardar");
  if (mudando) botao.textContent = "Salvar mudanças";

  // Voltando pelo botão do navegador, a página pode vir como estava: libera de novo
  addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });

  document.querySelector(".montar__opcoes").addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (botao.dataset.guardado) return; // segundo toque não repete o item
    botao.dataset.guardado = "sim";
    botao.textContent = "Pronto, no pedido!";
    guardar();
    // Um instante para a pessoa ver que deu certo
    setTimeout(() => { location.href = "pedido.html#seu-pedido"; }, 500);
  });
}
