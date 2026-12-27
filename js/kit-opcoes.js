/*
 * ============================================================
 *  OPÇÕES DO "KIT FESTA": o que vem para cada número de convidados
 * ============================================================
 * A página kit.html, o desenho e a mensagem do WhatsApp se ajustam sozinhos.
 *
 * PROVISÓRIO: a confeiteira ainda não confirmou que faz kits, nem estas
 * quantidades. A conta usada foi 5 brigadeiros e 1 cupcake por pessoa (os
 * cupcakes arredondados para fechar a dúzia).
 *
 * Quando ela confirmar, troque os números abaixo e mude KIT_CONFIRMADO para
 * true: a etiqueta "A confirmar" some da página.
 */
const KIT_CONFIRMADO = false;

/*
 *   id e nome:   número de convidados
 *   bolo:        tamanho do bolo (um id de "pessoas" em js/bolo-opcoes.js)
 *   brigadeiros: 4, 10, 16, 50 ou qualquer número a partir de 100
 *   cupcakes:    quantos vão
 *   preco:       só o número (ex.: 380). Com null, o site diz que o valor é
 *                confirmado no WhatsApp
 */
const OPCOES_KIT = {
  convidados: [
    { id: "10", nome: "10", bolo: "ate-10", brigadeiros: 50, cupcakes: 12, preco: null },
    { id: "20", nome: "20", bolo: "10-a-20", brigadeiros: 100, cupcakes: 24, preco: null },
    { id: "30", nome: "30", bolo: "20-a-30", brigadeiros: 150, cupcakes: 36, preco: null },
    { id: "50", nome: "50", bolo: "mais-de-30", brigadeiros: 250, cupcakes: 60, preco: null },
  ],
  bolo: COMBINACOES, // os mesmos bolos da página inicial
  sabores: OPCOES_BRIGADEIRO.sabores,
  cupcakes: [
    { id: "sim", nome: "Com cupcakes" },
    { id: "nao", nome: "Sem cupcakes" },
  ],
  cor: CORES_DE_FESTA,
};

// O kit que abre a página e aparece no início e no cardápio.
const KIT_PADRAO = {
  convidados: "20",
  bolo: "ninho-com-morango",
  sabores: ["belga", "ninho", "morango"],
  cupcakes: "sim",
  cor: "rosa",
};

// (Técnico) Permite que os testes automáticos em tests/ leiam este arquivo. Não apague.
if (typeof module !== "undefined") module.exports = { OPCOES_KIT, KIT_PADRAO, KIT_CONFIRMADO };
