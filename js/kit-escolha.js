/*
 * ============================================================
 *  ESCOLHA DO KIT: regras e textos do "Kit festa"
 * ============================================================
 * Não mexe na página. Uma escolha tem este formato:
 *
 *   { convidados: "20", bolo: "ninho-com-morango", sabores: ["belga"],
 *     cupcakes: "sim", cor: "rosa" }
 */

function acharDoKit(grupo, id) {
  return OPCOES_KIT[grupo].find((opcao) => opcao.id === id);
}

// Troca o que faltar ou não existir pelo padrão.
function normalizarKit(escolha = {}) {
  const valido = (grupo) => (acharDoKit(grupo, escolha[grupo]) || acharDoKit(grupo, KIT_PADRAO[grupo]) || OPCOES_KIT[grupo][0]).id;
  const sabores = [...new Set([].concat(escolha.sabores || []))].filter((id) => acharDoKit("sabores", id)).slice(0, MAXIMO_DE_SABORES);
  return {
    convidados: valido("convidados"),
    bolo: valido("bolo"),
    sabores: sabores.length ? sabores : [...KIT_PADRAO.sabores],
    cupcakes: valido("cupcakes"),
    cor: valido("cor"),
  };
}

// O kit em escolhas que os desenhos do bolo e da caixa entendem.
function boloDoKit(kit) {
  return { ...acharDoKit("bolo", kit.bolo).escolha, pessoas: acharDoKit("convidados", kit.convidados).bolo };
}

function brigadeirosDoKit(kit) {
  return { total: String(acharDoKit("convidados", kit.convidados).brigadeiros), sabores: kit.sabores, forminha: kit.cor };
}

function nomeDoKit(entrada) {
  return `Kit festa para ${normalizarKit(entrada).convidados} convidados`;
}

// O que vem no kit, sem os sabores: ["Bolo para 10 a 20 pessoas", ...]
function itensDoKit(entrada) {
  const kit = normalizarKit(entrada);
  const { bolo, brigadeiros, cupcakes } = acharDoKit("convidados", kit.convidados);
  const itens = [`Bolo para ${acharOpcao("pessoas", bolo).nome.toLowerCase()} pessoas`, `${brigadeiros} brigadeiros`];
  if (kit.cupcakes === "sim") itens.push(`${cupcakes} cupcakes`);
  return itens;
}

// Linhas que vão para o resumo do pedido e para a mensagem do WhatsApp.
function descreverKit(entrada) {
  const kit = normalizarKit(entrada);
  const [bolo, brigadeiros, cupcakes] = itensDoKit(kit);
  const sabores = juntarNomes(kit.sabores.map((id) => acharDoKit("sabores", id).nome.toLowerCase()));
  return [
    `${bolo}: ${acharDoKit("bolo", kit.bolo).nome.toLowerCase()}`,
    `${brigadeiros}: ${sabores}${kit.sabores.length > 1 ? ", divididos por igual" : ""}`,
    cupcakes || "Sem cupcakes",
    "Cor da festa: " + acharDoKit("cor", kit.cor).nome.toLowerCase(),
  ];
}

// Escolha → "convidados=20&bolo=..." e o caminho de volta.
function kitParaBusca(entrada) {
  const busca = new URLSearchParams();
  for (const [campo, valor] of Object.entries(normalizarKit(entrada))) {
    [].concat(valor).forEach((v) => busca.append(campo, v));
  }
  return busca.toString();
}

function buscaParaKit(texto) {
  const busca = new URLSearchParams(texto);
  return normalizarKit({ ...Object.fromEntries(busca), sabores: busca.getAll("sabores") });
}

if (typeof module !== "undefined") {
  module.exports = { normalizarKit, boloDoKit, brigadeirosDoKit, nomeDoKit, itensDoKit, descreverKit, kitParaBusca, buscaParaKit };
}
