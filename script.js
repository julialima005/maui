// Preencha com o número oficial, incluindo 55 e DDD, usando só dígitos.
const numeroWhatsApp = "";
const whatsapp = document.querySelector("#whatsapp");

if (/^55\d{10,11}$/.test(numeroWhatsApp)) {
  whatsapp.href = `https://wa.me/${numeroWhatsApp}`;
  whatsapp.hidden = false;
}

const cabecalho = document.querySelector(".cabecalho");
const barra = document.querySelector(".barra");
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector("#menu");
const quemSomos = document.querySelector("#quem-somos");
const telaPequena = window.matchMedia("(max-width: 760px)");

function atualizarBarra() {
  const passouDaCapa =
    quemSomos.getBoundingClientRect().top <= barra.offsetHeight;

  cabecalho.classList.toggle("com-fundo", passouDaCapa);
}

function fecharMenu() {
  botaoMenu.setAttribute("aria-expanded", "false");
  menu.hidden = telaPequena.matches;
  atualizarBarra();
}

function ajustarMenu() {
  barra.classList.toggle("menu-ativo", telaPequena.matches);
  botaoMenu.hidden = !telaPequena.matches;
  fecharMenu();
}

botaoMenu.addEventListener("click", () => {
  const abrir = botaoMenu.getAttribute("aria-expanded") === "false";
  botaoMenu.setAttribute("aria-expanded", String(abrir));
  menu.hidden = !abrir;
});

menu.addEventListener("click", (evento) => {
  const link = evento.target.closest("a");
  if (!telaPequena.matches || !link) return;

  fecharMenu();

  const destino = document.getElementById(link.hash.slice(1));
  if (destino) {
    destino.tabIndex = -1;
    destino.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && botaoMenu.getAttribute("aria-expanded") === "true") {
    fecharMenu();
    botaoMenu.focus();
  }
});

telaPequena.addEventListener("change", ajustarMenu);
window.addEventListener("scroll", atualizarBarra, { passive: true });
window.addEventListener("resize", atualizarBarra);
window.addEventListener("pageshow", atualizarBarra);
ajustarMenu();

const faixaFotos = document.querySelector("#carrossel-fotos");
const linkGaleria = document.querySelector('.menu a[href="#galeria"]');
const controles = document.querySelector(".carrossel-controles");
const anterior = document.querySelector("#foto-anterior");
const proxima = document.querySelector("#proxima-foto");
const contadorFotos = document.querySelector("#contador-fotos");
const totalFotos = faixaFotos.querySelectorAll("img").length;

function fotoAtual() {
  return Math.round(faixaFotos.scrollLeft / faixaFotos.clientWidth);
}

function atualizarCarrossel() {
  const indice = fotoAtual();
  const texto = `${indice + 1} / ${totalFotos}`;

  if (contadorFotos.textContent !== texto) {
    contadorFotos.textContent = texto;
  }

  anterior.disabled = indice === 0;
  proxima.disabled = indice >= totalFotos - 1;
}

function irParaFoto(indice) {
  const reduzirMovimento =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  faixaFotos.scrollTo({
    left: indice * faixaFotos.clientWidth,
    behavior: reduzirMovimento ? "instant" : "smooth"
  });
}

anterior.addEventListener("click", () => irParaFoto(fotoAtual() - 1));
proxima.addEventListener("click", () => irParaFoto(fotoAtual() + 1));

faixaFotos.addEventListener("scroll", atualizarCarrossel, { passive: true });
window.addEventListener("resize", atualizarCarrossel);

linkGaleria.hidden = false;
controles.hidden = totalFotos < 2;
atualizarCarrossel();

if (depoimentos.querySelector("blockquote")) {
  depoimentos.hidden = false;
  document.querySelector('.menu a[href="#depoimentos"]').hidden = false;
}
