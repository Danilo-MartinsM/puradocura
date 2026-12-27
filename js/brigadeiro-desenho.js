/*
 * ============================================================
 *  DESENHO DA CAIXA DE BRIGADEIROS (SVG)
 * ============================================================
 * Uma caixa aberta, com o nome da marca na tampa. Cada brigadeiro usa os
 * mesmos moldes (<symbol>) e só troca de cor, por variáveis CSS (veja
 * css/brigadeiro.css). Precisa de js/montar.js.
 *
 *   desenharBrigadeiros(elemento, escolha)  → cria o desenho
 *   atualizarBrigadeiros(elemento, escolha) → troca cores, enfeites e quantidade
 */
let contadorDeCaixas = 0; // cada desenho precisa de ids próprios

// Espalha pedacinhos dentro da bola. "desenho" recebe posição e sorteio.
function espalhar(semente, quantos, desenho, alcance = 18) {
  const sorteio = sorteador(semente);
  let html = "";
  for (let i = 0; i < quantos; i++) {
    const angulo = sorteio() * Math.PI * 2;
    const raio = Math.sqrt(sorteio()) * alcance;
    html += desenho((Math.cos(angulo) * raio).toFixed(1), (Math.sin(angulo) * raio - 5).toFixed(1), sorteio, i);
  }
  return html;
}

// Espalha sem deixar buracos nem montinhos (em espiral, como um girassol).
// Serve para pedaços grandes, em que um vazio chama a atenção.
function espalharPorIgual(semente, quantos, desenho, alcance = 16.5) {
  const sorteio = sorteador(semente);
  return Array.from({ length: quantos }, (_, i) => {
    const raio = Math.sqrt((i + 0.5) / quantos) * alcance;
    return desenho((Math.cos(i * 2.4) * raio).toFixed(1), (Math.sin(i * 2.4) * raio - 5).toFixed(1), sorteio, i);
  }).reverse().join(""); // as do meio ficam por cima
}

const palito = (cor) => (x, y, sorteio, i) =>
  `<rect x="${x - 3.5}" y="${y - 1.2}" width="7" height="2.4" rx="1.2" transform="rotate(${(sorteio() * 180).toFixed(0)} ${x} ${y})" ${cor(i)}/>`;

// Raspas de chocolate: tiras finas que se curvam e rolinhos, em três tons.
const TONS_DA_RASPA = ["#8a5538", "#5b3020", "#a87350"];
const FITA = "M-8 1.6C-6-4.4 2-6.4 7.6-3.4L6.4-1.6 7.4.2 5.4.4 4.6 2C1-.2-2.6.8-4.6 4.4L-6 3.2Z";
const raspa = (x, y, sorteio, i) => {
  const lugar = `translate(${x} ${y}) rotate(${(sorteio() * 360).toFixed(0)}) scale(${(0.72 + sorteio() * 0.3).toFixed(2)})`;
  const tom = TONS_DA_RASPA[i % 3];
  const desenho = i % 4 === 3
    ? `<rect x="-6" y="-1.4" width="12" height="5" rx="2.5" fill="#2a0f05" opacity=".45"/><rect x="-6" y="-2.5" width="12" height="5" rx="2.5" fill="${tom}"/><path d="M-4-1.2H3" stroke="#f0cfae" stroke-width=".9" stroke-linecap="round" opacity=".55"/><ellipse cx="4.6" rx="1.3" ry="2.1" fill="#2a0f05" opacity=".6"/>`
    : `<path d="${FITA}" transform="translate(.4 1.6)" fill="#2a0f05" opacity=".45"/><path d="${FITA}" fill="${tom}"/><path d="M-6.6 1.2C-4.4-3.4 1.6-4.8 6.2-2.8" fill="none" stroke="#f0cfae" stroke-width=".8" stroke-linecap="round" opacity=".5"/>`;
  return `<g transform="${lugar}">${desenho}</g>`;
};

const CONFEITOS = {
  granulado: () => espalhar(7, 46, palito((i) => `class="brig__confeito" opacity="${i % 3 ? 1 : 0.62}"`)),
  colorido: () => espalhar(19, 46, palito((i) => `fill="${["#d9566b", "#f2c14e", "#6fb1c4", "#fff7ea", "#8fb56a"][i % 5]}"`)),
  lascas: () => espalhar(31, 26, (x, y, sorteio, i) =>
    `<path d="M-4-2L1-4 5-1 3 3-3 3Z" transform="translate(${x} ${y}) rotate(${(sorteio() * 360).toFixed(0)})" class="brig__confeito" opacity="${i % 3 ? 1 : 0.7}"/>`, 16),
  raspas: () => espalharPorIgual(23, 24, raspa),
  acucar: () => espalhar(43, 70, (x, y, sorteio) =>
    `<rect x="${x}" y="${y}" width="1.9" height="1.9" transform="rotate(${(sorteio() * 90).toFixed(0)} ${x} ${y})" class="brig__confeito" opacity="${(0.55 + sorteio() * 0.45).toFixed(2)}"/>`),
  po: () => espalhar(57, 90, (x, y, sorteio) =>
    `<circle cx="${x}" cy="${y}" r="${(0.6 + sorteio() * 0.9).toFixed(1)}" class="brig__confeito" opacity=".85"/>`),
};

