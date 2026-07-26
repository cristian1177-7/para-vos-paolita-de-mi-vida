const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const mainCard = document.getElementById('mainCard');
const successCard = document.getElementById('successCard');

// Lista de mensajes para el botón "No"
const noTexts = [
  "¿Cómo que no, Paola? 🥺",
  "Ahhh, como no soy el cajero va 🤨",
  "Así vamos, Natalia Paola ❌",
  "Ok, que seas feliz con el otro",
  "Chao"
];

let clickCount = 0;
let yesScale = 1;

// Función cuando intenta tocar o hacer clic en "No"
function moveNoButton() {
  // Cambiar texto
  if (clickCount < noTexts.length) {
    btnNo.innerText = noTexts[clickCount];
  }

  // Hacer crecer el botón de "Sí"
  yesScale += 0.2;
  btnYes.style.transform = `scale(${yesScale})`;

  // Posicionar el botón "No" en un lugar aleatorio de la pantalla
  btnNo.style.position = 'fixed';
  
  const padding = 50;
  const maxX = window.innerWidth - btnNo.offsetWidth - padding;
  const maxY = window.innerHeight - btnNo.offsetHeight - padding;

  const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
  const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

  btnNo.style.left = `${randomX}px`;
  btnNo.style.top = `${randomY}px`;

  clickCount++;

  // Si ya lo intentó muchas veces, desaparecer el botón "No"
  if (clickCount > noTexts.length) {
    btnNo.style.display = 'none';
  }
}

// Funciona tanto para PC (mouseover) como para Celulares (touchstart / click)
btnNo.addEventListener('mouseover', moveNoButton);
btnNo.addEventListener('touchstart', (e) => {
  e.preventDefault(); // Evita clics no deseados en móviles
  moveNoButton();
});

// Evento al presionar "SÍ"
btnYes.addEventListener('click', () => {
  // Ocultar tarjeta principal y mostrar la de éxito
  mainCard.classList.add('hidden');
  successCard.classList.remove('hidden');

  // Lanzar confeti
  confetti({
    particleCount: 120,
    spread: 70,
    origin: { y: 0.6 }
  });
});