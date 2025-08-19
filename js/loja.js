function toggleMenu(){
    const menu = document.getElementById("menu");
    menu.classList.toggle('active')
}


document.querySelectorAll('#menu li').forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-target');
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
      toggleMenu(); // Fecha o menu depois de clicar
    });
  });
// Objeto que representa o pedido atual
let pedido = {
    tamanho: "",
    preco: 0,
    adicionais: [],
    coberturas: [],
    frutas: []
};

// Limites máximos para seleção
let maxAdc = 0;
let maxFrutas = 0;
let maxCob = 0;

// Arrays com opções do cardápio
const adicionais = [
  { nome: "Leite em pó", img: "./img/lete em po.webp" },
  { nome: "Amendoim", img: "./img/amendoim.avif" },
  { nome: "Paçoca", img: "./img/pacoca.webp" },
  { nome: "Granola", img: "./img/granola.avif" },
  { nome: "Sucrilhos", img: "./img/sucrilhos.avif" },
  { nome: "M&M", img: "./img/MM.avif" },
  { nome: "Gotas de chocolate", img: "./img/gotas.avif" },
  { nome: "Tubetes", img: "./img/tubetes.jpeg" },
  { nome: "Choco Ball", img: "./img/choco.jpg" }
];

const coberturas = [
  { nome: "Chocolate", img: "./img/cobertura-de-chocolate-com-creme-de-leite.jpg" },
  { nome: "Chiclete", img: "./img/chiclete.webp" },
  { nome: "Leite condensado", img: "./img/leite.png" },
  { nome: "Morango", img: "./img/morango simples.avif" }
];

const frutas = [
  { nome: "Banana", img: "/img/banana.jpeg" },
  { nome: "Uva", img: "./img/cranberries-uva-do-monte.jpg" },
  { nome: "Abacaxi", img: "./img/abacaxi.jpeg" },
  { nome: "Manga", img: "./img/manga.avif" },
  { nome: "Morango", img: "./img/morango simples.avif" }
];

// Função chamada ao escolher tamanho
function escolherTamanho(nome, preco, adc, qtdFrutas, cob) {
  pedido.tamanho = nome;
  pedido.preco = preco;
  maxAdc = adc;
  maxFrutas = qtdFrutas;
  maxCob = cob;

  document.getElementById("maxAdc").textContent = maxAdc;
  document.getElementById("maxFrutas").textContent = maxFrutas;
  document.getElementById("maxCob").textContent = maxCob;

  gerarOpcoes("listaAdicionais", adicionais, "adc");
  gerarOpcoes("listaCoberturas", coberturas, "cob");
  gerarOpcoes("listaFrutas", frutas, "fruta");

  document.querySelectorAll("#opcoes input[type=checkbox]").forEach(chk => {
    chk.addEventListener("change", controlarLimiteCheckboxes);
  });

  document.getElementById("opcoes").style.display = "block";

  // Limpa seleção anterior e habilita tudo
  controlarLimiteCheckboxes();

  // Scroll suave para a seção de opções
  document.getElementById("opcoes").scrollIntoView({ 
    behavior: "smooth", 
    block: "start" 
  });
}

function gerarOpcoes(containerId, lista, tipo) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  lista.forEach(item => {
    container.innerHTML += `
      <label style="display:inline-block; margin:10px; text-align:center; cursor:pointer;">
        <div style="display:flex; flex-direction:column; align-items:center;">
          <input type="checkbox" value="${item.nome}" data-tipo="${tipo}" style="margin-bottom:5px;">
          <img src="${item.img}" alt="${item.nome}" 
               style="width:60px; height:60px; border-radius:50%; object-fit:cover;">
          <div style="margin-top:5px; font-size:14px; color:#333;">${item.nome}</div>
        </div>
      </label>
    `;
  });
}

