# Vedado Pilates — Landing Page

Página de aterrizaje lista para publicar, basada en el flyer "Soy profesora de
Pilates" (clases de 40 minutos, Nuevo Vedado, La Habana, fines de semana a las
10:00 AM, contacto por WhatsApp 52580793).

## Contenido del paquete

```
index.html       → estructura de la página
css/styles.css   → estilos (colores, tipografía, layout, animaciones)
js/script.js     → animaciones de aparición y el "compás de respiración"
```

No hay dependencias externas que instalar: solo HTML, CSS y JavaScript
puros (las únicas conexiones externas son las tipografías de Google Fonts,
cargadas vía `<link>` en el `<head>`).

## Cómo personalizar

- **Número de WhatsApp / texto de los botones**: busca `wa.me/5352580793`
  en `index.html` y reemplázalo si cambia el número. El `53` es el código
  de país de Cuba.
- **Horario y lugar**: dentro de la sección `<section class="schedule" id="horario">`,
  edita los valores dentro de cada `<li>` (Lugar, Días, Hora, Duración).
- **Precio**: la sección "Precio bastante económico / A consultar al privado"
  está en el mismo bloque, dentro de `.ticket__side`.
- **Colores**: todos los colores están centralizados como variables al
  principio de `css/styles.css`, dentro de `:root`. Cambia `--sage`,
  `--clay`, `--cream`, etc. para ajustar la paleta.
- **Textos**: todo el copy está directamente en `index.html`, en español,
  listo para editar.

## Cómo publicarla en internet

Cualquiera de estas opciones funciona porque el sitio es 100% estático:

### Opción 1 — Netlify (arrastrar y soltar)
1. Entra a https://app.netlify.com/drop
2. Arrastra la carpeta completa del proyecto (o el .zip descomprimido)
   a la página.
3. Netlify te dará una URL pública en segundos.

### Opción 2 — GitHub Pages
1. Crea un repositorio nuevo en GitHub y sube todos los archivos
   (`index.html`, `css/`, `js/`).
2. Ve a *Settings → Pages*, selecciona la rama principal y la carpeta raíz.
3. GitHub te dará una URL del tipo `https://tuusuario.github.io/turepo/`.

### Opción 3 — Vercel
1. Entra a https://vercel.com/new
2. Sube la carpeta del proyecto (o conéctala desde GitHub).
3. Despliega; Vercel detecta automáticamente que es un sitio estático.

### Opción 4 — Hosting tradicional (cPanel, etc.)
Sube `index.html`, la carpeta `css/` y la carpeta `js/` a la carpeta
`public_html` (o equivalente) de tu hosting vía FTP/SFTP. Asegúrate de
mantener la misma estructura de carpetas.

## Notas técnicas

- Totalmente responsive (móvil, tablet, escritorio).
- Respeta `prefers-reduced-motion` para usuarios sensibles al movimiento.
- Todos los iconos son SVG dibujados a mano, sin librerías externas.
- Los botones de "Reservar" y "WhatsApp" abren un chat directo con el
  número 52580793 y un mensaje pre-escrito.
