/*
 * ============================================================
 *  PÁGINA "MONTE SEUS BRIGADEIROS" (brigadeiro.html)
 * ============================================================
 * Desenha as opções de js/brigadeiro-opcoes.js, atualiza a caixa a cada
 * toque e guarda o resultado no pedido. O que vale também para o bolo está
 * em js/montar.js.
 */
let escolha = buscaParaBrigadeiros(location.search);
const posicaoNoPedido = new URLSearchParams(location.search).get("mudar"); // null = seleção nova

// Linhas "− 5 +" de cada sabor. Com um sabor só, não há o que dividir.
function renderizarPartes() {
  const passo = passoDaParte(escolha.total);
  document.getElementById("grupo-partes").hidden = escolha.sabores.length < 2;
  document.getElementById("partes").innerHTML = escolha.sabores.map((id, i) => {
    const { nome, cor } = acharDoBrigadeiro("sabores", id);
    const botao = (delta, sinal, texto) => {
      const podeMudar = ajustarParte(escolha.partes, i, delta) !== escolha.partes;
      return `<button type="button" data-indice="${i}" data-mudanca="${delta}" aria-label="${texto}: ${nome}" ${podeMudar ? "" : "disabled"}>${sinal}</button>`;
    };
    return `
    <li>
      <span class="opcao__cor" style="background:${cor}"></span>
      <span class="partes__nome">${nome}</span>
      <span class="qtd" role="group" aria-label="Quantidade de ${nome}">
        ${botao(-passo, "−", `Tirar ${passo}`)}
        <span class="qtd__valor">${escolha.partes[i]}</span>
        ${botao(passo, "+", `Mais ${passo}`)}
      </span>
    </li>`;
  }).join("");
}

function atualizarTela() {
  renderizarPartes();
  const faixa = faixaDoTotal(escolha.total);
  marcarOpcoes({ ...escolha, total: faixa.id });
  document.getElementById("quantos").hidden = !faixa.livre;
  document.getElementById("campo-quantos").disabled = !faixa.livre; // escondido, não pode travar o envio
  document.getElementById("grupo-cor-enfeite").hidden = escolha.enfeite === "nenhum";
  atualizarBrigadeiros(document.getElementById("desenho"), escolha);
  document.getElementById("frase").textContent = `${escolha.total} brigadeiros: ` +
    juntarNomes(escolha.sabores.map((id) => acharDoBrigadeiro("sabores", id).nome.toLowerCase()));
}

// Campo "Quantos você quer?", que só aparece na opção "100+".
function preencherQuantos() {
  const campo = document.getElementById("campo-quantos");
  campo.value = escolha.total;
  campo.setCustomValidity("");
}

function trocarTotal(total) {
  escolha = normalizarBrigadeiros({ ...escolha, total, partes: [] });
  atualizarTela();
}

// Enquanto a pessoa digita, só vale o número que cabe na opção. O que não
// cabe fica no campo, e o aviso aparece ao tentar colocar no pedido.
function aoDigitarQuantos(campo) {
  const vale = Boolean(faixaDoTotal(campo.value)?.livre);
  campo.setCustomValidity(vale ? "" : "Digite um número a partir de 100. Para menos, escolha uma das quantidades acima.");
  if (vale) trocarTotal(campo.value);
}

function aoMudarQuantos(evento) {
  const botao = evento.target.closest("[data-soma]");
  if (!botao) return;
  const novo = Number(escolha.total) + Number(botao.dataset.soma);
  trocarTotal(Math.min(Math.max(novo, 100), MAXIMO_DE_BRIGADEIROS));
  preencherQuantos();
}

function aoEscolher(evento) {
  const { name, value } = evento.target;
  if (name === "quantos") return aoDigitarQuantos(evento.target);
  if (name === "total") {
    trocarTotal(value);
    return preencherQuantos();
  }
  if (name === "sabores") escolha.sabores = alternarSabor(escolha.sabores, value);
  else escolha[name] = value;
  // Mudaram os sabores: divide de novo em partes iguais
  if (name === "sabores") escolha.partes = [];
  escolha = normalizarBrigadeiros(escolha);
  atualizarTela();
}

function aoMudarParte(evento) {
  const botao = evento.target.closest("[data-mudanca]");
  if (!botao) return;
  const { indice, mudanca } = botao.dataset;
  escolha.partes = ajustarParte(escolha.partes, Number(indice), Number(mudanca));
  atualizarTela();

  // Os botões foram refeitos: devolve o foco e mostra o toque no novo
  const novo = document.querySelector(`[data-indice="${indice}"][data-mudanca="${mudanca}"]`);
  const grupo = novo.closest(".qtd");
  (novo.disabled ? grupo.querySelector("button:not(:disabled)") : novo)?.focus({ preventScroll: true });
  mostrarToque(grupo);
  document.getElementById("anuncio").textContent = escolha.sabores
    .map((id, i) => `${acharDoBrigadeiro("sabores", id).nome}: ${escolha.partes[i]}`).join(", ");
}

function sortearBrigadeiros() {
  const { sabores, confeito, enfeite, corEnfeite, forminha } = OPCOES_BRIGADEIRO;
  const misturados = [...sabores].sort(() => Math.random() - 0.5);
  escolha = normalizarBrigadeiros({
    total: escolha.total,
    sabores: misturados.slice(0, 1 + Math.floor(Math.random() * MAXIMO_DE_SABORES)).map((s) => s.id),
    confeito: umDe(confeito).id,
    enfeite: umDe(enfeite).id,
    corEnfeite: umDe(corEnfeite).id,
    forminha: umDe(forminha).id,
  });
  atualizarTela();
}

// O brigadeiro de encomenda mais barato do cardápio serve de ponto de partida.
function textoDoPreco() {
  const [maisBarato] = PRODUTOS
    .filter((p) => p.categoria === "Brigadeiros" && p.tipo === "encomenda" && lerPreco(p.preco))
    .sort((a, b) => lerPreco(a.preco) - lerPreco(b.preco));
  const comeco = maisBarato ? `No cardápio: ${maisBarato.nome.toLowerCase()} ${formatarPreco(maisBarato.preco, maisBarato.aPartirDe)}. ` : "";
  return comeco + "O valor da sua seleção a confeiteira confirma no WhatsApp.";
}

function iniciarBrigadeiro() {
  Object.entries(OPCOES_BRIGADEIRO).forEach(([grupo, opcoes]) => renderizarOpcoes(grupo, opcoes, grupo === "sabores" ? "checkbox" : "radio"));
  document.getElementById("preco").textContent = textoDoPreco();
  prepararEnvio(() => guardarMontado("brigadeiros", escolha, posicaoNoPedido), posicaoNoPedido !== null);

  desenharBrigadeiros(document.getElementById("desenho"), escolha);
  atualizarTela();
  preencherQuantos();

  document.getElementById("quantos").addEventListener("click", aoMudarQuantos);
  document.getElementById("campo-quantos").addEventListener("keydown", (evento) => {
    if (evento.key !== "Enter") return;
    evento.preventDefault(); // Enter fecha o teclado do celular, sem enviar
    evento.target.blur();
  });
  document.getElementById("form-brigadeiro").addEventListener("input", aoEscolher);
  document.getElementById("partes").addEventListener("click", aoMudarParte);
  document.getElementById("sortear").addEventListener("click", sortearBrigadeiros);
}

document.addEventListener("DOMContentLoaded", iniciarBrigadeiro);
