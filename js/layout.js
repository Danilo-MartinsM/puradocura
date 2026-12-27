/*
 * ============================================================
 *  PARTES COMUNS: links de contato e barra "Ver pedido"
 * ============================================================
 * Vale para todas as páginas. Você não precisa editar este arquivo para trocar número ou @:
 * eles vêm do CONFIG em js/produtos.js.
 *
 * Como funciona: no HTML, qualquer link com
 *   data-whatsapp        → vira o link do WhatsApp
 *   data-instagram       → vira o link do Instagram
 *   data-instagram-texto → além do link, mostra o @ como texto
 *   data-ano             → recebe o ano atual
 * Então dá para colocar um link de WhatsApp em qualquer lugar do site
 * só escrevendo <a data-whatsapp href="#">Fale com a gente</a>.
 */
function preencherRodape() {
  // Deixa só os dígitos: "+55 (85) 8664-2054" → "558586642054"
  const numero = CONFIG.whatsapp.replace(/\D/g, "");

  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.href = "https://wa.me/" + numero;
  });

  document.querySelectorAll("[data-instagram]").forEach((link) => {
    link.href = CONFIG.instagramUrl;
    if (link.hasAttribute("data-instagram-texto")) link.textContent = CONFIG.instagram;
  });

  document.querySelectorAll("[data-ano]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/*
 * Barra fixa embaixo da tela com o que já foi escolhido. Some quando o
 * pedido está vazio ou quando a parte "Seu pedido" já está à vista.
 */
function iniciarBarraDoPedido() {
  const area = document.createElement("nav");
  area.className = "barra-area";
  area.setAttribute("aria-label", "Pedido em andamento");
  const barra = document.createElement("a");
  barra.className = "barra-pedido";
  barra.href = "pedido.html#seu-pedido";
  area.append(barra);
  document.body.append(area);

  let pedidoVisivel = false;
  const atualizar = () => {
    const total = totalDeItens();
    barra.textContent = `Ver pedido (${total} ${total === 1 ? "item" : "itens"})`;
    area.hidden = total === 0 || pedidoVisivel;
  };

  const pedido = document.getElementById("seu-pedido");
  if (pedido && "IntersectionObserver" in window) {
    new IntersectionObserver(([entrada]) => {
      pedidoVisivel = entrada.isIntersecting;
      atualizar();
    }).observe(pedido);
  }
  document.addEventListener("carrinho", atualizar);
  atualizar();
}

/*
 * Efeito de toque: o botão volta com um pulinho e uma onda em volta.
 * O "afundar" é a classe "tocando", que fica no css/estilo.css. Usar a classe,
 * e não :active, garante o efeito também no iPhone.
 */
const COM_ONDA = ".botao, .opcao, .qtd, .sabores button, .barra-pedido";

function mostrarToque(elemento) {
  if (!elemento?.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  elemento.animate({ scale: [0.94, 1.04, 1] }, { duration: 300, easing: "ease-out" });
  elemento.animate(
    { boxShadow: ["0 0 0 0 rgba(140, 74, 71, 0.55)", "0 0 0 12px rgba(140, 74, 71, 0)"] },
    { duration: 450, easing: "ease-out" }
  );
}

function iniciarToque() {
  // Guarda se a pessoa está usando toque/mouse ou teclado (para o contorno de foco)
  const raiz = document.documentElement;
  let tocado = null;
  document.addEventListener("pointerdown", (e) => {
    raiz.dataset.entrada = "toque";
    tocado = e.target.closest("a, button, .opcao");
    tocado?.classList.add("tocando");
  }, true);
  // "pointercancel" acontece quando o toque vira rolagem da página
  for (const fim of ["pointerup", "pointercancel"]) {
    document.addEventListener(fim, () => tocado?.classList.remove("tocando"), true);
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab" || e.key.startsWith("Arrow")) delete raiz.dataset.entrada;
  }, true);
  document.addEventListener("click", (e) => mostrarToque(e.target.closest(COM_ONDA)));
}

// Roda quando a página termina de carregar
document.addEventListener("DOMContentLoaded", preencherRodape);
document.addEventListener("DOMContentLoaded", iniciarBarraDoPedido);
document.addEventListener("DOMContentLoaded", iniciarToque);
