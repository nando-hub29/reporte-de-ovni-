# reporte-de-ovni-
# Proyecto: Sistema de Clasificación y Biblioteca UAP

## Descripción del Proyecto
Este proyecto es una **Multi-Page Application (MPA)** desarrollada como entrega final para el examen recuperatorio de Programación Web I. La aplicación tiene como objetivo centralizar la gestión de reportes de fenómenos aéreos no identificados (UAP), permitiendo a los usuarios visualizar avistamientos, consultar metodología técnica y realizar una simulación de clasificación de evidencias.

## Estructura de la Arquitectura
El proyecto sigue una estructura semántica y modular:
- `index.html`: Landing Page informativa.
- `simulador.html`: Interfaz interactiva de cálculo (lógica DOM).
- `archivos.html`: Biblioteca de consulta de expedientes.
- `glosario.html` & `metodologias.html`: Documentación técnica.
- `contacto.html`: Formulario de reporte ciudadano.
- `404.html`: Página de manejo de errores personalizada.

## Tecnologías Implementadas
- **Frontend:** HTML5 (semántico), CSS3 (Flexbox/Grid para diseño responsivo).
- **Lógica:** JavaScript (ES6+), manipulación del DOM, eventos de formulario.
- **Arquitectura:** MPA con navegación consistente.

## Instrucciones de Instalación y Uso
1. Clonar el repositorio: `git clone [url-de-tu-repo]`
2. Abrir la carpeta `proyecto-recuperatorio-ovni` en tu editor (VS Code).
3. Utilizar la extensión **Live Server** para visualizar el sitio correctamente.
4. Asegurarse de que la estructura de carpetas (`css/`, `js/`, `img/`) se mantenga intacta para el correcto enlace de assets.

## Consideraciones Técnicas
- **Simulador:** El cálculo de confiabilidad se realiza íntegramente en `js/simulador.js` usando `event.preventDefault()` para evitar la recarga de página, garantizando una experiencia de usuario fluida.
- **Estilos:** Se ha implementado una paleta de colores profesional ("dark mode") orientada a archivos gubernamentales, unificada en `css/estilos.css`.

---
*Desarrollado por: [Tu Nombre]*
*Materia: Programación Web I - Recuperatorio 2026*
