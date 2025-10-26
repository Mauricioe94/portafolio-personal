// =======================================================
// ⚡ INTERACCIÓN GENERAL DEL PORTFOLIO
// =======================================================

// ===========================
// 🔸 Navbar Active State
// ===========================
const navLinks = document.querySelectorAll('.nav a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// ===========================
// 🔸 Servicio dinámico
// ===========================
const serviceCards = document.querySelectorAll('.service-card');
const descriptionBox = document.getElementById('service-description');

const serviceTexts = {
  uiux: `
    Soy diseñador UI/UX, apasionado por crear experiencias digitales funcionales, estéticas e intuitivas.
    Me enfoco en combinar una buena arquitectura de información con un diseño visual atractivo que ayude
    a las personas a navegar de forma simple y disfrutar el producto.
    <br><br>
    Creo que un buen diseño no solo se ve bien, sino que resuelve problemas y genera emociones positivas en el usuario.
  `,

  web: `
    Desarrollo sitios web modernos, optimizados y responsivos.
    Me enfoco en ofrecer soluciones personalizadas que combinen diseño atractivo y rendimiento eficiente
    para brindar una excelente experiencia de usuario.
  `,

  redes: `
    Gestiono y diseño contenido visual para redes sociales, creando publicaciones atractivas y coherentes
    con la identidad de marca. Ayudo a potenciar la presencia digital con estrategias creativas y profesionales.
  `,

  video: `
    Ediciones profesionales para contenido digital, publicitario o redes sociales.
    Cuido cada detalle visual, ritmo y color para lograr piezas que comuniquen y destaquen visualmente.
  `,

  landing: `
    Diseño y desarrollo Landing Pages enfocadas en la conversión.
    Creo páginas limpias, modernas y centradas en guiar al usuario hacia una acción clara y efectiva.
  `
};

// Mostrar descripción del servicio al hacer clic
serviceCards.forEach(card => {
  card.addEventListener('click', () => {
    const key = card.getAttribute('data-service');
    descriptionBox.innerHTML = `<p>${serviceTexts[key]}</p>`;

    // Reiniciar animación
    descriptionBox.classList.remove('show');
    void descriptionBox.offsetWidth;
    descriptionBox.classList.add('show');
  });
});

// ===========================
// ✨ Scroll Reveal Animations
// ===========================
const revealElements = document.querySelectorAll(
  '.service-card, .card, .tech-card, .hero-content, .hero-img'
);

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Ejecutar al cargar

// ===========================
// ⚡ Efecto dinámico en tech cards
// ===========================
const techCards = document.querySelectorAll('.tech-card');

techCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `radial-gradient(circle at ${x}px ${y}px, #ffd30033, #1a1a1a 80%)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.background = '#1a1a1a';
  });
});

// ===========================
// 🍔 Menú Hamburguesa
// ===========================
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  menuToggle.querySelector('i').classList.toggle('fa-bars');
  menuToggle.querySelector('i').classList.toggle('fa-xmark');
});

// Cierra el menú al hacer clic en un enlace
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    menuToggle.querySelector('i').classList.add('fa-bars');
    menuToggle.querySelector('i').classList.remove('fa-xmark');
  });
});

// ===========================
// 🖋️ Efecto Typewriter
// ===========================
const typewriter = document.getElementById('typewriter');
const originalHTML = typewriter.innerHTML;
typewriter.innerHTML = '';

const tempDiv = document.createElement('div');
tempDiv.innerHTML = originalHTML;
const nodes = Array.from(tempDiv.childNodes);

let i = 0;

function typeNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent;
    let j = 0;
    const interval = setInterval(() => {
      if (j < text.length) {
        typewriter.innerHTML += text.charAt(j);
        j++;
      } else {
        clearInterval(interval);
        i++;
        typeNext();
      }
    }, 40);
  } else if (node.nodeType === Node.ELEMENT_NODE) {
    const element = document.createElement(node.tagName);
    element.innerHTML = '';
    typewriter.appendChild(element);

    const child = node.childNodes[0];
    if (child) {
      let j = 0;
      const text = child.textContent;
      const interval = setInterval(() => {
        if (j < text.length) {
          element.innerHTML += text.charAt(j);
          j++;
        } else {
          clearInterval(interval);
          i++;
          typeNext();
        }
      }, 40);
    } else {
      i++;
      typeNext();
    }
  }
}

function typeNext() {
  if (i < nodes.length) typeNode(nodes[i]);
}

typeNext();
