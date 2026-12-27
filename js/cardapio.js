/*
 * ============================================================
 *  CARDÁPIO: desenha os blocos e controla as quantidades
 * ============================================================
 * Monta um bloco por categoria (CATEGORIAS, em js/produtos.js), com uma
 * foto e a lista de itens. Para trocar produtos ou preços, use
 * js/produtos.js, não este arquivo.
 */
const produtos = normalizarProdutos(PRODUTOS, CATEGORIAS.map((c) => c.nome));

// Evita que textos com < > & " quebrem o HTML (segurança).
function escapar(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

// Categorias de CATEGORIAS primeiro; as que só existem nos produtos vêm no fim, sem foto.
function blocosDoCardapio(soPronta) {
  const extras = [...new Set(produtos.map((p) => p.categoria))]
    .filter((nome) => !CATEGORIAS.some((c) => c.nome === nome))
    .map((nome, i) => ({ id: "outros-" + (i + 1), nome }));
  return [...CATEGORIAS, ...extras]
    .map((c) => ({ ...c, itens: produtos.filter((p) => p.categoria === c.nome && (!soPronta || p.tipo === "pronta")) }))
    .filter((c) => c.itens.length);
}

function renderizarCardapio(soPronta = false) {
  const blocos = blocosDoCardapio(soPronta);
  document.getElementById("cardapio").innerHTML = blocos.map((bloco) => `
    <section class="bloco${bloco.imagem ? "" : " bloco--sem-foto"}" id="${escapar(bloco.id)}" aria-labelledby="titulo-${escapar(bloco.id)}">
      ${bloco.imagem ? `<img class="bloco__foto" src="${escapar(bloco.imagem)}" alt="${escapar(bloco.alt)}" width="960" height="720">` : ""}
      <div class="bloco__conteudo">
        <h2 id="titulo-${escapar(bloco.id)}">${escapar(bloco.nome)}</h2>
        ${bloco.frase ? `<p class="bloco__frase">${escapar(bloco.frase)}</p>` : ""}
        <ul class="itens">${bloco.itens.map(renderizarItem).join("")}</ul>
        ${bloco.montar && !soPronta ? `<a class="bloco__montar" href="${escapar(bloco.montar.pagina)}">${escapar(bloco.montar.texto)}</a>` : ""}
      </div>
    </section>`).join("");

  document.getElementById("atalhos").innerHTML = blocos
    .map((b) => `<li><a href="#${escapar(b.id)}">${escapar(b.nome)}</a></li>`).join("");
}

function renderizarItem(p) {
  const preco = formatarPreco(p.preco, p.aPartirDe);
  return `
    <li class="item" data-chave="${escapar(p.chave)}">
      <div class="item__info">
        <h3>${escapar(p.nome)}</h3>
        ${p.tipo === "pronta" ? `<span class="etiqueta">Pronta entrega</span>` : ""}
        <p>${escapar(p.descricao)}</p>
        ${preco ? `<p class="item__preco">${preco}</p>` : ""}
      </div>
      ${botoesDeQuantidade(p.chave, p.nome)}
    </li>`;
}

// Com zero, um botão "Adicionar". Depois disso, − quantidade +.
function botoesDeQuantidade(chave, nome) {
  const qtd = carrinho.itens[chave] || 0;
  const alvo = `data-chave="${escapar(chave)}"`;
  const n = escapar(nome);
  if (!qtd) return `<div class="qtd qtd--vazia" ${alvo}><button type="button" data-delta="1" aria-label="Adicionar ${n}">Adicionar</button></div>`;
  return `
    <div class="qtd" ${alvo} role="group" aria-label="Quantidade de ${n}">
      <button type="button" data-delta="-1" aria-label="Tirar um: ${n}">−</button>
      <span class="qtd__valor">${qtd}</span>
      <button type="button" data-delta="1" aria-label="Mais um: ${n}" ${qtd >= QTD_MAXIMA ? "disabled" : ""}>+</button>
    </div>`;
}

// Vale para os botões do cardápio e os do resumo do pedido. Como os botões são
// refeitos, devolve o foco ao mesmo lugar para quem navega pelo teclado.
function aoClicarQuantidade(evento) {
  const botao = evento.target.closest("[data-delta]");
  if (!botao) return;
  const { chave } = botao.closest(".qtd").dataset;
  const { delta } = botao.dataset;
  const area = evento.currentTarget;
  const produto = produtos.find((p) => p.chave === chave);

  definirQuantidade(chave, (carrinho.itens[chave] || 0) + Number(delta));

  const mesmos = [...area.querySelectorAll(".qtd")].find((q) => q.dataset.chave === chave);
  const destino = mesmos?.querySelector(`[data-delta="${delta}"]:not(:disabled)`) || mesmos?.querySelector("button:not(:disabled)");
  (destino || document.getElementById("titulo-pedido")).focus({ preventScroll: true });
  mostrarToque(mesmos); // o botão tocado foi refeito: o efeito vai no novo
  document.getElementById("anuncio").textContent = `${produto.nome}: ${carrinho.itens[chave] || 0} no pedido`;
}

// Troca só os botões do cardápio quando o pedido muda.
function atualizarQuantidades() {
  document.querySelectorAll("#cardapio .item").forEach((item) => {
    const produto = produtos.find((p) => p.chave === item.dataset.chave);
    item.classList.toggle("item--escolhido", Boolean(carrinho.itens[produto.chave]));
    item.querySelector(".qtd").outerHTML = botoesDeQuantidade(produto.chave, produto.nome);
  });
}

// Bloco "Antes de pedir": uma linha por item de ANTES_DE_PEDIR (js/produtos.js).
function renderizarAntesDePedir() {
  document.getElementById("antes-de-pedir").hidden = !ANTES_DE_PEDIR.length;
  document.getElementById("antes-lista").innerHTML = ANTES_DE_PEDIR.map((item) => `
    <div>
      <dt>${escapar(item.titulo)}${item.confirmado ? "" : ` <span class="etiqueta etiqueta--confirmar">A confirmar</span>`}</dt>
      <dd>${escapar(item.texto)}</dd>
    </div>`).join("");
}
