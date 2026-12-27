# Monte seu bolo e cardápio em blocos: design

Data: 2026-12-26 · Tamanho: mudança média (design curto)

## Intenção
Deixar o site mais especial sem trocar a identidade: a pessoa monta o próprio bolo vendo o desenho mudar, e o cardápio fica mais fácil de percorrer.

## O que mudou
- `bolo.html`: massa, um ou dois recheios, cobertura, enfeite, plaquinha e número de pessoas. O bolo aparece com uma fatia cortada. O valor não é calculado: continua combinado no WhatsApp.
- `pedido.html`: um bloco por categoria, cada foto usada uma vez. As abas viraram etiqueta "Pronta entrega" e filtro.
- O pedido acompanha a pessoa entre as páginas (`sessionStorage`).
- Continua sem total na tela, como decidido no design de 2026-11-22.

## Abordagens
- **Desenho em SVG com cores em variáveis CSS (escolhida):** leve, sem biblioteca, troca de cor com transição.
- Fotos por combinação: seriam centenas de fotos.
- 3D com biblioteca: pesado para quem chega pelo Instagram, e foge da regra de HTML, CSS e JS puros.

## A confirmar com a confeiteira
Produtos e preços (já eram provisórios) e a lista de `js/bolo-opcoes.js`.
