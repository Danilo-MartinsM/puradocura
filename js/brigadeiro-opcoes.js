/*
 * ============================================================
 *  OPÇÕES DO "MONTE SEUS BRIGADEIROS": quantidades, sabores e enfeites
 * ============================================================
 * Para acrescentar ou tirar uma opção, mexa aqui. A página brigadeiro.html
 * e o desenho se ajustam sozinhos.
 *
 *   id:   nome interno, sem espaços nem acentos (vai no endereço da página)
 *   nome: como aparece no site e na mensagem do WhatsApp
 *   cor:  a cor usada no desenho
 *
 * PROVISÓRIO: confirmar com a confeiteira o que ela faz de verdade.
 * Os sabores vieram do cardápio (chocolate belga, pistache, café, limão
 * siciliano, ninho, doce de leite, morango). As coberturas, os enfeites e as
 * cores são sugestões.
 */
const CORES_DE_FESTA = [
  { id: "rosa", nome: "Rosa", cor: "#eab0b0" },
  { id: "marrom", nome: "Marrom", cor: "#5b3020" },
  { id: "branco", nome: "Branco", cor: "#fdf8f0" },
  { id: "dourado", nome: "Dourado", cor: "#d3a64b" },
  { id: "vermelho", nome: "Vermelho", cor: "#b5313a" },
  { id: "azul", nome: "Azul", cor: "#9cc7d3" },
  { id: "verde", nome: "Verde", cor: "#abc18e" },
  { id: "lilas", nome: "Lilás", cor: "#b9a2cd" },
];

const OPCOES_BRIGADEIRO = {
  // "colunas", "fileiras" e "recuo" (quanto a caixa estreita de cada lado) são
  // só para o desenho. "livre": a pessoa diz quantos quer, a partir do id.
  total: [
    { id: "4", nome: "4", colunas: 2, fileiras: 2, recuo: 82 },
    { id: "10", nome: "10", colunas: 5, fileiras: 2, recuo: 0 },
    { id: "16", nome: "16", colunas: 4, fileiras: 4, recuo: 38 },
    { id: "50", nome: "50", colunas: 6, fileiras: 4, recuo: 0 },
    { id: "100", nome: "100+", colunas: 7, fileiras: 5, recuo: 0, livre: true },
  ],

  // "casa" é a cobertura que combina com o sabor: [tipo do desenho, cor]
  sabores: [
    { id: "belga", nome: "Chocolate belga", cor: "#4a2415", casa: ["granulado", "#7b4630"] },
    { id: "ninho", nome: "Leite ninho", cor: "#f7e8c9", casa: ["po", "#ffffff"] },
    { id: "pistache", nome: "Pistache", cor: "#a9b56a", casa: ["lascas", "#7f8d45"] },
    { id: "doce-de-leite", nome: "Doce de leite", cor: "#c07f3f", casa: ["acucar", "#fbe9c8"] },
    { id: "morango", nome: "Morango", cor: "#e2939d", casa: ["acucar", "#fff3f1"] },
    { id: "cafe", nome: "Café", cor: "#80563b", casa: ["granulado", "#3a1a10"] },
    { id: "limao-siciliano", nome: "Limão siciliano", cor: "#f2dc82", casa: ["acucar", "#fffdf2"] },
  ],

  // O que envolve o brigadeiro. "desenho" vazio = a cobertura de cada sabor
  confeito: [
    { id: "da-casa", nome: "A que combina com cada sabor" },
    { id: "granulado", nome: "Granulado de chocolate", cor: "#5a2d1c", desenho: "granulado" },
    { id: "colorido", nome: "Granulado colorido", cor: "#fdf8f0", pedacos: "#d9566b", desenho: "colorido" },
    { id: "raspas", nome: "Raspas de chocolate", cor: "#8a5538", desenho: "raspas" },
    { id: "acucar", nome: "Açúcar cristal", cor: "#ffffff", desenho: "acucar" },
  ],

  enfeite: [
    { id: "nenhum", nome: "Sem enfeite" },
    { id: "coracao", nome: "Coração" },
    { id: "flor", nome: "Florzinha" },
    { id: "estrela", nome: "Estrela" },
  ],

  corEnfeite: CORES_DE_FESTA,
  forminha: CORES_DE_FESTA,
};

const MAXIMO_DE_SABORES = 4;
const MAXIMO_DE_BRIGADEIROS = 9999; // limite do campo "100+"

// A seleção que abre a página e aparece no início e no cardápio.
const BRIGADEIRO_PADRAO = {
  total: "16",
  sabores: ["belga", "ninho", "morango"],
  confeito: "da-casa",
  enfeite: "nenhum",
  corEnfeite: "vermelho",
  forminha: "rosa",
};

// (Técnico) Permite que os testes automáticos em tests/ leiam este arquivo. Não apague.
if (typeof module !== "undefined") {
  module.exports = { OPCOES_BRIGADEIRO, CORES_DE_FESTA, BRIGADEIRO_PADRAO, MAXIMO_DE_SABORES, MAXIMO_DE_BRIGADEIROS };
}
