/*
 * ============================================================
 *  DESENHO DO BOLO (SVG)
 * ============================================================
 * Desenha um bolo com uma fatia cortada, para mostrar massa e recheio.
 * As formas são fixas; as cores vêm de variáveis CSS, por isso trocam com
 * transição suave (veja css/bolo.css).
 *
 *   desenharBolo(elemento, escolha, comEspaco)
 *       → cria o desenho dentro do elemento. comEspaco deixa lugar em cima
 *         para a plaquinha, mesmo que ela ainda não tenha texto
 *   atualizarBolo(elemento, escolha) → troca cores, enfeites e tamanho
 */
const BOLO = { cx: 240, topo: 178, rx: 158, ry: 50, altura: 128, corte: [48, 118] };

// Camadas do bolo de cima para baixo: [começo, fim, variável de cor]
const CAMADAS = [
  [0, 9, "--calda"],
  [9, 39, "--massa"],
  [39, 53, "--recheio-1"],
  [53, 82, "--massa"],
  [82, 96, "--recheio-2"],
  [96, 128, "--massa"],
];

let contadorDeBolos = 0; // cada desenho precisa de ids próprios

// Ponto na borda do bolo. 0° é a direita, 90° é a frente, 180° é a esquerda.
function pontoNoBolo(graus, y = 0, raio = 1) {
  const rad = (graus * Math.PI) / 180;
  return [BOLO.cx + BOLO.rx * raio * Math.cos(rad), BOLO.topo + BOLO.ry * raio * Math.sin(rad) + y];
}

const xy = (ponto) => ponto.map((n) => n.toFixed(1)).join(" ");

// Faixa da lateral de fora, entre dois ângulos e duas alturas.
function faixaLateral(de, ate, y1, y2) {
  const { rx, ry } = BOLO;
  return `M${xy(pontoNoBolo(de, y1))}A${rx} ${ry} 0 0 0 ${xy(pontoNoBolo(ate, y1))}L${xy(pontoNoBolo(ate, y2))}A${rx} ${ry} 0 0 1 ${xy(pontoNoBolo(de, y2))}Z`;
}

// Parede de dentro do corte: camadas, miolo da massa e pedaços do recheio.
function paredeDoCorte(graus, semente) {
  const sorteio = sorteador(semente);
  const ponto = (t, y) => {
    const [bx, by] = pontoNoBolo(graus, y);
    return [BOLO.cx + (bx - BOLO.cx) * t, BOLO.topo + y + (by - BOLO.topo - y) * t];
  };
  const quadro = (t1, t2, y1, y2) => `M${xy(ponto(t1, y1))}L${xy(ponto(t2, y1))}L${xy(ponto(t2, y2))}L${xy(ponto(t1, y2))}Z`;

  let html = "";
  CAMADAS.forEach(([y1, y2, cor]) => {
    html += `<path d="${quadro(0, 1, y1, y2)}" style="fill:var(${cor})"/>`;
    if (cor === "--massa") {
      for (let i = 0; i < 34; i++) {
        const [x, y] = ponto(0.03 + sorteio() * 0.9, y1 + 3 + sorteio() * (y2 - y1 - 6));
        html += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(0.7 + sorteio() * 1.3).toFixed(1)}" ry="${(0.5 + sorteio() * 0.8).toFixed(1)}" fill="${i % 3 ? "#2a0f05" : "#fff"}" opacity="${i % 3 ? 0.2 : 0.16}"/>`;
      }
    } else if (cor !== "--calda") {
      const pedacos = cor.replace("recheio", "pedacos");
      for (let i = 0; i < 6; i++) {
        const [x, y] = ponto(0.07 + i * 0.155 + sorteio() * 0.06, y1 + 5.5 + sorteio() * 3);
        html += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(3.5 + sorteio() * 5).toFixed(1)}" ry="${(3.4 + sorteio() * 1.8).toFixed(1)}" style="fill:var(${pedacos})"/>`;
      }
      html += `<path d="${quadro(0, 1, y1, y1 + 2)}" fill="#2a0f05" opacity=".16"/>`;
    }
  });
  html += `<path class="bolo__casca" d="${quadro(0.95, 1, 0, BOLO.altura)}" style="fill:var(--cobertura)"/>`;
  return { html, contorno: quadro(0, 1, 0, BOLO.altura) };
}

