/*
 * Testes automáticos das regras do "Monte seus brigadeiros".
 * Para rodar (precisa do Node.js instalado):  node --test tests/*.test.js
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const { OPCOES_BRIGADEIRO, BRIGADEIRO_PADRAO } = require("../js/brigadeiro-opcoes.js");
const { faixaDoTotal, passoDaParte, dividirTotal, normalizarBrigadeiros, alternarSabor, ajustarParte, nomeDosBrigadeiros, descreverBrigadeiros, brigadeirosParaBusca, buscaParaBrigadeiros } = require("../js/brigadeiro-escolha.js");
const { repartirLugares } = require("../js/brigadeiro-desenho.js");

const soma = (lista) => lista.reduce((a, b) => a + b, 0);
const EXEMPLO = {
  total: "50",
  sabores: ["belga", "ninho", "pistache"],
  partes: [30, 10, 10],
  confeito: "da-casa",
  enfeite: "coracao",
  corEnfeite: "vermelho",
  forminha: "rosa",
};

test("dividirTotal fecha a conta em toda quantidade e número de sabores", () => {
  for (const total of [4, 10, 16, 50, 100, 137, 152, 9999]) {
    for (let n = 1; n <= 4; n++) {
      const partes = dividirTotal(total, n);
      assert.equal(soma(partes), total);
      assert.ok(partes.every((p) => p >= passoDaParte(total)), `${total} em ${n}`);
      assert.deepEqual(normalizarBrigadeiros({ total, sabores: ["belga", "ninho", "cafe", "morango"].slice(0, n), partes }).partes, partes);
    }
  }
});

test("o 100+ aceita qualquer número inteiro a partir de 100", () => {
  assert.equal(faixaDoTotal("150").id, "100");
  assert.equal(normalizarBrigadeiros({ total: "150" }).total, "150");
  for (const total of ["99", "25", "0", "-4", "120.5", "", "abc", "10000"]) {
    assert.equal(faixaDoTotal(total), undefined, total);
    assert.equal(normalizarBrigadeiros({ total }).total, BRIGADEIRO_PADRAO.total);
  }
});

test("até 16, o desenho mostra exatamente o que foi escolhido", () => {
  for (const { id, colunas, fileiras } of OPCOES_BRIGADEIRO.total.slice(0, 3)) {
    assert.equal(colunas * fileiras, Number(id));
    for (let a = 1; a < id; a++) for (let b = 0; a + b < id; b++) for (let c = 0; a + b + c < id; c++) {
      const partes = [a, b, c, id - a - b - c].filter(Boolean);
      const lugares = repartirLugares(partes, colunas, fileiras).flat();
      assert.deepEqual(partes.map((_, i) => lugares.filter((l) => l === i).length), partes);
    }
  }
});

test("a seleção padrão só usa opções que existem", () => {
  const { partes, ...resto } = normalizarBrigadeiros(BRIGADEIRO_PADRAO);
  assert.deepEqual(resto, BRIGADEIRO_PADRAO);
});

test("normalizarBrigadeiros corrige divisão errada e opção desconhecida", () => {
  assert.deepEqual(normalizarBrigadeiros({ ...EXEMPLO, partes: [30, 30, 10] }).partes, [20, 15, 15]);
  assert.deepEqual(normalizarBrigadeiros({ ...EXEMPLO, sabores: ["belga", "nao-existe"], partes: [] }).sabores, ["belga"]);
  assert.equal(normalizarBrigadeiros({ forminha: "xadrez" }).forminha, BRIGADEIRO_PADRAO.forminha);
});

test("alternarSabor mantém de um a quatro", () => {
  assert.deepEqual(alternarSabor(["belga"], "belga"), ["belga"]);
  assert.deepEqual(alternarSabor(["belga", "ninho"], "belga"), ["ninho"]);
  assert.deepEqual(alternarSabor(["belga", "ninho", "cafe", "morango"], "pistache"), ["ninho", "cafe", "morango", "pistache"]);
});

test("ajustarParte não muda o total nem deixa sabor com menos de 5", () => {
  assert.deepEqual(ajustarParte([20, 15, 15], 1, 5), [15, 20, 15]);
  assert.deepEqual(ajustarParte([20, 15, 15], 0, -5), [15, 20, 15]);
  assert.deepEqual(ajustarParte([45, 5], 0, 5), [45, 5]);
  assert.deepEqual(ajustarParte([50], 0, 5), [50]);
});

test("nome e descrição para o WhatsApp", () => {
  assert.equal(nomeDosBrigadeiros(EXEMPLO), "Seleção de 50 brigadeiros");
  assert.deepEqual(descreverBrigadeiros(EXEMPLO), [
    "Sabores: 30 de chocolate belga, 10 de leite ninho e 10 de pistache",
    "Cobertura: a que combina com cada sabor",
    "Enfeite: coração (vermelho)",
    "Forminha: rosa",
  ]);
  assert.equal(descreverBrigadeiros({ ...EXEMPLO, enfeite: "nenhum" })[2], "Sem enfeite");
});

test("a escolha vai para o endereço e volta igual", () => {
  assert.deepEqual(buscaParaBrigadeiros(brigadeirosParaBusca(EXEMPLO)), EXEMPLO);
});
