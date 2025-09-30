// ---------- CARROSSEL ----------
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
let currentIndex = 0;

function updateCarousel() {
  const width = slides[0].getBoundingClientRect().width;
  track.style.transform = `translateX(-${currentIndex * width}px)`;
}

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateCarousel();
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateCarousel();
});

window.addEventListener('resize', updateCarousel);

// ---------- AGENDAMENTO PARA WHATSAPP ----------
const form = document.getElementById('agendarForm');
form.addEventListener('submit', function(e){
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const telefone = document.getElementById('telefone').value;
  const data = document.getElementById('data').value;
  const hora = document.getElementById('hora').value;

  const msg = `Olá Carolaine, quero agendar meu horário.\nNome: ${nome}\nTelefone: ${telefone}\nData: ${data}\nHora: ${hora}`;
const whatsappLink = `https://wa.me/557182347154?text=${encodeURIComponent(msg)}`;
  window.open(whatsappLink, '_blank');
});
