// simulador.js: Lógica exclusiva del formulario
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-ovni');
    if (!form) return; // Protege de errores si no estamos en simulador.html

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // 1. Captura
        const nombre = document.getElementById('nombre').value;
        const ptsVideo = document.getElementById('video').checked ? 3 : 0;
        const ptsRadar = document.getElementById('radar').checked ? 4 : 0;
        const total = ptsVideo + ptsRadar;

        // 2. Validación simple
        if(nombre === "") {
            alert("El campo Nombre es obligatorio.");
            return;
        }

        // 3. Resultado dinámico
        const resDiv = document.getElementById('resultado');
        let clase = total >= 7 ? "Fuerte" : "Débil";
        
        resDiv.innerHTML = `
            <div style="background: #0d1117; padding: 15px; border-radius: 5px;">
                <p>Reporte: <strong>${nombre}</strong></p>
                <p>Puntaje: ${total}</p>
                <p>Clasificación: <span style="color: ${total >= 7 ? 'red' : 'green'}">${clase}</span></p>
            </div>
        `;
    });
});