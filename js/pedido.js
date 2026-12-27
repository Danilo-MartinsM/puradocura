/*
 * ============================================================
 *  PÁGINA DO CARDÁPIO (pedido.html): resumo, formulário e envio
 * ============================================================
 * O cardápio é desenhado por js/cardapio.js e o texto do WhatsApp por
 * js/mensagem.js. Aqui fica a parte "Seu pedido".
 */

// O que dá para montar no site: como cada um se descreve, se desenha e volta
// para a sua página. As chaves são as listas do carrinho.
const MONTADOS = {
  bolos: { rotulo: "bolo", pagina: "bolo.html", nome: nomeDoBolo, descrever: descreverBolo, busca: escolhaParaBusca, desenhar: desenharBolo },
  brigadeiros: { rotulo: "seleção de brigadeiros", pagina: "brigadeiro.html", nome: nomeDosBrigadeiros, descrever: descreverBrigadeiros, busca: brigadeirosParaBusca, desenhar: desenharBrigadeiros },
  kits: { rotulo: "kit festa", pagina: "kit.html", nome: nomeDoKit, descrever: descreverKit, busca: kitParaBusca, desenhar: desenharKit },
};

// Todos os montados do pedido numa lista só: { tipo, posicao, escolha, ...MONTADOS[tipo] }
function listarMontados() {
  return Object.keys(MONTADOS).flatMap((tipo) =>
    carrinho[tipo].map((escolha, posicao) => ({ ...MONTADOS[tipo], tipo, posicao, escolha })));
}

// ---------- Resumo ----------

function renderizarResumo() {
  const escolhidos = produtos.filter((p) => carrinho.itens[p.chave]);
  const montados = listarMontados();
  const vazio = !escolhidos.length && !montados.length;
  const lista = document.getElementById("resumo");

  lista.innerHTML = montados.map((m) => `
    <li class="resumo__montado">
      <div class="resumo__desenho"></div>
      <div>
        <strong>${escapar(m.nome(m.escolha))}</strong>
        <ul>${m.descrever(m.escolha).map((d) => `<li>${escapar(d)}</li>`).join("")}</ul>
        <div class="resumo__acoes">
          <a href="${m.pagina}?mudar=${m.posicao}&${escapar(m.busca(m.escolha))}" aria-label="Mudar: ${m.rotulo} ${m.posicao + 1}">Mudar</a>
          <button type="button" data-tipo="${m.tipo}" data-remover="${m.posicao}" aria-label="Tirar do pedido: ${m.rotulo} ${m.posicao + 1}">Tirar</button>
        </div>
      </div>
    </li>`).join("") + escolhidos.map((p) => `
    <li class="resumo__item">
      <div><strong>${escapar(p.nome)}</strong><span>${formatarPreco(p.preco, p.aPartirDe)}</span></div>
      ${botoesDeQuantidade(p.chave, p.nome)}
    </li>`).join("");

  lista.querySelectorAll(".resumo__desenho").forEach((el, i) => montados[i].desenhar(el, montados[i].escolha));
  document.getElementById("resumo-vazio").hidden = !vazio;

  // A data só faz sentido para encomendas
  document.getElementById("campo-data-wrap").hidden =
    !vazio && !montados.length && escolhidos.every((p) => p.tipo === "pronta");
}

// ---------- Formulário e envio ----------

// Junta tudo o que o cliente preencheu num objeto só.
function montarPedido() {
  const valor = (id) => document.getElementById(id).value;
  return {
    nome: valor("campo-nome"),
    data: valor("campo-data"),
    observacao: valor("campo-obs"),
    itens: [
      ...listarMontados().map((m) => ({ nome: m.nome(m.escolha), quantidade: 1, tipo: "encomenda", detalhes: m.descrever(m.escolha) })),
      ...produtos.map((p) => ({ nome: p.nome, quantidade: carrinho.itens[p.chave] || 0, tipo: p.tipo })),
    ],
  };
}

