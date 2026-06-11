// utils.js: Herramientas extra
(function() {
    // Inserta automáticamente el año actual en el footer
    const footerYear = document.querySelector('footer');
    if(footerYear) {
        const year = new Date().getFullYear();
        footerYear.innerHTML = `<p>&copy; ${year} - Departamento de Análisis UAP</p>`;
    }

    // Efecto simple de consola al cargar
    console.log("Componentes auxiliares cargados correctamente.");
})()