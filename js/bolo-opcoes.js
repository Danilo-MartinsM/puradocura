/*
 * ============================================================
 *  OPÇÕES DO "MONTE SEU BOLO": sabores, coberturas e tamanhos
 * ============================================================
 * É aqui que se acrescenta ou tira um sabor. A página bolo.html e o
 * desenho se ajustam sozinhos.
 *
 * Cada opção tem:
 *   id:   nome interno, sem espaços nem acentos (vai no endereço da página)
 *   nome: como aparece no site e na mensagem do WhatsApp
 *   cor:  a cor usada no desenho
 *
 * PROVISÓRIO: confirmar com a confeiteira o que ela faz de verdade.
 * Os sabores vieram do próprio cardápio (cacau, brigadeiro, ninho com
 * morango, pistache, café, limão siciliano, doce de leite). A massa de
 * baunilha, os sabores das coberturas, as finalizações e as faixas de
 * pessoas são sugestões.
 */
const OPCOES_BOLO = {
  // "escala" é só o tamanho do bolo no desenho
  pessoas: [
    { id: "ate-10", nome: "Até 10", escala: 0.82 },
    { id: "10-a-20", nome: "10 a 20", escala: 0.9 },
    { id: "20-a-30", nome: "20 a 30", escala: 0.97 },
    { id: "mais-de-30", nome: "Mais de 30", escala: 1.05 },
  ],

  massa: [
    { id: "cacau", nome: "Cacau", cor: "#5b3020" },
    { id: "baunilha", nome: "Baunilha", cor: "#e9bf7c" },
  ],

  // "pedacos" (opcional) desenha pedacinhos dessa cor dentro do recheio
  recheio: [
    { id: "brigadeiro", nome: "Brigadeiro", cor: "#3a1a10" },
    { id: "ninho", nome: "Leite ninho", cor: "#fbf0d6" },
    { id: "ninho-morango", nome: "Ninho com morango", cor: "#fbf0d6", pedacos: "#c92f3a" },
    { id: "doce-de-leite", nome: "Doce de leite", cor: "#bd7431" },
    { id: "pistache", nome: "Pistache", cor: "#a9b56a", pedacos: "#6f7d38" },
    { id: "cafe", nome: "Café", cor: "#94694a" },
    { id: "limao-siciliano", nome: "Limão siciliano", cor: "#f5df82" },
  ],

  // Primeiro o tipo, depois o sabor. O tipo muda o acabamento do desenho:
  // chantilly tem bicos, ganache escorre e buttercream é alisado com espátula.
  // Em cada sabor, "cor" é a lateral e "calda" é o topo, as gotas e os bicos.
  cobertura: [
    { id: "sem", nome: "Sem cobertura", sabores: [] },
    {
      id: "chantilly",
      nome: "Chantilly",
      sabores: [
        { id: "tradicional", nome: "Tradicional", cor: "#fbf4e8", calda: "#fffdf8" },
        { id: "ninho", nome: "Leite ninho", cor: "#f8ebd0", calda: "#fff6e0" },
        { id: "chocolate", nome: "Chocolate", cor: "#a8765a", calda: "#bb8a6c" },
      ],
    },
    {
      id: "ganache",
      nome: "Ganache",
      sabores: [
        { id: "ao-leite", nome: "Chocolate ao leite", cor: "#8a5538", calda: "#643621" },
        { id: "meio-amargo", nome: "Chocolate meio amargo", cor: "#5e3222", calda: "#371a0d" },
        { id: "branco", nome: "Chocolate branco", cor: "#f5e6c6", calda: "#fff5dc" },
      ],
    },
    {
      id: "buttercream",
      nome: "Buttercream",
      sabores: [
        { id: "baunilha", nome: "Baunilha", cor: "#f6e2b4", calda: "#fbecc8" },
        { id: "doce-de-leite", nome: "Doce de leite", cor: "#d79a58", calda: "#e0a968" },
        { id: "pistache", nome: "Pistache", cor: "#c3cb8e", calda: "#d0d7a0" },
        { id: "cafe", nome: "Café", cor: "#b58a68", calda: "#c39a79" },
      ],
    },
  ],

  finalizacao: [
    { id: "morangos", nome: "Morangos", cor: "#c92f3a" },
    { id: "brigadeiros", nome: "Brigadeiros", cor: "#4a2415" },
    { id: "perolas", nome: "Pérolas de chocolate", cor: "#8a5a40" },
    { id: "simples", nome: "Sem enfeite", cor: "transparent" },
  ],
};

// Máximo de letras na plaquinha do bolo
const LIMITE_PLAQUINHA = 22;

// Bolos prontos da página inicial e do Kit festa. O primeiro é o que abre.
// "cor" é a bolinha do botão no kit.
const COMBINACOES = [
  {
    id: "ninho-com-morango",
    nome: "Ninho com morango",
    cor: "#f8ebd0",
    escolha: { massa: "baunilha", recheio: ["ninho-morango", "ninho-morango"], cobertura: "chantilly", sabor: "ninho", finalizacao: "morangos" },
  },
  {
    id: "chocolate-com-brigadeiro",
    nome: "Chocolate com brigadeiro",
    cor: "#5e3222",
    escolha: { massa: "cacau", recheio: ["brigadeiro", "brigadeiro"], cobertura: "ganache", sabor: "meio-amargo", finalizacao: "brigadeiros" },
  },
  {
    id: "pistache-com-ninho",
    nome: "Pistache com ninho",
    cor: "#c3cb8e",
    escolha: { massa: "cacau", recheio: ["pistache", "ninho"], cobertura: "buttercream", sabor: "pistache", finalizacao: "perolas" },
  },
  {
    id: "limao-com-doce-de-leite",
    nome: "Limão com doce de leite",
    cor: "#f5df82",
    escolha: { massa: "baunilha", recheio: ["limao-siciliano", "doce-de-leite"], cobertura: "sem", sabor: "", finalizacao: "simples" },
  },
];

// (Técnico) Permite que os testes automáticos em tests/ leiam este arquivo. Não apague.
if (typeof module !== "undefined") module.exports = { OPCOES_BOLO, COMBINACOES, LIMITE_PLAQUINHA };