const ENFEITES = {
  nenhum: "",
  coracao: '<path d="M0-9C-3-17-14-15-12-7-11-2-4 1 0 5 4 1 11-2 12-7 14-15 3-17 0-9Z"/>',
  flor: '<g><circle cy="-13" r="5"/><circle cx="6.6" cy="-8" r="5"/><circle cx="4" cy="-.5" r="5"/><circle cx="-4" cy="-.5" r="5"/><circle cx="-6.6" cy="-8" r="5"/></g><circle cy="-6" r="3.4" style="fill:#f6cf7a"/>',
  estrela: '<path d="M0-18L3.6-9.6 12.6-8.8 5.8-2.8 7.8 6 0 1.4-7.8 6-5.8-2.8-12.6-8.8-3.6-9.6Z"/>',
};

// Frente da forminha, com a borda em zigue-zague e as preguinhas.
function moldeDaForminha() {
  const pregas = 14;
  const borda = [];
  let riscos = "";
  for (let i = 0; i <= pregas * 2; i++) {
    const t = i / (pregas * 2);
    const x = -25 + 50 * t;
    const y = 1 + 40 * t * (1 - t) + (i % 2 ? 1.6 : -1.6);
    borda.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    if (i % 2) riscos += `M${x.toFixed(1)} ${y.toFixed(1)}L${(x * 0.74).toFixed(1)} ${(22 + 14 * t * (1 - t) * 2).toFixed(1)}`;
  }
  return `<path class="brig__forma" d="M${borda.join("L")}L18.5 22Q0 36-18.5 22Z"/><path d="${riscos}" fill="none" stroke="#2a0f05" stroke-width="1" opacity=".2"/><path d="M8 11Q19 8 25 1L18.5 22Q12 27 5 28.5Z" fill="#2a0f05" opacity=".12"/>`;
}

function svgDaCaixa(id) {
  const molde = (nome, conteudo) => `<g id="${id}-${nome}">${conteudo}</g>`;
  return `
  <svg class="brig" viewBox="0 0 480 440" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${id}-tampa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf9"/><stop offset="1" stop-color="#f1e2d5"/></linearGradient>
      <linearGradient id="${id}-frente"><stop offset="0" stop-color="#a45a55"/><stop offset=".5" stop-color="#8c4a47"/><stop offset="1" stop-color="#6f3835"/></linearGradient>
      <radialGradient id="${id}-volume" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#2a0f05" stop-opacity="0"/><stop offset="1" stop-color="#2a0f05" stop-opacity=".6"/></radialGradient>
      ${molde("fundo", '<ellipse cy="2" rx="25" ry="10" class="brig__forma"/><ellipse cy="2" rx="25" ry="10" fill="#2a0f05" opacity=".28"/>')}
      ${molde("bola", '<circle cy="-5" r="20" class="brig__bola"/>')}
      ${molde("luz", `<circle cy="-5" r="20.5" fill="url(#${id}-volume)"/>`)}
      ${molde("frente-forma", moldeDaForminha())}
      ${Object.entries(CONFEITOS).map(([nome, desenho]) => molde(nome, desenho())).join("")}
      ${Object.entries(ENFEITES).map(([nome, desenho]) => molde("enfeite-" + nome, desenho && `<g transform="translate(1.2 -10.5) scale(.78)" fill="#2a0f05" opacity=".25">${desenho}</g><g transform="translate(0 -12) scale(.78)" class="brig__enfeite">${desenho}</g>`)).join("")}
    </defs>

    <g class="brig__tampa"></g>
    <g class="brig__doces"></g>
    <g class="brig__frente"></g>
  </svg>`;
}

// A caixa em duas partes: o que fica atrás dos doces e a frente. "recuo" é
// quanto ela estreita de cada lado.
function moldarCaixa(svg, recuo) {
  const { id } = svg.dataset;
  const e = (x) => x + recuo; // lado esquerdo
  const d = (x) => x - recuo; // lado direito
  svg.querySelector(".brig__tampa").innerHTML = `
    <ellipse cx="248" cy="424" rx="${226 - recuo}" ry="13" fill="#3b2621" opacity=".18"/>
    <path d="M${e(66)} 186L${e(50)} 34Q${e(49)} 22 ${e(61)} 22H${d(419)}Q${d(431)} 22 ${d(430)} 34L${d(414)} 186Z" fill="#8c4a47"/>
    <path d="M${e(76)} 186L${e(62)} 42Q${e(61)} 34 ${e(69)} 34H${d(411)}Q${d(419)} 34 ${d(418)} 42L${d(404)} 186Z" fill="url(#${id}-tampa)"/>
    <path d="M${e(83)} 178L${e(71)} 48Q${e(70)} 43 ${e(75)} 43H${d(405)}Q${d(410)} 43 ${d(409)} 48L${d(397)} 178" fill="none" stroke="#8c4a47" stroke-width="1" opacity=".6"/>
    <g text-anchor="middle" transform="translate(240 112) scale(${(1 - recuo / 330).toFixed(2)}) translate(-240 -112)">
      <text x="206" y="92" class="brig__pura">Pura</text>
      <text x="240" y="132" class="brig__docura">Doçura</text>
    </g>
    <path d="M${e(66)} 186H${d(414)}L${d(450)} 374H${e(30)}Z" fill="#5a2d2a"/>
    <path d="M${e(74)} 192H${d(406)}L${d(438)} 374H${e(42)}Z" fill="#fbf1e6"/>
    <path d="M${e(74)} 192H${d(406)}L${d(409)} 210H${e(71)}Z" fill="#3b2621" opacity=".16"/>`;
  svg.querySelector(".brig__frente").innerHTML = `
    <path d="M${e(30)} 368H${d(450)}L${d(442)} 412Q${d(441)} 420 ${d(432)} 420H${e(48)}Q${e(39)} 420 ${e(38)} 412Z" fill="url(#${id}-frente)"/>
    <path d="M${e(30)} 368H${d(450)}L${d(449)} 374H${e(31)}Z" fill="#fff" opacity=".22"/>`;
}