// Um bico de confeitar (chantilly) ou uma bolinha (buttercream).
const BICO = `<ellipse cx="1.5" cy="4" rx="12.5" ry="7" fill="#2a0f05" opacity=".16"/>
  <ellipse cy="1" rx="12" ry="7"/><ellipse cy="-4" rx="8.5" ry="5.5"/><path d="M-5-6C-4-11-1-13 2-16 2-12 6-10 5-6 3-3-3-3-5-6Z"/>
  <path d="M-11 2C-5 8 6 7 11 0M-8-4C-3 0 4 0 8-5" fill="none" stroke="#2a0f05" stroke-width="1.3" opacity=".2"/>`;
const BOLINHA = `<circle cx="1.5" cy="2" r="7" fill="#2a0f05" opacity=".18"/><circle r="6.6"/><circle cx="-2" cy="-2.4" r="2" fill="#fff" opacity=".5"/>`;

// Fila de bicos em volta do topo ou da base, pulando o corte.
function fila(desenho, passo, dentro, y = 0, raio = 0.96) {
  const [c1, c2] = BOLO.corte;
  const lugares = [];
  for (let graus = 0; graus < 360; graus += passo) {
    const noCorte = graus > c1 - 3 && graus < c2 + 3;
    if (!noCorte && dentro(graus)) lugares.push(pontoNoBolo(graus, y, raio));
  }
  return lugares.sort((a, b) => a[1] - b[1]).map((p) => {
    const escala = 0.9 + ((p[1] - y - BOLO.topo) / BOLO.ry) * 0.12;
    return `<g transform="translate(${xy(p)}) scale(${escala.toFixed(2)})">${desenho}</g>`;
  }).join("");
}

const NA_FRENTE = (graus) => graus <= 180;
const ATRAS = (graus) => graus > 180;

// Riscos da espátula na lateral do buttercream.
function riscos() {
  const [c1, c2] = BOLO.corte;
  const { rx, ry } = BOLO;
  let html = "";
  for (let y = 14; y < 120; y += 13) {
    const arco = (de, ate, dy) => `M${xy(pontoNoBolo(de, y + dy))}A${rx} ${ry} 0 0 0 ${xy(pontoNoBolo(ate, y + dy))}`;
    html += `<path d="${arco(180, c2, 0)}${arco(c1, 0, 0)}" stroke="#2a0f05" opacity=".13"/><path d="${arco(180, c2, 2.2)}${arco(c1, 0, 2.2)}" stroke="#fff" opacity=".34"/>`;
  }
  return `<g fill="none" stroke-width="2">${html}</g>`;
}

// Calda: borda do topo com gotas de tamanhos diferentes.
function gotas() {
  const [c1, c2] = BOLO.corte;
  const tamanhos = [26, 44, 30, 62, 36, 50, 28, 56, 34, 46];
  const angulos = [173, 164, 154, 143, 131, 121.5, 42, 31, 20, 9];
  const pingos = angulos.map((graus, i) => {
    const [x, y] = pontoNoBolo(graus);
    const largura = 15 * Math.max(0.42, Math.sin((graus * Math.PI) / 180));
    return `<rect x="${(x - largura / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="${largura.toFixed(1)}" height="${tamanhos[i]}" rx="${(largura / 2).toFixed(1)}"/>`;
  });
  return `<path d="${faixaLateral(180, c2, -1, 11)}"/><path d="${faixaLateral(c1, 0, -1, 11)}"/>${pingos.join("")}`;
}

// Furinhos da massa no topo, visíveis só no bolo sem cobertura.
function miolo() {
  const sorteio = sorteador(41);
  let html = "";
  for (let i = 0; i < 110; i++) {
    const graus = sorteio() * 360;
    const raio = Math.sqrt(sorteio()) * 0.95;
    if (graus > BOLO.corte[0] - 4 && graus < BOLO.corte[1] + 4) continue;
    const [x, y] = pontoNoBolo(graus, 0, raio);
    html += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(0.9 + sorteio() * 1.7).toFixed(1)}" ry="${(0.5 + sorteio() * 0.7).toFixed(1)}" fill="${i % 3 ? "#2a0f05" : "#fff"}" opacity="${i % 3 ? 0.2 : 0.18}"/>`;
  }
  return html;
}

