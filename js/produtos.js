/*
 * ============================================================
 *  DADOS DO SITE — este é o arquivo que você mais vai editar
 * ============================================================
 *
 * Tudo que muda com frequência fica aqui, sem precisar mexer no HTML:
 *   1. CONFIG     → número do WhatsApp e Instagram (usados no rodapé de
 *                   todas as páginas e no botão de enviar o pedido).
 *   2. ANTES_DE_PEDIR → prazo, entrega, pagamento e sinal.
 *   3. CATEGORIAS → os blocos do cardápio: ordem, foto e frase de cada um.
 *   4. PRODUTOS   → os itens dentro de cada bloco.
 *
 * Os sabores do "Monte seu bolo" ficam em js/bolo-opcoes.js e o Kit festa
 * em js/kit-opcoes.js.
 *
 * Depois de salvar, recarregue o site com Ctrl + Shift + R.
 */

/* ------------------------------------------------------------
 * 1. CONTATO DA CONFEITARIA
 * ------------------------------------------------------------
 * whatsapp:     DDI (55) + DDD + número. Pode escrever com espaços,
 *               parênteses e traços — o site usa só os dígitos.
 * instagram:    o @ como aparece escrito no rodapé.
 * instagramUrl: o endereço do perfil (para onde o link leva).
 */
const CONFIG = {
  whatsapp: "+55 (85) 8664-2054",
  instagram: "@puradocura.fortaleza",
  instagramUrl: "https://www.instagram.com/puradocura.fortaleza/",
};

/* ------------------------------------------------------------
 * 2. ANTES DE PEDIR (aparece embaixo do cardápio)
 * ------------------------------------------------------------
 *   titulo:     nome curto da informação
 *   texto:      a regra, em uma ou duas frases
 *   confirmado: false → mostra a etiqueta "A confirmar" ao lado do título
 *               true  → a etiqueta some
 *
 * Para acrescentar um item (ex.: horário de atendimento), copie um bloco.
 */

// PROVISÓRIO — exemplos: a confeiteira ainda não informou nenhuma destas regras
const ANTES_DE_PEDIR = [
  {
    titulo: "Prazo",
    texto: "Encomendas com pelo menos 5 dias de antecedência. A pronta entrega depende do que tiver no dia.",
    confirmado: false,
  },
  {
    titulo: "Entrega",
    texto: "Em Fortaleza, com taxa conforme o bairro.",
    confirmado: false,
  },
  {
    titulo: "Retirada",
    texto: "Sem taxa, no horário combinado pelo WhatsApp.",
    confirmado: false,
  },
  {
    titulo: "Pagamento",
    texto: "Pix, dinheiro ou cartão.",
    confirmado: false,
  },
  {
    titulo: "Sinal",
    texto: "Metade do valor para reservar a data e o restante na entrega.",
    confirmado: false,
  },
];

/* ------------------------------------------------------------
 * 3. CATEGORIAS (os blocos do cardápio, na ordem em que aparecem)
 * ------------------------------------------------------------
 *   id:     nome usado no endereço (pedido.html#brigadeiros)
 *   nome:   título do bloco. Precisa ser igual à "categoria" dos produtos
 *   frase:  texto curto embaixo do título
 *   imagem: foto do bloco, dentro da pasta imagens/
 *   alt:    descrição da foto para quem não enxerga
 *   montar: (opcional) link embaixo da lista, para a página de montar
 *
 * Um bloco sem nenhum produto não aparece no site.
 */
const CATEGORIAS = [
  {
    id: "bolos",
    nome: "Bolos",
    frase: "Para aniversários, casamentos ou só porque sim.",
    imagem: "imagens/bolo.jpg",
    alt: "Bolo de chocolate com ganache escorrendo e pérolas de chocolate",
    montar: { pagina: "bolo.html", texto: "Prefere outro sabor? Monte seu bolo" },
  },
  {
    id: "brigadeiros",
    nome: "Brigadeiros",
    frase: "Enrolados à mão, um por um.",
    imagem: "imagens/brigadeiro.jpg",
    alt: "Brigadeiros em forminhas de papel azul-claro",
    montar: { pagina: "brigadeiro.html", texto: "Quer misturar sabores? Monte sua caixa" },
  },
  {
    id: "cupcakes",
    nome: "Cupcakes",
    frase: "Decorados com o tema da sua festa.",
    imagem: "imagens/cupcake.jpg",
    alt: "Cupcakes com cobertura rosa, morango e fios de chocolate branco",
  },
  {
    id: "brownies",
    nome: "Brownies",
    frase: "Úmidos por dentro, com casquinha por fora.",
    imagem: "imagens/brownie.jpg",
    alt: "Três brownies de chocolate empilhados",
  },
];

