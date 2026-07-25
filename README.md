# Branding SimCodec

Un portal web interactivo y de alto rendimiento diseñado para exponer la identidad visual oficial de **SimCodec**. Este proyecto actúa como una fuente única de verdad (Single Source of Truth) para desarrolladores, diseñadores y colaboradores que necesiten recursos gráficos de la marca.

## Características

- **Catálogo Exhaustivo de Logos:** Presenta 25 variantes de logotipos (isotipos, logotipos, fondos oscuros, claros, versiones en acento) con enlaces directos para descarga en alta calidad.
- **Paleta de Colores Dinámica:** Los colores corporativos (Viridian, Esmerald, Indigo Dye, Safety Orange, Platinium y Black) expuestos en tarjetas interactivas que permiten copiar el código HEX al portapapeles con un solo clic.
- **Sistema Tipográfico:** Exhibición de la jerarquía tipográfica utilizando **Jersey 25** para el display (brindando un toque audaz y digital) y **Montserrat** para máxima legibilidad corporativa.
- **Micro-interacciones:** Animaciones CSS fluidas, transiciones de `scale` ajustadas para dar una sensación de software *premium* y de alta velocidad.
- **Zero Dependencies:** Desarrollado íntegramente con HTML semántico, CSS puro (Variables Globales, CSS Grid, Flexbox) y Vanilla JavaScript (utilizando `IntersectionObserver`).

## Tecnologías

- **HTML5:** Estructura semántica, accesible y de alta jerarquía.
- **CSS3:** Sistema de diseño propio (Design System) basado en variables `:root` para consistencia visual, animaciones ricas y diseño completamente responsivo.
- **JavaScript (ES6):** Interacciones de interfaz mínimas y API del portapapeles.

## Instalación y Uso

Dado que el proyecto no requiere compiladores ni frameworks, no es necesario ejecutar `npm install`.

1. Clona el repositorio:
   ```bash
   git clone https://github.com/PABLOCESAR2412/Branding-SimCodec.git
   ```
2. Abre el archivo `index.html` en cualquier navegador moderno.

## Estructura del Proyecto

- `index.html`: Arquitectura principal del portal.
- `style.css`: Hojas de estilo y motor de diseño de la marca.
- `script.js`: Lógica de animaciones y copiado de elementos.
- `assets/logos/`: Carpeta que aloja todas las variantes de los logos en PNG, organizadas por contexto de uso.
- `PRODUCT.md` / `DESIGN.md`: Documentos de definición de identidad y directrices.

## Mantenimiento

Para actualizar los colores o tipografías base, basta con modificar los valores en el bloque `:root` de `style.css`.
Para añadir nuevos logos, inclúyelos en el directorio `assets/logos/` y enlaza el archivo correspondiente dentro del grid de HTML en `index.html`.

---
*Diseñado bajo los más altos estándares de precisión y velocidad para la marca SimCodec.*
