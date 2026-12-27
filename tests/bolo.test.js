/*
 * Testes automáticos das regras do "Monte seu bolo".
 * Para rodar (precisa do Node.js instalado):  node --test tests/*.test.js
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const { OPCOES_BOLO, COMBINACOES } = require("../js/bolo-opcoes.js");
const { normalizarEscolha, alternarRecheio, descreverBolo, nomeDoBolo, escolhaParaBusca, buscaParaEscolha } = require("../js/bolo-escolha.js");

const EXEMPLO = {
  pessoas: "20-a-30",
  massa: "cacau",
  recheio: ["brigadeiro", "ninho-morango"],
  cobertura: "ganache",
  sabor: "ao-leite",
  finalizacao: "morangos",
  plaquinha: "Parabéns, Lia",
};

test("as combinações da página inicial só usam opções que existem", () => {
  for (const { nome, escolha } of COMBINACOES) {
    const { pessoas, plaquinha, ...resto } = normalizarEscolha(escolha);
    assert.deepEqual(resto, escolha, nome);
  }
});

test("não há ids repetidos nas opções", () => {
  for (const [grupo, lista] of Object.entries(OPCOES_BOLO)) {
    assert.equal(new Set(lista.map((o) => o.id)).size, lista.length, grupo);
  }
});

test("normalizarEscolha completa o que falta e ignora opção desconhecida", () => {
  const e = normalizarEscolha({ massa: "nao-existe", recheio: ["cafe", "nao-existe"], plaquinha: "  a   b " });
  assert.equal(e.massa, COMBINACOES[0].escolha.massa);
  assert.deepEqual(e.recheio, ["cafe", "cafe"]);
  assert.equal(e.plaquinha, "a b");
});

test("alternarRecheio mantém um ou dois", () => {
  assert.deepEqual(alternarRecheio(["cafe", "cafe"], "ninho"), ["cafe", "ninho"]);
  assert.deepEqual(alternarRecheio(["cafe", "ninho"], "pistache"), ["ninho", "pistache"]);
  assert.deepEqual(alternarRecheio(["cafe", "ninho"], "cafe"), ["ninho"]);
  assert.deepEqual(alternarRecheio(["cafe", "cafe"], "cafe"), ["cafe"]);
});

test("descreverBolo e nomeDoBolo", () => {
  assert.equal(nomeDoBolo(EXEMPLO), "Bolo montado para 20 a 30 pessoas");
  assert.deepEqual(descreverBolo(EXEMPLO), [
    "Massa: cacau",
    "Recheio: brigadeiro e ninho com morango",
    "Cobertura: ganache (chocolate ao leite)",
    "Finalização: morangos",
    'Plaquinha: "Parabéns, Lia"',
  ]);
});

test("bolo sem cobertura é descrito sem repetir a palavra", () => {
  const linhas = descreverBolo({ ...EXEMPLO, cobertura: "sem" });
  assert.equal(linhas[2], "Sem cobertura");
});

test("o sabor acompanha o tipo de cobertura", () => {
  assert.equal(normalizarEscolha({ ...EXEMPLO, cobertura: "buttercream" }).sabor, "baunilha");
  assert.equal(normalizarEscolha({ ...EXEMPLO, cobertura: "sem" }).sabor, "");
  assert.equal(normalizarEscolha({ ...EXEMPLO, cobertura: "buttercream", sabor: "cafe" }).sabor, "cafe");
});

test("a escolha vai para o endereço e volta igual", () => {
  assert.deepEqual(buscaParaEscolha(escolhaParaBusca(EXEMPLO)), EXEMPLO);
});
