/*
 * ============================================================
 *  DESENHO DO KIT: bolo, caixa de brigadeiros e cupcakes juntos
 * ============================================================
 * Aproveita os desenhos de js/bolo-desenho.js e js/brigadeiro-desenho.js e
 * acrescenta os cupcakes. A posição de cada um está em css/kit.css.
 *
 *   desenharKit(elemento, escolha)  → cria o desenho
 *   atualizarKit(elemento, escolha) → troca cores, sabores e tamanhos
 */

// Um cupcake: forminha com preguinhas, massa e três voltas de creme.
function svgDoCupcake(x, y, semente) {
  const sorteio = sorteador(semente);
  const pregas = [-24, -16, -8, 0, 8, 16, 24].map((p) => `M${p} 6L${(p * 0.76).toFixed(1)} 42`).join("");
  let confeitos = "";
  for (let i = 0; i < 16; i++) {
    const cy = -34 + sorteio() * 32;
    const cx = (sorteio() - 0.5) * (22 + (cy + 34) * 1.05);
    confeitos += `<rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="6" height="2.3" rx="1.1" transform="rotate(${(sorteio() * 180).toFixed(0)} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`;
  }
  return `
  <g transform="translate(${x} ${y})">
    <ellipse cx="4" cy="43" rx="30" ry="6" fill="#3b2621" opacity=".18"/>
    <path d="M-31 2H31L23 40Q0 48-23 40Z" class="cupcakes__forma"/>
    <path d="${pregas}" stroke="#2a0f05" stroke-width="1.6" opacity=".18"/>
    <path d="M12 2H31L23 40Q17 43 9 44Z" fill="#2a0f05" opacity=".12"/>
    <ellipse cy="1" rx="31" ry="8" fill="#7a4630"/>
    <g fill="#fff6e6"><ellipse cy="-5" rx="30" ry="11"/><ellipse cy="-17" rx="22" ry="10"/><path d="M-14-25C-12-37-2-38 3-48 5-40 16-37 14-25 8-17-8-17-14-25Z"/></g>
    <path d="M-28-2C-12 8 14 7 29-7M-20-13C-8-6 10-7 21-19M-12-23C-4-18 7-20 13-29" fill="none" stroke="#2a0f05" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="cupcakes__confeito">${confeitos}</g>
  </g>`;
}

const SVG_DOS_CUPCAKES = `
  <svg class="cupcakes" viewBox="0 0 220 130" aria-hidden="true" focusable="false">
    ${svgDoCupcake(76, 58, 5)}${svgDoCupcake(146, 58, 13)}${svgDoCupcake(40, 80, 23)}${svgDoCupcake(110, 80, 37)}${svgDoCupcake(180, 80, 47)}
  </svg>`;

function desenharKit(elemento, entrada) {
  const kit = normalizarKit(entrada);
  elemento.innerHTML = `
    <div class="kit">
      <div class="kit__bolo"></div>
      <div class="kit__caixa"></div>
      <div class="kit__cupcakes">${SVG_DOS_CUPCAKES}</div>
    </div>`;
  desenharBolo(elemento.querySelector(".kit__bolo"), boloDoKit(kit));
  desenharBrigadeiros(elemento.querySelector(".kit__caixa"), brigadeirosDoKit(kit));
  atualizarKit(elemento, kit);
}

function atualizarKit(elemento, entrada) {
  const kit = normalizarKit(entrada);
  const cor = acharDoKit("cor", kit.cor);
  atualizarBolo(elemento.querySelector(".kit__bolo"), boloDoKit(kit));
  atualizarBrigadeiros(elemento.querySelector(".kit__caixa"), brigadeirosDoKit(kit));
  const mesa = elemento.querySelector(".kit");
  mesa.classList.toggle("kit--sem-cupcakes", kit.cupcakes === "nao");
  mesa.style.setProperty("--cor-da-festa", cor.cor);
}