// Reparte os lugares da caixa entre os sabores, na proporção pedida e misturados.
function repartirLugares(partes, colunas, fileiras) {
  const total = partes.reduce((a, b) => a + b, 0);
  const postos = partes.map(() => 0);
  const grade = [];
  for (let f = 0; f < fileiras; f++) {
    const fileira = [];
    for (let c = 0; c < colunas; c++) {
      const vez = f * colunas + c + 1;
      const falta = partes.map((p, i) => (p / total) * vez - postos[i]);
      const escolhido = falta.indexOf(Math.max(...falta));
      postos[escolhido] += 1;
      fileira.push(escolhido);
    }
    grade.push(f % 2 ? fileira.reverse() : fileira);
  }
  return grade;
}

function desenharBrigadeiros(elemento, escolha) {
  contadorDeCaixas += 1;
  elemento.innerHTML = svgDaCaixa("caixa" + contadorDeCaixas);
  elemento.querySelector(".brig").dataset.id = "caixa" + contadorDeCaixas;
  atualizarBrigadeiros(elemento, escolha);
}

// Refaz a caixa e os lugares vazios quando a quantidade muda.
function prepararLugares(svg, { colunas, fileiras, recuo }) {
  const { id } = svg.dataset;
  const camada = svg.querySelector(".brig__doces");
  if (camada.childElementCount === colunas * fileiras) return;
  moldarCaixa(svg, recuo);
  const usar = (parte, molde) => `<use data-parte="${parte}" href="#${id}-${molde}"/>`;
  let html = "";
  for (let f = 0; f < fileiras; f++) {
    const fundo = (f + 0.62) / fileiras; // 0 = lá atrás, 1 = na frente
    const largura = 330 - recuo * 2 + 64 * fundo;
    const y = 196 + 166 * fundo - 6;
    const escala = Math.min(largura / colunas / 51, 1.72);
    for (let c = 0; c < colunas; c++) {
      const x = 240 - largura / 2 + (largura / colunas) * (c + 0.5);
      html += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${escala.toFixed(3)})"><g class="brig__doce" style="--i:${f * colunas + c}">
        ${usar("fundo", "fundo")}${usar("bola", "bola")}${usar("confeito", "granulado")}${usar("luz", "luz")}${usar("frente", "frente-forma")}${usar("enfeite", "enfeite-nenhum")}</g></g>`;
    }
  }
  camada.innerHTML = html;
}

function atualizarBrigadeiros(elemento, entrada) {
  const escolha = normalizarBrigadeiros(entrada);
  const svg = elemento.querySelector(".brig");
  const faixa = faixaDoTotal(escolha.total);
  const confeito = acharDoBrigadeiro("confeito", escolha.confeito);
  prepararLugares(svg, faixa);

  svg.style.setProperty("--forminha", acharDoBrigadeiro("forminha", escolha.forminha).cor);
  svg.style.setProperty("--enfeite", acharDoBrigadeiro("corEnfeite", escolha.corEnfeite).cor);

  const lugares = repartirLugares(escolha.partes, faixa.colunas, faixa.fileiras).flat();
  svg.querySelectorAll(".brig__doce").forEach((doce, i) => {
    const sabor = acharDoBrigadeiro("sabores", escolha.sabores[lugares[i]]);
    const [tipo, cor] = confeito.desenho ? [confeito.desenho, confeito.cor] : sabor.casa;
    doce.style.setProperty("--bola", sabor.cor);
    doce.style.setProperty("--confeito", cor);
    doce.querySelector('[data-parte="confeito"]').setAttribute("href", `#${svg.dataset.id}-${tipo}`);
    doce.querySelector('[data-parte="enfeite"]').setAttribute("href", `#${svg.dataset.id}-enfeite-${escolha.enfeite}`);
  });
}

if (typeof module !== "undefined") module.exports = { repartirLugares };