const MORANGO = `
  <path d="M-17-9C-15-20 15-20 17-9 18 4 7 19 0 22-7 19-18 4-17-9Z" fill="#c4212f"/>
  <path d="M6-17C13-16 17-13 17-9 18 4 7 19 0 22 9 10 12-3 6-17Z" fill="#8f1322"/>
  <path d="M-12-8C-11-13-7-15-3-15-8-10-9-3-8 3-11 0-13-4-12-8Z" fill="#fff" opacity=".34"/>
  <g fill="#f6cf7a"><ellipse cx="-4" cy="-4" rx="1" ry="1.7"/><ellipse cx="5" cy="-5" rx="1" ry="1.7"/><ellipse cx="0" cy="4" rx="1" ry="1.7"/><ellipse cx="9" cy="2" rx="1" ry="1.7"/><ellipse cx="-7" cy="8" rx="1" ry="1.7"/><ellipse cx="4" cy="12" rx="1" ry="1.7"/></g>
  <path d="M0-13C-5-9-12-9-16-12-11-13-8-16-6-19-3-18-2-20 0-25 2-20 4-18 7-19 9-16 12-13 16-12 11-9 5-9 0-13Z" fill="#5f7d3a"/>
  <path d="M0-13C2-17 5-18 7-19 9-16 12-13 16-12 11-9 5-9 0-13Z" fill="#456028"/>`;

function brigadeiro(sorteio) {
  let granulado = "";
  for (let i = 0; i < 26; i++) {
    const a = sorteio() * 6.28;
    const r = Math.sqrt(sorteio()) * 14;
    const x = (Math.cos(a) * r).toFixed(1);
    const y = (Math.sin(a) * r).toFixed(1);
    granulado += `<rect x="${x}" y="${y}" width="6" height="2.2" rx="1.1" transform="rotate(${(sorteio() * 180).toFixed(0)} ${x} ${y})" fill="${["#7b4630", "#2a1008", "#5a2d1c"][i % 3]}"/>`;
  }
  return `<circle r="16.5" fill="#3d1c10"/>${granulado}<ellipse cx="-5" cy="-7" rx="6" ry="4" fill="#fff" opacity=".16"/>`;
}

// Suspiro de creme que segura o morango ou o brigadeiro.
const CREME = `<ellipse cx="3" cy="13" rx="25" ry="8" fill="#2a0f05" opacity=".2"/>
  <g class="bolo__creme"><ellipse cy="7" rx="23" ry="9.5"/><ellipse cy="0" rx="18" ry="8"/><ellipse cy="-6" rx="12" ry="6"/></g>
  <path d="M-21 9Q0 20 22 8M-16 2Q0 11 17 1" fill="none" stroke="#2a0f05" stroke-width="1.6" opacity=".16"/>`;

// Coloca os enfeites em volta do topo, de trás para a frente, sem cair no corte.
function enfeites() {
  const sorteio = sorteador(77);
  const lugares = [270, 235, 305, 203, 337, 170, 10, 139].map((graus) => {
    const [x, y] = pontoNoBolo(graus, 0, 0.72);
    return { x, y, escala: 1.05 + ((y - BOLO.topo) / BOLO.ry) * 0.2 };
  }).sort((a, b) => a.y - b.y);

  const grupo = (tipo, desenho) => lugares.map((l, i) =>
    `<g transform="translate(${l.x.toFixed(1)} ${(l.y - 6).toFixed(1)}) scale(${l.escala.toFixed(2)})"><g class="bolo__enfeite bolo__enfeite--${tipo}" style="--i:${i}">${CREME}<g transform="translate(0 -20) rotate(${[-12, 9, -5, 14, -9, 6, 12, -7][i]})">${desenho()}</g></g></g>`);

  const perolas = [];
  for (let i = 0; perolas.length < 78 && i < 900; i++) {
    const graus = sorteio() * 360;
    const raio = Math.sqrt(sorteio()) * 0.92;
    if (graus > BOLO.corte[0] - 8 && graus < BOLO.corte[1] + 8) continue;
    const [x, y] = pontoNoBolo(graus, 0, raio);
    const r = 2.6 + sorteio() * 3;
    if (perolas.some((p) => Math.hypot(p.x - x, (p.y - y) * 1.6) < p.r + r)) continue;
    perolas.push({ x, y, r, cor: ["#fff7ea", "#7a4630", "#2f1510"][perolas.length % 3] });
  }
  perolas.sort((a, b) => a.y - b.y);

  const metade = 5; // os cinco de trás ficam atrás da plaquinha
  const morangos = grupo("morangos", () => MORANGO);
  const brigadeiros = grupo("brigadeiros", () => brigadeiro(sorteio));
  return {
    atras: morangos.slice(0, metade).join("") + brigadeiros.slice(0, metade).join("") +
      `<g class="bolo__enfeite bolo__enfeite--perolas">${perolas.map((p) =>
        `<circle cx="${(p.x + 1.5).toFixed(1)}" cy="${(p.y + 2).toFixed(1)}" r="${p.r.toFixed(1)}" fill="#2a0f05" opacity=".22"/><circle cx="${p.x.toFixed(1)}" cy="${(p.y - p.r * 0.5).toFixed(1)}" r="${p.r.toFixed(1)}" fill="${p.cor}"/><circle cx="${(p.x - p.r * 0.35).toFixed(1)}" cy="${(p.y - p.r * 0.9).toFixed(1)}" r="${(p.r * 0.28).toFixed(1)}" fill="#fff" opacity=".6"/>`).join("")}</g>`,
    frente: morangos.slice(metade).join("") + brigadeiros.slice(metade).join(""),
  };
}

