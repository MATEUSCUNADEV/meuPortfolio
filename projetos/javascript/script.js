// 1. Mostrar mensagem
function mostrarMensagem() {
  document.getElementById("mensagem-output").textContent =
    "Bem-vindo MAteus Cuna";
}

// 2. Mudar cor de fundo
const cores = ["#020617", "#111827", "#0b1120"];
let indiceCor = 0;

function mudarCor() {
  indiceCor = (indiceCor + 1) % cores.length;
  document.querySelector("main").style.backgroundColor = cores[indiceCor];
}

// 3. Contador
let valorContador = 0;

function atualizarContador() {
  document.getElementById("contador").textContent = valorContador;
}

function aumentar() {
  valorContador++;
  atualizarContador();
}

function diminuir() {
  valorContador--;
  atualizarContador();
}

// 4. Mostrar / Esconder texto
let textoVisivel = true;

function alternarTexto() {
  const texto = document.getElementById("texto-secreto");
  textoVisivel = !textoVisivel;
  texto.style.display = textoVisivel ? "block" : "none";
}
