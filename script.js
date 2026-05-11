document.addEventListener('DOMContentLoaded', function(){

    console.log('JavaScript cargado correctamente 3');
	
// ======================
// MENU HAMBURGUESA
// ======================

const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li a');

// Función para abrir/cerrar menú
burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    // Opcional: animación del botón hamburguesa (transformar en X)
    burger.classList.toggle('toggle');
});

// Cerrar menú al hacer clic en un enlace
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        burger.classList.remove('toggle');
    });
});

// ======================
// SCROLL SUAVE
// ======================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault(); // Evita el salto brusco
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ======================
// LIGHTBOX
// ======================

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const captionText = document.getElementById('caption');
const closeBtn = document.querySelector('.close');

// Para cada proyecto, agregar evento click
document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const fullImgUrl = img.getAttribute('data-full') || img.src; // si usas atributo data-full
        const desc = this.querySelector('.overlay p')?.innerText || 'Proyecto multimedia';
        
        lightboxImg.src = fullImgUrl;
        captionText.innerText = desc;
        lightbox.style.display = 'flex';
    });
});

// Cerrar lightbox
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// También cerrar si se hace clic fuera del contenido
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

// ======================
// FORMULARIO
// ======================

const form = document.querySelector('form');
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita el envío real (aún no tenemos backend)

    let isValid = true;
    const nombre = form.querySelector('input[name="nombre"]');
    const email = form.querySelector('input[name="email"]');
    const mensaje = form.querySelector('textarea[name="mensaje"]');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Limpiar mensajes de error previos
    document.querySelectorAll('.error-msg').forEach(el => el.remove());

    // Validar nombre
    if (nombre.value.trim() === '') {
        showError(nombre, 'Por favor ingresa tu nombre');
        isValid = false;
    }

    // Validar email
    if (email.value.trim() === '') {
        showError(email, 'Por favor ingresa tu email');
        isValid = false;
    } else if (!emailPattern.test(email.value)) {
        showError(email, 'Ingresa un email válido (ej: nombre@dominio.com)');
        isValid = false;
    }

    // Validar mensaje
    if (mensaje.value.trim() === '') {
        showError(mensaje, 'Por favor escribe tu mensaje');
        isValid = false;
    }

    if (isValid) {
        // Aquí podrías enviar los datos a un servicio (Ej. Formspree)
        alert('Mensaje enviado (simulación). Próximamente conectaremos con un servicio real.');
        form.reset(); // Limpia el formulario
    }
});

function showError(input, message) {
    const error = document.createElement('div');
    error.className = 'error-msg';
    error.style.color = 'red';
    error.style.fontSize = '0.8rem';
    error.innerText = message;
    input.parentNode.insertBefore(error, input.nextSibling);
}

});