function svgDoBolo(id, comEspaco) {
  const { cx, topo, rx, ry, altura, corte: [c1, c2] } = BOLO;
  const base = topo + altura;
  const esquerda = faixaLateral(180, c2, 0, altura);
  const direita = faixaLateral(c1, 0, 0, altura);
  const face1 = paredeDoCorte(c1, 11);
  const face2 = paredeDoCorte(c2, 29);
  const tampa = `M${cx} ${topo}L${xy(pontoNoBolo(c2))}A${rx} ${ry} 0 1 1 ${xy(pontoNoBolo(c1))}Z`;
  const camadasPorFora = CAMADAS.map(([y1, y2, cor]) =>
    `<path d="${faixaLateral(180, c2, y1, y2)}${faixaLateral(c1, 0, y1, y2)}" style="fill:var(${cor})"/>`).join("");
  const enfeite = enfeites();
  const pingos = gotas();

  return `
  <svg class="bolo" viewBox="${comEspaco ? "0 34 480 418" : "0 92 480 360"}" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${id}-luz"><stop offset="0" stop-color="#2a0f05" stop-opacity=".1"/><stop offset=".16" stop-color="#fff" stop-opacity=".22"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0f05" stop-opacity=".42"/></linearGradient>
      <linearGradient id="${id}-louca"><stop offset="0" stop-color="#fffdf9"/><stop offset=".5" stop-color="#f4e8dc"/><stop offset="1" stop-color="#cfb3a0"/></linearGradient>
      <radialGradient id="${id}-brilho" cx=".32" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0f05" stop-opacity=".14"/></radialGradient>
      <clipPath id="${id}-lateral"><path d="${esquerda}${direita}"/></clipPath>
    </defs>

    <ellipse cx="248" cy="434" rx="118" ry="12" fill="#3b2621" opacity=".16"/>
    <path d="M214 336C224 372 216 398 168 414 158 420 170 432 240 432S322 420 312 414C264 398 256 372 266 336Z" fill="url(#${id}-louca)"/>
    <path d="M36 306C36 326 128 352 240 352S444 326 444 306Z" fill="url(#${id}-louca)"/>
    <ellipse cx="240" cy="306" rx="204" ry="58" fill="#fffdf9"/>
    <ellipse cx="240" cy="306" rx="191" ry="52" fill="none" stroke="#dcc3b2" stroke-width="1.5"/>

    <g class="bolo__corpo">
      <ellipse cx="${cx + 10}" cy="${base + 5}" rx="${rx + 8}" ry="${ry + 2}" fill="#3b2621" opacity=".2"/>
      <path d="M${cx} ${base}L${xy(pontoNoBolo(c1, altura))}A${rx} ${ry} 0 0 1 ${xy(pontoNoBolo(c2, altura))}Z" fill="#fffdf9"/>
      <path d="M${cx} ${base}L${xy(pontoNoBolo(c2, altura))}Q${cx - 4} ${base + 46} ${cx + 34} ${base + 34}Z" fill="#3b2621" opacity=".2"/>
      <g style="fill:var(--massa)"><circle cx="246" cy="341" r="2.6"/><circle cx="258" cy="336" r="1.8"/><circle cx="236" cy="347" r="1.6"/><circle cx="268" cy="345" r="2.1"/></g>

      ${face2.html}<path d="${face2.contorno}" fill="#2a0f05" opacity=".2"/>
      ${face1.html}<path d="${face1.contorno}" fill="#fff" opacity=".05"/>

      <g>${camadasPorFora}</g>
      <path class="bolo__casca" d="${esquerda}${direita}" style="fill:var(--cobertura)"/>
      <path d="${tampa}" style="fill:var(--calda)"/>
      <g class="bolo__miolo">${miolo()}</g>
      <g class="bolo__so-buttercream">${riscos()}</g>
      <g clip-path="url(#${id}-lateral)" class="bolo__so-ganache">
        <g transform="translate(3 4)" fill="#2a0f05" opacity=".18">${pingos}</g>
        <g style="fill:var(--calda)">${pingos}</g>
      </g>
      <path d="${esquerda}${direita}" fill="url(#${id}-luz)"/>
      <path d="${tampa}" fill="url(#${id}-brilho)"/>

      <g class="bolo__bicos bolo__so-chantilly">${fila(BICO, 9, NA_FRENTE, altura - 3, 1)}${fila(BICO, 9, ATRAS)}</g>
      <g class="bolo__bicos bolo__so-buttercream">${fila(BOLINHA, 6, NA_FRENTE, altura - 3, 1)}${fila(BOLINHA, 6, ATRAS)}</g>
      ${enfeite.atras}
      <g class="bolo__plaquinha">
        <path d="M206 ${topo}V106M274 ${topo}V106" stroke="#c9a789" stroke-width="4" stroke-linecap="round"/>
        <rect x="132" y="64" width="216" height="52" rx="26" fill="#3b2621" opacity=".14"/>
        <rect x="130" y="60" width="216" height="52" rx="26" fill="#fbf8f3"/>
        <rect x="135" y="65" width="206" height="42" rx="21" fill="none" stroke="#8c4a47" stroke-width="1"/>
        <text x="238" y="93" text-anchor="middle"></text>
      </g>
      ${enfeite.frente}
      <g class="bolo__bicos bolo__so-chantilly">${fila(BICO, 9, NA_FRENTE)}</g>
      <g class="bolo__bicos bolo__so-buttercream">${fila(BOLINHA, 6, NA_FRENTE)}</g>
    </g>
  </svg>`;
}

