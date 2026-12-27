/*
 * ============================================================
 *  ESCOLHA DOS BRIGADEIROS: regras do "Monte seus brigadeiros"
 * ============================================================
 * Não mexe na página: confere, divide as quantidades e descreve o que a
 * pessoa escolheu. Uma escolha tem este formato:
 *
 *   { total: "50", sabores: ["belga", "ninho"], partes: [30, 20],
 *     confeito: "da-casa", enfeite: "coracao", corEnfeite: "vermelho",
 *     forminha: "rosa" }
 *
 * "partes" diz quantos são de cada sabor, na mesma ordem. A soma é o total.
 */
// (Técnico) Nos testes, o Node precisa buscar as opções no outro arquivo.
if (typeof require !== "undefined") Object.assign(globalThis, require("./brigadeiro-opcoes.js"));

function acharDoBrigadeiro(grupo, id) {
  return OPCOES_BRIGADEIRO[grupo].find((opcao) => opcao.id === id);
}

// A opção de quantidade em que um total se encaixa: "150" é da opção "100+".
function faixaDoTotal(total) {
  const livre = OPCOES_BRIGADEIRO.total.find((opcao) => opcao.livre);
  const n = Number(total);
  const cabeNaLivre = livre && Number.isInteger(n) && n >= Number(livre.id) && n <= MAXIMO_DE_BRIGADEIROS;
  return acharDoBrigadeiro("total", String(total)) || (cabeNaLivre ? livre : undefined);
}

// Em caixa pequena cada sabor muda de 1 em 1; nas grandes, de 5 em 5.
function passoDaParte(total) {
  return Number(total) < 50 ? 1 : 5;
}

// Divide o total em partes o mais iguais possível, respeitando o passo.
// O que não completa um passo (os 2 de 152) fica com o primeiro sabor.
function dividirTotal(total, quantos) {
  const passo = passoDaParte(total);
  const passos = Math.floor(total / passo);
  const partes = Array.from({ length: quantos }, (_, i) => (Math.floor(passos / quantos) + (i < passos % quantos ? 1 : 0)) * passo);
  partes[0] += total % passo;
  return partes;
}

// Troca o que faltar ou não existir pelo padrão e acerta a divisão.
function normalizarBrigadeiros(escolha = {}) {
  const valido = (grupo) => (acharDoBrigadeiro(grupo, escolha[grupo]) || acharDoBrigadeiro(grupo, BRIGADEIRO_PADRAO[grupo]) || OPCOES_BRIGADEIRO[grupo][0]).id;
  let sabores = [...new Set([].concat(escolha.sabores || []))].filter((id) => acharDoBrigadeiro("sabores", id)).slice(0, MAXIMO_DE_SABORES);
  if (!sabores.length) sabores = [...BRIGADEIRO_PADRAO.sabores];

  const total = faixaDoTotal(escolha.total) ? String(Number(escolha.total)) : valido("total");
  const partes = [].concat(escolha.partes || []).map(Number);
  const partesValem = partes.length === sabores.length &&
    partes.every((n) => Number.isInteger(n) && n >= passoDaParte(total)) &&
    partes.reduce((a, b) => a + b, 0) === Number(total);

  return {
    total,
    sabores,
    partes: partesValem ? partes : dividirTotal(Number(total), sabores.length),
    confeito: valido("confeito"),
    enfeite: valido("enfeite"),
    corEnfeite: valido("corEnfeite"),
    forminha: valido("forminha"),
  };
}

// Marca ou desmarca um sabor. O último não sai; passando do máximo, sai o mais antigo.
function alternarSabor(atuais, id) {
  if (atuais.includes(id)) return atuais.length === 1 ? atuais : atuais.filter((s) => s !== id);
  return [...atuais, id].slice(-MAXIMO_DE_SABORES);
}

// Muda a parte de um sabor sem mexer no total: o que entra em um sai do sabor
// que tem mais, e o que sai vai para o que tem menos.
function ajustarParte(partes, indice, delta) {
  const outros = partes.map((n, i) => ({ n, i })).filter((p) => p.i !== indice);
  if (!outros.length) return partes;
  outros.sort((a, b) => (delta > 0 ? b.n - a.n : a.n - b.n));
  const novas = [...partes];
  novas[indice] += delta;
  novas[outros[0].i] -= delta;
  return novas.every((n) => n >= Math.abs(delta)) ? novas : partes;
}

// ["a", "b", "c"] → "a, b e c"
function juntarNomes(nomes) {
  return nomes.length < 2 ? nomes.join("") : nomes.slice(0, -1).join(", ") + " e " + nomes.at(-1);
}

function nomeDosBrigadeiros(entrada) {
  return `Seleção de ${normalizarBrigadeiros(entrada).total} brigadeiros`;
}

// Linhas que vão para o resumo do pedido e para a mensagem do WhatsApp.
function descreverBrigadeiros(entrada) {
  const e = normalizarBrigadeiros(entrada);
  const nome = (grupo, id = e[grupo]) => acharDoBrigadeiro(grupo, id).nome.toLowerCase();
  return [
    "Sabores: " + juntarNomes(e.sabores.map((id, i) => `${e.partes[i]} de ${nome("sabores", id)}`)),
    "Cobertura: " + nome("confeito"),
    e.enfeite === "nenhum" ? "Sem enfeite" : `Enfeite: ${nome("enfeite")} (${nome("corEnfeite")})`,
    "Forminha: " + nome("forminha"),
  ];
}

// Escolha → "total=50&sabores=belga&sabores=ninho..." e o caminho de volta.
function brigadeirosParaBusca(entrada) {
  const busca = new URLSearchParams();
  for (const [campo, valor] of Object.entries(normalizarBrigadeiros(entrada))) {
    [].concat(valor).forEach((v) => busca.append(campo, v));
  }
  return busca.toString();
}

function buscaParaBrigadeiros(texto) {
  const busca = new URLSearchParams(texto);
  return normalizarBrigadeiros({ ...Object.fromEntries(busca), sabores: busca.getAll("sabores"), partes: busca.getAll("partes") });
}

if (typeof module !== "undefined") {
  module.exports = { faixaDoTotal, passoDaParte, dividirTotal, normalizarBrigadeiros, alternarSabor, ajustarParte, juntarNomes, nomeDosBrigadeiros, descreverBrigadeiros, brigadeirosParaBusca, buscaParaBrigadeiros };
}
