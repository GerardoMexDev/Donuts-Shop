/**
 * script.js - Lógica de la Sección Hero
 * ---------------------------------------------------------
 * 1. Animaciones de entrada (Staggered Fade-in)
 * 2. Efecto Parallax suave para elementos flotantes
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Seleccionamos los elementos clave
    const heroContent = document.querySelector('.hero-content');
    const donuts = document.querySelectorAll('.donut-item');

    /**
     * EFECTO ENTRADA:
     * Añadimos una clase 'visible' tras un pequeño delay
     */
    setTimeout(() => {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 300);

    /**
     * EFECTO PARALLAX MOUSE (Opcional - Estilo Profesional):
     * Los donuts reaccionan levemente al movimiento del ratón
     */
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        donuts.forEach((donut, index) => {
            // Cada donut se mueve a una velocidad distinta según su índice
            const speed = (index + 1) * 20;
            const x = (window.innerWidth - mouseX * speed) / 100;
            const y = (window.innerHeight - mouseY * speed) / 100;

            donut.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    console.log('Hero Section: Animaciones cargadas correctamente.');
});