// Cria o desenho dentro do elemento. A descrição em texto fica por conta da página.
function desenharBolo(elemento, escolha, comEspaco = Boolean(escolha.plaquinha)) {
  contadorDeBolos += 1;
  elemento.innerHTML = svgDoBolo("bolo" + contadorDeBolos, comEspaco);
  atualizarBolo(elemento, escolha);
}

function atualizarBolo(elemento, entrada) {
  const escolha = normalizarEscolha(entrada);
  const svg = elemento.querySelector(".bolo");
  const [r1, r2] = escolha.recheio.map((id) => acharOpcao("recheio", id));
  const massa = acharOpcao("massa", escolha.massa);
  // Sem cobertura, o topo é a própria massa e o creme dos enfeites é o recheio
  const sabor = acharSabor(escolha) || { cor: massa.cor, calda: massa.cor, creme: r1.cor };
  const cores = {
    "--massa": massa.cor,
    "--recheio-1": r1.cor,
    "--recheio-2": r2.cor,
    "--pedacos-1": r1.pedacos || "transparent",
    "--pedacos-2": r2.pedacos || "transparent",
    "--cobertura": sabor.cor,
    "--calda": sabor.calda,
    "--creme": sabor.creme || sabor.calda,
    "--escala": acharOpcao("pessoas", escolha.pessoas).escala,
  };
  for (const [nome, valor] of Object.entries(cores)) svg.style.setProperty(nome, valor);
  svg.classList.toggle("bolo--nu", !escolha.sabor);
  svg.dataset.cobertura = escolha.cobertura;
  svg.dataset.finalizacao = escolha.finalizacao;

  const texto = svg.querySelector(".bolo__plaquinha text");
  svg.classList.toggle("bolo--com-plaquinha", Boolean(escolha.plaquinha));
  texto.textContent = escolha.plaquinha;
  // Textos compridos diminuem para caber na plaquinha
  texto.style.fontSize = Math.min(25, 390 / Math.max(1, escolha.plaquinha.length)) + "px";
}
