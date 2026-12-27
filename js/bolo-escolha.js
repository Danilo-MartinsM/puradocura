/*
 * ============================================================
 *  ESCOLHA DO BOLO: regras do "Monte seu bolo"
 * ============================================================
 * Não mexe na página: só confere, descreve e transforma em endereço o que
 * a pessoa escolheu. Uma escolha tem este formato:
 *
 *   { pessoas: "10-a-20", massa: "cacau", recheio: ["brigadeiro", "ninho"],
 *     cobertura: "ganache", sabor: "ao-leite",
 *     finalizacao: "morangos", plaquinha: "Parabéns" }
 *
 * "sabor" é o da cobertura, e fica vazio no bolo sem cobertura.
 * "recheio" tem sempre dois ids, um por camada. Iguais = um sabor só.
 */
// (Técnico) Nos testes, o Node precisa buscar as opções no outro arquivo.
if (typeof require !== "undefined") Object.assign(globalThis, require("./bolo-opcoes.js"));

function acharOpcao(grupo, id) {
  return OPCOES_BOLO[grupo].find((opcao) => opcao.id === id);
}

// Sabor da cobertura escolhida, ou undefined quando o bolo é sem cobertura.
function acharSabor(escolha) {
  return acharOpcao("cobertura", escolha.cobertura).sabores.find((s) => s.id === escolha.sabor);
}

// Troca o que faltar ou não existir pelo padrão. Assim um link antigo, com um
// sabor que saiu do cardápio, continua abrindo.
function normalizarEscolha(escolha = {}) {
  const padrao = { pessoas: "10-a-20", ...COMBINACOES[0].escolha };
  const valido = (grupo, id, reserva) => (acharOpcao(grupo, id) || acharOpcao(grupo, reserva) || OPCOES_BOLO[grupo][0]).id;
  const recheios = [].concat(escolha.recheio || []).filter((id) => acharOpcao("recheio", id));
  const primeiro = recheios[0] || valido("recheio", padrao.recheio[0]);

  // O sabor depende do tipo: se não existir nesse tipo, vale o primeiro da lista
  const cobertura = valido("cobertura", escolha.cobertura, padrao.cobertura);
  const { sabores } = acharOpcao("cobertura", cobertura);
  const sabor = sabores.find((s) => s.id === escolha.sabor) || sabores[0];

  return {
    pessoas: valido("pessoas", escolha.pessoas, padrao.pessoas),
    massa: valido("massa", escolha.massa, padrao.massa),
    recheio: [primeiro, recheios[1] || primeiro],
    cobertura,
    sabor: sabor ? sabor.id : "",
    finalizacao: valido("finalizacao", escolha.finalizacao, padrao.finalizacao),
    plaquinha: Array.from(String(escolha.plaquinha || "").replace(/\s+/g, " ").trim()).slice(0, LIMITE_PLAQUINHA).join(""),
  };
}

// Marca ou desmarca um recheio. Fica sempre com um ou dois: o terceiro entra
// no lugar do mais antigo, e o último que sobrou não sai.
function alternarRecheio(atuais, id) {
  const lista = [...new Set(atuais)];
  if (lista.includes(id)) return lista.length === 1 ? lista : lista.filter((r) => r !== id);
  return [...lista, id].slice(-2);
}

function nomesDosRecheios(escolha) {
  return [...new Set(escolha.recheio)].map((id) => acharOpcao("recheio", id).nome.toLowerCase()).join(" e ");
}

// Linhas que vão para o resumo do pedido e para a mensagem do WhatsApp.
function descreverBolo(entrada) {
  const e = normalizarEscolha(entrada);
  const nome = (grupo) => acharOpcao(grupo, e[grupo]).nome.toLowerCase();
  const linhas = [
    "Massa: " + nome("massa"),
    "Recheio: " + nomesDosRecheios(e),
    e.sabor ? `Cobertura: ${nome("cobertura")} (${acharSabor(e).nome.toLowerCase()})` : "Sem cobertura",
    "Finalização: " + nome("finalizacao"),
  ];
  if (e.plaquinha) linhas.push(`Plaquinha: "${e.plaquinha}"`);
  return linhas;
}

function nomeDoBolo(entrada) {
  return `Bolo montado para ${acharOpcao("pessoas", normalizarEscolha(entrada).pessoas).nome.toLowerCase()} pessoas`;
}

// Escolha → "massa=cacau&recheio=brigadeiro&recheio=ninho..." e o caminho de volta.
function escolhaParaBusca(entrada) {
  const e = normalizarEscolha(entrada);
  const busca = new URLSearchParams();
  for (const [campo, valor] of Object.entries(e)) {
    [].concat(valor).forEach((v) => v && busca.append(campo, v));
  }
  return busca.toString();
}

function buscaParaEscolha(texto) {
  const busca = new URLSearchParams(texto);
  return normalizarEscolha({ ...Object.fromEntries(busca), recheio: busca.getAll("recheio") });
}

if (typeof module !== "undefined") {
  module.exports = { acharOpcao, acharSabor, normalizarEscolha, alternarRecheio, descreverBolo, nomeDoBolo, escolhaParaBusca, buscaParaEscolha };
}
