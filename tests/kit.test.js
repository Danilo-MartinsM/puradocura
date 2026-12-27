/*
 * Testes automáticos do "Kit festa" e do "Antes de pedir".
 * Para rodar (precisa do Node.js instalado):  node --test tests/*.test.js
 */
const test = require("node:test");
const assert = require("node:assert/strict");

// No site, os arquivos se enxergam por estarem na mesma página. Aqui, juntamos à mão.
const carregar = (arquivo) => Object.assign(globalThis, require("../js/" + arquivo));
["bolo-opcoes.js", "brigadeiro-opcoes.js", "bolo-escolha.js", "brigadeiro-escolha.js", "kit-opcoes.js"].forEach(carregar);
const { normalizarKit, boloDoKit, brigadeirosDoKit, nomeDoKit, descreverKit, kitParaBusca, buscaParaKit } = require("../js/kit-escolha.js");
const { ANTES_DE_PEDIR } = require("../js/produtos.js");

test("todo kit usa tamanhos e quantidades que o site aceita", () => {
  for (const { id, bolo } of OPCOES_KIT.convidados) {
    const kit = normalizarKit({ convidados: id });
    assert.equal(normalizarEscolha(boloDoKit(kit)).pessoas, bolo);
    const caixa = brigadeirosDoKit(kit);
    assert.equal(normalizarBrigadeiros(caixa).total, caixa.total);
  }
});

test("o kit padrão só usa opções que existem", () => {
  assert.deepEqual(normalizarKit(KIT_PADRAO), KIT_PADRAO);
  assert.deepEqual(normalizarKit({ convidados: "999", bolo: "x", sabores: ["x"], cor: "x" }), KIT_PADRAO);
});

test("descreverKit lista o que vem, com e sem cupcakes", () => {
  assert.equal(nomeDoKit(KIT_PADRAO), "Kit festa para 20 convidados");
  assert.deepEqual(descreverKit(KIT_PADRAO), [
    "Bolo para 10 a 20 pessoas: ninho com morango",
    "100 brigadeiros: chocolate belga, leite ninho e morango, divididos por igual",
    "24 cupcakes",
    "Cor da festa: rosa",
  ]);
  const linhas = descreverKit({ ...KIT_PADRAO, sabores: ["belga"], cupcakes: "nao" });
  assert.equal(linhas[1], "100 brigadeiros: chocolate belga");
  assert.equal(linhas[2], "Sem cupcakes");
});

test("a escolha do kit vai e volta pelo endereço", () => {
  const kit = { convidados: "50", bolo: "pistache-com-ninho", sabores: ["cafe", "pistache"], cupcakes: "nao", cor: "azul" };
  assert.deepEqual(buscaParaKit(kitParaBusca(kit)), kit);
});

test("Antes de pedir tem título, texto e diz se está confirmado", () => {
  for (const item of ANTES_DE_PEDIR) {
    assert.ok(item.titulo && item.texto);
    assert.equal(typeof item.confirmado, "boolean", item.titulo);
  }
});
