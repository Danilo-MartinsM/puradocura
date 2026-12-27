/*
 * ============================================================
 *  PÁGINA "MONTE SEU BOLO" (bolo.html)
 * ============================================================
 * Desenha as opções de js/bolo-opcoes.js, atualiza o bolo a cada toque e
 * guarda o resultado no pedido. O que vale também para os brigadeiros está
 * em js/montar.js.
 */
let escolha = buscaParaEscolha(location.search);
const posicaoNoPedido = new URLSearchParams(location.search).get("mudar"); // null = bolo novo

// Os sabores mudam conforme o tipo de cobertura; sem cobertura, o grupo some.
function renderizarSabores() {
  const { nome, sabores } = acharOpcao("cobertura", escolha.cobertura);
  const grupo = document.getElementById("grupo-sabor");
  if (grupo.dataset.tipo === escolha.cobertura) return;
  grupo.dataset.tipo = escolha.cobertura;
  grupo.hidden = !sabores.length;
  document.getElementById("titulo-sabor").textContent = `Sabor da cobertura (${nome.toLowerCase()})`;
  renderizarOpcoes("sabor", sabores);
}

function atualizarTela() {
  renderizarSabores();
  marcarOpcoes(escolha);
  atualizarBolo(document.getElementById("desenho"), escolha);
  document.getElementById("frase").textContent =
    `Massa de ${acharOpcao("massa", escolha.massa).nome.toLowerCase()}, recheio de ${nomesDosRecheios(escolha)}`;
}

function aoEscolher(evento) {
  const { name, value } = evento.target;
  if (name === "recheio") escolha.recheio = alternarRecheio(escolha.recheio, value);
  else escolha[name] = value;
  escolha = normalizarEscolha(escolha);
  atualizarTela();
}

function sortearBolo() {
  const { massa, recheio, cobertura, finalizacao } = OPCOES_BOLO;
  escolha = normalizarEscolha({
    ...escolha,
    massa: umDe(massa).id,
    recheio: [umDe(recheio).id, umDe(recheio).id],
    ...sortearCobertura(cobertura),
    finalizacao: umDe(finalizacao).id,
  });
  atualizarTela();
}

// Sorteia o tipo e, se houver, um sabor daquele tipo.
function sortearCobertura(tipos) {
  const tipo = umDe(tipos);
  const sabor = umDe(tipo.sabores);
  return { cobertura: tipo.id, sabor: sabor ? sabor.id : "" };
}

// O menor preço entre os bolos do cardápio serve de ponto de partida.
function textoDoPreco() {
  const precos = PRODUTOS.filter((p) => p.categoria === "Bolos").map((p) => lerPreco(p.preco)).filter(Boolean);
  const comeco = precos.length ? `Nossos bolos começam em ${formatarPreco(Math.min(...precos))}. ` : "";
  return comeco + "O valor do seu a confeiteira confirma no WhatsApp.";
}

function iniciarBolo() {
  Object.entries(OPCOES_BOLO).forEach(([grupo, opcoes]) => renderizarOpcoes(grupo, opcoes, grupo === "recheio" ? "checkbox" : "radio"));
  const plaquinha = document.getElementById("campo-plaquinha");
  plaquinha.maxLength = LIMITE_PLAQUINHA;
  plaquinha.value = escolha.plaquinha;
  document.getElementById("preco").textContent = textoDoPreco();
  prepararEnvio(() => guardarMontado("bolos", escolha, posicaoNoPedido), posicaoNoPedido !== null);

  desenharBolo(document.getElementById("desenho"), escolha, true);
  atualizarTela();

  document.getElementById("form-bolo").addEventListener("input", aoEscolher);
  document.getElementById("sortear").addEventListener("click", sortearBolo);
}

document.addEventListener("DOMContentLoaded", iniciarBolo);
