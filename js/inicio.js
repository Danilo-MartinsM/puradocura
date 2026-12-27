/*
 * ============================================================
 *  PÁGINA INICIAL: o bolo do topo
 * ============================================================
 * Os botões vêm de COMBINACOES (js/bolo-opcoes.js). Tocar em um troca o
 * bolo do desenho e o link que leva para bolo.html.
 */
function iniciarInicio() {
  const desenho = document.getElementById("desenho-inicio");
  const sabores = document.getElementById("sabores-inicio");
  const link = document.getElementById("link-bolo");

  sabores.innerHTML = COMBINACOES.map((c, i) =>
    `<button type="button" data-indice="${i}">${c.nome}</button>`).join("");

  const mostrar = (indice) => {
    const { escolha } = COMBINACOES[indice];
    atualizarBolo(desenho, escolha);
    link.href = "bolo.html?" + escolhaParaBusca(escolha);
    sabores.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === indice)));
  };

  desenharBolo(desenho, COMBINACOES[0].escolha);
  mostrar(0);
  desenharBrigadeiros(document.getElementById("desenho-brigadeiros"), BRIGADEIRO_PADRAO);
  desenharKit(document.getElementById("desenho-kit"), KIT_PADRAO);
  sabores.addEventListener("click", (e) => {
    const botao = e.target.closest("button");
    if (botao) mostrar(Number(botao.dataset.indice));
  });
}

document.addEventListener("DOMContentLoaded", iniciarInicio);
