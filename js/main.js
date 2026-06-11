// main.js: Lógica global del sitio
document.addEventListener('DOMContentLoaded', () => {
    console.log("Sistema de Desclasificación UAP - Inicializado");
    
    // Resaltar el enlace activo en el menú (Opcional pero pro)
    const links = document.querySelectorAll('nav a');
    const path = window.location.pathname;
    
    links.forEach(link => {
        if(path.includes(link.getAttribute('href'))) {
            link.style.borderBottom = "2px solid #58a6ff";
        }
    });
});