function mostrarAviso(erros) {
  const aviso = document.getElementById("aviso");
  aviso.innerHTML = erros.map((e) => `<p>${escapar(e)}</p>`).join("");
  aviso.hidden = !erros.length;
}

// Atualiza a prévia da mensagem e, se o aviso estiver na tela, o que ainda falta.
function atualizarMensagem() {
  const pedido = montarPedido();
  const erros = validarPedido(pedido);
  const temItens = pedido.itens.some((i) => i.quantidade > 0);
  document.getElementById("previa").hidden = !temItens;
  document.getElementById("previa-texto").textContent = montarMensagem({ ...pedido, nome: pedido.nome.trim() || "(seu nome)" });

  if (!document.getElementById("aviso").hidden) mostrarAviso(erros);
  if (pedido.nome.trim()) document.getElementById("campo-nome").removeAttribute("aria-invalid");
}

function enviarPedido(evento) {
  evento.preventDefault();
  const pedido = montarPedido();
  const erros = validarPedido(pedido);
  mostrarAviso(erros);

  if (erros.length) {
    const nome = document.getElementById("campo-nome");
    if (!pedido.nome.trim()) {
      nome.setAttribute("aria-invalid", "true");
      nome.focus();
    } else {
      document.getElementById("titulo-pedido").focus();
    }
    return;
  }
  abrirWhatsApp(linkWhatsApp(CONFIG.whatsapp, montarMensagem(pedido)));
}

// Navega na mesma aba: window.open falha em silêncio no navegador interno
// do Instagram/Facebook, que é por onde a maioria dos clientes chega.
function abrirWhatsApp(url) {
  window.location.href = url;
}

// ---------- Início ----------

function atualizarPagina() {
  atualizarQuantidades();
  renderizarResumo();
  atualizarMensagem();
}

function iniciarPedido() {
  const filtro = document.getElementById("so-pronta");
  document.getElementById("filtro-pronta").hidden = !produtos.some((p) => p.tipo === "pronta");
  filtro.addEventListener("change", () => {
    renderizarCardapio(filtro.checked);
    atualizarQuantidades();
    document.getElementById("chamadas").hidden = filtro.checked;
    document.getElementById("anuncio").textContent = filtro.checked ? "Mostrando só pronta entrega" : "Mostrando o cardápio inteiro";
  });

  const resumo = document.getElementById("resumo");
  document.getElementById("cardapio").addEventListener("click", aoClicarQuantidade);
  resumo.addEventListener("click", aoClicarQuantidade);
  resumo.addEventListener("click", (e) => {
    const botao = e.target.closest("[data-remover]");
    if (!botao) return;
    const { tipo, remover } = botao.dataset;
    removerMontado(tipo, Number(remover));
    document.getElementById("anuncio").textContent = `Tirado do pedido: ${MONTADOS[tipo].rotulo}`;
    document.getElementById("titulo-pedido").focus({ preventScroll: true });
  });

  // Não deixa escolher um dia que já passou (data local, não a de Londres)
  const hoje = new Date();
  document.getElementById("campo-data").min =
    [hoje.getFullYear(), String(hoje.getMonth() + 1).padStart(2, "0"), String(hoje.getDate()).padStart(2, "0")].join("-");

  const formulario = document.getElementById("form-pedido");
  formulario.addEventListener("input", atualizarMensagem);
  formulario.addEventListener("submit", enviarPedido);
  document.addEventListener("carrinho", atualizarPagina);

  desenharBrigadeiros(document.getElementById("chamada-brigadeiros"), BRIGADEIRO_PADRAO);
  desenharBolo(document.getElementById("chamada-bolo"), { ...COMBINACOES[1].escolha, finalizacao: "morangos" });
  desenharKit(document.getElementById("chamada-kit"), KIT_PADRAO);
  renderizarAntesDePedir();
  renderizarCardapio(filtro.checked);
  atualizarPagina();

  // O cardápio só existe agora: vai até o bloco pedido no endereço (#brigadeiros)
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

document.addEventListener("DOMContentLoaded", iniciarPedido);
