# Pura Doçura — site

Site estático (HTML, CSS e JavaScript puros) da confeitaria Pura Doçura, feito para o link da bio do Instagram.

| Página | Arquivo |
|---|---|
| Início | `index.html` |
| Cardápio e pedido | `pedido.html` |
| Monte seu bolo | `bolo.html` |
| Monte seus brigadeiros | `brigadeiro.html` |
| Kit festa | `kit.html` |
| Nossa história | `historia.html` |

## Mapa: onde mexer em cada coisa

| Quero mudar... | Arquivo | Onde |
|---|---|---|
| Número do WhatsApp, @ do Instagram | `js/produtos.js` | bloco `CONFIG` (topo) |
| Prazo, entrega, pagamento e sinal | `js/produtos.js` | lista `ANTES_DE_PEDIR` |
| Blocos do cardápio: ordem, foto e frase | `js/produtos.js` | lista `CATEGORIAS` |
| Produtos e preços | `js/produtos.js` | lista `PRODUTOS` |
| Sabores, coberturas e tamanhos do "Monte seu bolo" | `js/bolo-opcoes.js` | `OPCOES_BOLO` |
| Quantidades, sabores, enfeites e cores dos brigadeiros | `js/brigadeiro-opcoes.js` | `OPCOES_BRIGADEIRO` |
| Quantidades e preço do Kit festa | `js/kit-opcoes.js` | `OPCOES_KIT` |
| Bolos que aparecem no topo da página inicial e no kit | `js/bolo-opcoes.js` | `COMBINACOES` |
| Texto da mensagem que chega no WhatsApp | `js/mensagem.js` | função `montarMensagem` |
| Textos do formulário de pedido | `pedido.html` | bloco `SEU PEDIDO` |
| Textos e fotos da página inicial | `index.html` | cada seção tem um comentário |
| Texto e foto da Nossa História | `historia.html` | bloco `HISTÓRIA` |
| Menu ou rodapé | as 6 páginas `.html` | blocos `CABEÇALHO` e `RODAPÉ` (mude nas 6) |
| Cores, fontes, tamanhos | `css/estilo.css` | bloco `VARIÁVEIS` (topo) |

### Como os arquivos se dividem

| Arquivo | O que faz |
|---|---|
| `js/cardapio.js` | desenha os blocos do cardápio e os botões de quantidade |
| `js/carrinho.js` | guarda o pedido enquanto a pessoa navega (só no navegador dela) |
| `js/pedido.js` | "Seu pedido": resumo, formulário e envio |
| `js/bolo-escolha.js` | regras e textos do bolo montado |
| `js/bolo-desenho.js` | o desenho do bolo |
| `js/brigadeiro-escolha.js`, `js/brigadeiro-desenho.js`, `js/brigadeiro-pagina.js` | o mesmo, para os brigadeiros |
| `js/kit-escolha.js`, `js/kit-desenho.js`, `js/kit-pagina.js` | o mesmo, para o Kit festa |
| `js/montar.js` | o que as três páginas de montar têm em comum |
| `js/bolo-pagina.js`, `js/inicio.js` | ligam o desenho às páginas `bolo.html` e `index.html` |
| `js/layout.js` | rodapé e barra "Ver pedido", em todas as páginas |
| `css/cardapio.css`, `css/bolo.css`, `css/brigadeiro.css`, `css/kit.css` | estilos só dessas partes |

Todos os arquivos têm comentários explicando cada parte. Nos `.html` eles aparecem como `<!-- ... -->`, no CSS e no JS como `/* ... */` ou `// ...`. Comentários não aparecem no site.

## Como editar

### Número do WhatsApp e Instagram
Abra `js/produtos.js` e altere o bloco `CONFIG` no topo:

```js
const CONFIG = {
  whatsapp: "+55 (85) 8664-2054",    // DDI + DDD + número (pode ter espaços e traços)
  instagram: "@puradocura.fortaleza",
  instagramUrl: "https://www.instagram.com/puradocura.fortaleza/",
};
```

### Produtos e preços
Ainda em `js/produtos.js`, cada produto da lista `PRODUTOS` é um bloco assim:

```js
{
  id: "bolo-chocolate",          // identificador único, sem espaços
  nome: "Bolo de chocolate",
  descricao: "Massa fofinha de cacau com recheio de brigadeiro.",
  categoria: "Bolos",            // igual ao nome em CATEGORIAS
  tipo: "encomenda",             // encomenda | pronta
  preco: 90,                     // use ponto para centavos: 3.5
  aPartirDe: true,               // true = "a partir de R$ 90,00"
},
```

