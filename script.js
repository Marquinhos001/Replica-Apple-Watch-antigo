const imagemVisualizacao = document.querySelector('#visualizacao img');
const tituloProduto = document.querySelector('h1');
const opcoesTamanho = ['41mm', '45mm'];
const opcoesCores = [
  'Verde-cipreste',
  'Azul-inverno',
  'Meia-noite',
  'Estelar',
  'Rosa-claro',
];
const nomeCorSelecionada = document.querySelector('#nome-cor-selecionada');
const imagemMiniatura0 = document.querySelector('[for="0-imagem"] img');
const imagemMiniatura1 = document.querySelector('[for="1-imagem"] img');
const imagemMiniatura2 = document.querySelector('[for="2-imagem"] img');

let numImagemSelecionada = 1;
let numTamanhoSelecionado = 1;
let numCorSelecionada = 1;

function atualizarTamanho() {
  const opcaoTamanhoSelecionado = document
    .querySelector('[name="opcao-tamanho"]:checked')
    .id.charAt(0);

  numTamanhoSelecionado = opcaoTamanhoSelecionado;

  const tamanhoCaixa = opcoesTamanho[numTamanhoSelecionado];

  tituloProduto.innerText =
    'Pulseira loop' +
    opcoesCores[numCorSelecionada].toLowerCase() +
    ' para caixa de ' +
    tamanhoCaixa;

  if (tamanhoCaixa === '41mm') {
    imagemVisualizacao.classList.add('caixa-pequena');
  } else {
    imagemVisualizacao.classList.remove('caixa-pequena');
  }
}

function atualizarImagemSelecionada() {
  const opcaoImagemSelecionada = document
    .querySelector('[name="opcao-imagem"]:checked')
    .id.charAt(0);

  numImagemSelecionada = opcaoImagemSelecionada;

  imagemVisualizacao.src =
    './img/opcoes-cores/imagens-' + opcoesCores[numCorSelecionada].toLowerCase() + '/imagem-' +
    numImagemSelecionada +
    '.jpeg';
}

function atualizarCorSelecionada() {
  const opcaoCorSelecionada = document
    .querySelector('[name="opcao-cor"]:checked')
    .id.charAt(0);

  numCorSelecionada = opcaoCorSelecionada;

  const nomeCor = opcoesCores[numCorSelecionada];

  tituloProduto.innerText =
    'Pulseira loop esportiva ' +
    nomeCor.toLowerCase() +
    ' para caixa de ' +
    opcoesTamanho[numTamanhoSelecionado];

  nomeCorSelecionada.innerHTML = 'Cor - ' + nomeCor;

  imagemVisualizacao.src =
    './img/opcoes-cores/imagens-' +
    nomeCor.toLowerCase() +
    '/imagem-' +
    numImagemSelecionada +
    '.jpeg';

  imagemMiniatura0.src = "./img/opcoes-cores/imagens-" + nomeCor.toLowerCase() + "/imagem-0.jpeg";
  imagemMiniatura1.src = "./img/opcoes-cores/imagens-" + nomeCor.toLowerCase() + "/imagem-1.jpeg";
  imagemMiniatura2.src = "./img/opcoes-cores/imagens-" + nomeCor.toLowerCase() + "/imagem-2.jpeg";
}
