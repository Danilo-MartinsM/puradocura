/*
 * ============================================================
 *  PÁGINA "KIT FESTA" (kit.html)
 * ============================================================
 * Mostra as opções de js/kit-opcoes.js, atualiza o desenho a cada toque e
 * guarda o kit no pedido. O que vale também para o bolo e os brigadeiros
 * está em js/montar.js.
 */
let escolha = buscaParaKit(location.search);
const posicaoNoPedido = new URLSearchParams(location.search).get("mudar"); // null = kit novo

function atualizarTela() {
  marcarOpcoes(escolha);
  atualizarKit(document.getElementById("desenho"), escolha);

  const itens = itensDoKit(escolha);
  document.getElementById("vem-no-kit").innerHTML = itens.map((item) => `<li>${item}</li>`).join("");
  document.getElementById("frase").textContent = `${escolha.convidados} convidados: ${juntarNomes(itens).replace("Bolo", "bolo")}`;

  const preco = formatarPreco(acharDoKit("convidados", escolha.convidados).preco, true);
  document.getElementById("preco").textContent =
    (preco ? `Kit para ${escolha.convidados} convidados ${preco}. ` : "") + "O valor final a confeiteira confirma no WhatsApp.";
}

function aoEscolher(evento) {
  const { name, value } = evento.target;
  if (name === "sabores") escolha.sabores = alternarSabor(escolha.sabores, value);
  else escolha[name] = value;
  atualizarTela();
}

function sortearKit() {
  const misturados = [...OPCOES_KIT.sabores].sort(() => Math.random() - 0.5);
  escolha = normalizarKit({
    ...escolha, // o número de convidados e os cupcakes continuam os mesmos
    bolo: umDe(OPCOES_KIT.bolo).id,
    sabores: misturados.slice(0, 1 + Math.floor(Math.random() * MAXIMO_DE_SABORES)).map((s) => s.id),
    cor: umDe(OPCOES_KIT.cor).id,
  });
  atualizarTela();
}

function iniciarKit() {
  Object.entries(OPCOES_KIT).forEach(([grupo, opcoes]) => renderizarOpcoes(grupo, opcoes, grupo === "sabores" ? "checkbox" : "radio"));
  document.getElementById("kit-a-confirmar").hidden = KIT_CONFIRMADO;
  prepararEnvio(() => guardarMontado("kits", escolha, posicaoNoPedido), posicaoNoPedido !== null);

  desenharKit(document.getElementById("desenho"), escolha);
  atualizarTela();

  document.getElementById("form-kit").addEventListener("input", aoEscolher);
  document.getElementById("sortear").addEventListener("click", sortearKit);
}

document.addEventListener("DOMContentLoaded", iniciarKit);