// Função que controla a limitação e desabilita checkboxes extras
function controlarLimiteCheckboxes() {
  const checkboxes = document.querySelectorAll("#opcoes input[type=checkbox]");

  const selecionadosPorTipo = {
    adc: 0,
    cob: 0,
    fruta: 0
  };

  // Conta selecionados por tipo
  checkboxes.forEach(chk => {
    if (chk.checked) {
      selecionadosPorTipo[chk.dataset.tipo]++;
    }
  });

  // Habilita ou desabilita checkboxes
  checkboxes.forEach(chk => {
    const tipo = chk.dataset.tipo;

    if (!chk.checked) {
      if (
        (tipo === "adc" && selecionadosPorTipo.adc >= maxAdc) ||
        (tipo === "cob" && selecionadosPorTipo.cob >= maxCob) ||
        (tipo === "fruta" && selecionadosPorTipo.fruta >= maxFrutas)
      ) {
        chk.disabled = true;
        chk.parentElement.style.opacity = 0.5;  // visual para desabilitado
        chk.parentElement.style.cursor = "not-allowed";
      } else {
        chk.disabled = false;
        chk.parentElement.style.opacity = 1;
        chk.parentElement.style.cursor = "pointer";
      }
    } else {
      // Selecionado sempre habilitado para poder desmarcar
      chk.disabled = false;
      chk.parentElement.style.opacity = 1;
      chk.parentElement.style.cursor = "pointer";
    }
  });
}

function confirmarEscolhas() {
  const selecionados = document.querySelectorAll("#opcoes input:checked");

  pedido.adicionais = [];
  pedido.coberturas = [];
  pedido.frutas = [];

  selecionados.forEach(el => {
    if (el.dataset.tipo === "adc" && pedido.adicionais.length < maxAdc) {
      pedido.adicionais.push(el.value);
    } else if (el.dataset.tipo === "cob" && pedido.coberturas.length < maxCob) {
      pedido.coberturas.push(el.value);
    } else if (el.dataset.tipo === "fruta" && pedido.frutas.length < maxFrutas) {
      pedido.frutas.push(el.value);
    }
  });

  document.getElementById("formulario").style.display = "block";

  // Scroll suave para o formulário
  document.getElementById("formulario").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function finalizarPedido() {
  const nome = document.getElementById("nomeCliente").value;
  const endereco = document.getElementById("enderecoCliente").value;
  const referncia = document.getElementById("pontoDeReferencia") ? document.getElementById("pontoDeReferencia").value : "";

  let mensagem = `🍇 *Novo Pedido* 🍇%0A` +
    `Tamanho: ${pedido.tamanho} - R$ ${pedido.preco.toFixed(2)}%0A` +
    `Adicionais: ${pedido.adicionais.join(", ") || "Nenhum"}%0A` +
    `Coberturas: ${pedido.coberturas.join(", ") || "Nenhuma"}%0A` +
    `Frutas: ${pedido.frutas.join(", ") || "Nenhuma"}%0A%0A` +
    `📍 Endereço: ${endereco}%0A` +
    `🙋 Cliente: ${nome}%0A` +
    `Referência: ${referncia}`;

  const numeroZap = "558187258861";

  window.open(`https://wa.me/${numeroZap}?text=${mensagem}`, "_blank");
}

function escolherMorango(){
  pedido.tamanho = "Morango do amor";
  pedido.preco = 15;
  pedido.adicionais = [];
  pedido.coberturas = [];
  pedido.frutas = [];

  document.getElementById("opcoes").style.display = "none";
  document.getElementById("formulario").style.display = "block";

  // Scroll suave para o formulário
  document.getElementById("formulario").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}


//slides dos comentarios do clientes
 const slides = document.querySelectorAll('.carrossel');
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.display = (i === index) ? 'block' : 'none';
    });
  }

  document.getElementById('prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  });

  document.getElementById('next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  });

  // Mostra o primeiro slide ao carregar
  showSlide(currentIndex);