- **Adicionar:** copie um bloco, mude o `id` e os dados.
- **Remover:** apague o bloco inteiro (do `{` até o `},`).
- **Tirar a pronta entrega do site:** apague todos os produtos com `tipo: "pronta"`. O filtro some sozinho.

### Sabores do "Monte seu bolo"
Em `js/bolo-opcoes.js`, cada opção é uma linha com `id`, `nome` e `cor` (a cor usada no desenho):

```js
{ id: "maracuja", nome: "Maracujá", cor: "#f0b429" },
```

Na `cobertura`, os sabores ficam dentro de cada tipo (chantilly, ganache, buttercream).

A página e o desenho se ajustam sozinhos. **Confirme a lista com a confeiteira antes de publicar:** a massa de baunilha, os sabores das coberturas, as finalizações e as faixas de pessoas são sugestões.

### Opções do "Monte seus brigadeiros"
Em `js/brigadeiro-opcoes.js`, do mesmo jeito. As cores das forminhas e dos enfeites são a mesma lista, `CORES_DE_FESTA`. **Também precisa ser confirmado com a confeiteira:** só os sabores vieram do cardápio.

### Antes de pedir
Em `js/produtos.js`, lista `ANTES_DE_PEDIR`. **Todos os textos são exemplos.** Quando a confeiteira passar as regras, troque o `texto` e mude `confirmado` para `true`: a etiqueta "A confirmar" some do site.

### Kit festa
Em `js/kit-opcoes.js`, cada linha diz o que vem para um número de convidados. **As quantidades são sugestão** (5 brigadeiros e 1 cupcake por pessoa). Quando ela confirmar, mude `KIT_CONFIRMADO` para `true`. Se o kit tiver preço, escreva o número em `preco`; com `null`, o site diz que o valor é confirmado no WhatsApp.

### Fotos
As imagens ficam em `imagens/`:

| Arquivo | Onde aparece |
|---|---|
| `confeiteira-retrato-900.jpg` | Nossa história (foto vertical) |
| `confeiteira-800.jpg` e `confeiteira-1600.jpg` | Início, seção "Sobre" (o navegador escolhe o tamanho) |
| `bolo.jpg`, `brigadeiro.jpg`, `cupcake.jpg`, `brownie.jpg` | Início ("Nossos doces") e cardápio (uma por bloco) |

As fotos de doces são **ilustrativas**, do [Unsplash](https://unsplash.com/license) (uso gratuito, inclusive comercial). O ideal é trocar por fotos dos seus próprios doces: salve com **o mesmo nome** em `imagens/` e o site atualiza sozinho. Use `.jpg` em proporção 4:3 (ex.: 960 × 720) e até ~200 KB cada, para o site carregar rápido no celular. Sites como [squoosh.app](https://squoosh.app) reduzem o tamanho da foto sem perder qualidade.

Fotos não ficam melhores em SVG: SVG serve para desenhos e logos. Para fotos, JPG (ou WebP) é o formato certo.

### O que ainda é provisório
Procure por `PROVISÓRIO` nos arquivos `js/produtos.js` (regras do "Antes de pedir", produtos e preços), `js/bolo-opcoes.js` (opções do bolo), `js/brigadeiro-opcoes.js` (opções dos brigadeiros) e `js/kit-opcoes.js` (kits).

### Logo
`imagens/simbolo-p.png` (escuro) e `imagens/simbolo-p-claro.png` (para fundo cacau) foram recortados do manual de identidade. Se tiver os arquivos oficiais do logo, substitua mantendo os mesmos nomes.

## Ver o site no computador
Basta abrir o `index.html` no navegador. Depois de editar algo, recarregue com **Ctrl + Shift + R** para o navegador não mostrar a versão antiga.

## Testes
A mensagem do WhatsApp e as regras do bolo têm testes automáticos (precisa do [Node.js](https://nodejs.org)):

```bash
node --test tests/*.test.js
```

## Publicar (grátis)
- **Netlify:** entre em app.netlify.com → *Add new site* → *Deploy manually* e arraste esta pasta.
- **GitHub Pages:** suba a pasta para um repositório no GitHub → *Settings* → *Pages* → *Deploy from a branch* (`main`, pasta `/root`).

Depois é só colocar o link gerado (ou o de `.../pedido.html`) na bio do Instagram.
