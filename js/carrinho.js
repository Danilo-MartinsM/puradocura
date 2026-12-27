/*
 * ============================================================
 *  CARRINHO: guarda o pedido enquanto a pessoa navega
 * ============================================================
 * O pedido fica no próprio navegador do cliente até ele fechar a aba.
 * Nada é enviado para lugar nenhum antes do WhatsApp.
 *
 *   carrinho.itens → { "bolo-chocolate": 1, ... }
 *   carrinho.bolos → lista de bolos montados em bolo.html
 *   carrinho.brigadeiros → lista de seleções montadas em brigadeiro.html
 *   carrinho.kits → lista de kits montados em kit.html
 */
const QTD_MAXIMA = 99;
const CHAVE_CARRINHO = "puradocura-pedido";
const carrinho = lerCarrinho();

function lerCarrinho() {
  try {
    const salvo = JSON.parse(sessionStorage.getItem(CHAVE_CARRINHO)) || {};
    const lista = (valor) => (Array.isArray(valor) ? valor : []);
    return { itens: salvo.itens || {}, bolos: lista(salvo.bolos), brigadeiros: lista(salvo.brigadeiros), kits: lista(salvo.kits) };
  } catch {
    return { itens: {}, bolos: [], brigadeiros: [], kits: [] };
  }
}

// Salva e avisa a página que o pedido mudou.
function salvarCarrinho() {
  try {
    sessionStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
  } catch {
    // Navegador sem armazenamento: o pedido vale só nesta página.
  }
  document.dispatchEvent(new CustomEvent("carrinho"));
}

function definirQuantidade(chave, quantidade) {
  const nova = Math.min(QTD_MAXIMA, Math.max(0, quantidade));
  if (nova) carrinho.itens[chave] = nova;
  else delete carrinho.itens[chave];
  salvarCarrinho();
}

// tipo: "bolos", "brigadeiros" ou "kits". "posicao" existe quando a pessoa está
// mudando algo que já estava no pedido.
function guardarMontado(tipo, escolha, posicao) {
  if (carrinho[tipo][posicao]) carrinho[tipo][posicao] = escolha;
  else carrinho[tipo].push(escolha);
  salvarCarrinho();
}

function removerMontado(tipo, posicao) {
  carrinho[tipo].splice(posicao, 1);
  salvarCarrinho();
}

// Conta só o que ainda existe no cardápio.
function totalDeItens() {
  const chaves = normalizarProdutos(PRODUTOS).map((p) => p.chave);
  const montados = carrinho.bolos.length + carrinho.brigadeiros.length + carrinho.kits.length;
  return chaves.reduce((soma, chave) => soma + (carrinho.itens[chave] || 0), montados);
}
