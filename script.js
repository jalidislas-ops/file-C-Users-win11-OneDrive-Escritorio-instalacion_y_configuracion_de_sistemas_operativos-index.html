// Script para manejar el efecto acordeón
document.querySelectorAll('.acordeon-btn').forEach(button => {
    button.addEventListener('click', () => {
        const acordeonContenido = button.nextElementSibling;
        acordeonContenido.style.display = acordeonContenido.style.display === "block" ? "none" : "block";
    });
});