/* ------------------------------------------------------------
 * 4. PRODUTOS (os itens do cardápio)
 * ------------------------------------------------------------
 * Cada produto é um bloco { ... }, separado do próximo por vírgula.
 *
 *   id:        nome interno único, sem espaços nem acentos (ex.: "bolo-cenoura")
 *   nome:      como aparece no site e na mensagem do WhatsApp
 *   descricao: frase curta embaixo do nome
 *   categoria: "Bolos" | "Brigadeiros" | "Cupcakes" | "Brownies"
 *              (para criar outra, acrescente também em CATEGORIAS)
 *   tipo:      "encomenda" → precisa de alguns dias
 *              "pronta"    → ganha a etiqueta "Pronta entrega"
 *   preco:     só o número, com ponto nos centavos (ex.: 90 ou 3.5)
 *   aPartirDe: true  → mostra "a partir de R$ 90,00"
 *              false → mostra o preço fechado "R$ 3,50"
 *
 * ADICIONAR: copie um bloco inteiro, cole abaixo e troque o id e os dados.
 * REMOVER:   apague o bloco inteiro, do "{" até o "},".
 * SEM PRONTA ENTREGA: apague todos os blocos com tipo "pronta". O filtro
 *                     some sozinho da página de pedido.
 */

// PROVISÓRIO — trocar pelos produtos e preços reais
const PRODUTOS = [
  // ----- Encomendas -----
  {
    id: "bolo-chocolate",
    nome: "Bolo de chocolate",
    descricao: "Massa fofinha de cacau com recheio de brigadeiro.",
    categoria: "Bolos",
    tipo: "encomenda",
    preco: 90,
    aPartirDe: true,
  },
  {
    id: "bolo-ninho-morango",
    nome: "Bolo de ninho com morango",
    descricao: "Creme de leite ninho e morangos frescos.",
    categoria: "Bolos",
    tipo: "encomenda",
    preco: 110,
    aPartirDe: true,
  },
  {
    id: "brigadeiro-tradicional",
    nome: "Brigadeiros tradicionais (cento)",
    descricao: "Chocolate belga e granulado.",
    categoria: "Brigadeiros",
    tipo: "encomenda",
    preco: 150,
    aPartirDe: true,
  },
  {
    id: "brigadeiro-gourmet",
    nome: "Brigadeiros de autor (cento)",
    descricao: "Sabores variados: pistache, café, limão siciliano.",
    categoria: "Brigadeiros",
    tipo: "encomenda",
    preco: 190,
    aPartirDe: true,
  },
  {
    id: "cupcake-decorado",
    nome: "Cupcakes decorados (dúzia)",
    descricao: "Decoração personalizada para a sua festa.",
    categoria: "Cupcakes",
    tipo: "encomenda",
    preco: 84,
    aPartirDe: true,
  },
  {
    id: "brownie-caixa",
    nome: "Caixa de brownies (12 un.)",
    descricao: "Brownie úmido com casquinha crocante.",
    categoria: "Brownies",
    tipo: "encomenda",
    preco: 72,
    aPartirDe: true,
  },

  // ----- Pronta entrega -----
  {
    id: "pronta-brigadeiro",
    nome: "Brigadeiro (unidade)",
    descricao: "Sabores do dia.",
    categoria: "Brigadeiros",
    tipo: "pronta",
    preco: 3.5,
    aPartirDe: false,
  },
  {
    id: "pronta-brownie",
    nome: "Brownie (unidade)",
    descricao: "Tradicional ou com doce de leite.",
    categoria: "Brownies",
    tipo: "pronta",
    preco: 8,
    aPartirDe: false,
  },
  {
    id: "pronta-cupcake",
    nome: "Cupcake (unidade)",
    descricao: "Sabor do dia.",
    categoria: "Cupcakes",
    tipo: "pronta",
    preco: 9,
    aPartirDe: false,
  },
];

// (Técnico) Permite que os testes automáticos em tests/ leiam este arquivo. Não apague.
if (typeof module !== "undefined") module.exports = { CONFIG, ANTES_DE_PEDIR, CATEGORIAS, PRODUTOS };
