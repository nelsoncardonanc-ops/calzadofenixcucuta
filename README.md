# Zapatería Isabel9 2026

Este proyecto es una página web estática para `Calzado Fenix`.

## Estructura principal

- `index.html` — la página principal.
- `style.css` — estilos adicionales si se necesitan.
- `image/` — carpeta con imágenes usadas en la página.
- `photos/` — carpeta creada para almacenar fotos.
- `NOTA_PROYECTO.md` — recordatorio del proyecto.

## Publicación

La página se puede publicar directamente como sitio estático.

Opciones recomendadas:

1. **GitHub Pages**
   - Crea un repositorio en GitHub.
   - Sube todos los archivos y carpetas del proyecto.
   - Activa GitHub Pages desde los settings del repositorio.

2. **Netlify**
   - Arrastra y suelta la carpeta del proyecto en Netlify.
   - O conecta un repositorio de GitHub / GitLab.

3. **Vercel**
   - Conecta un repositorio y despliega como sitio estático.

## Importante

- No necesitas instalar `npm` para publicar esta página.
- Solo necesitas `npm`/Node si deseas agregar herramientas de desarrollo o scripts adicionales.
- Asegúrate de que las imágenes estén en la carpeta `image/` y los caminos en `index.html` coincidan.

## Uso local

Abre `index.html` directamente en tu navegador o usa un servidor local simple si prefieres:

```bash
# En Windows con Python 3
python -m http.server 8000
```

Luego abre `http://localhost:8000`.

## Notas finales

- El sitio ya usa Tailwind y Font Awesome desde CDN, por lo que no requiere dependencias locales.
- Si quieres, te ayudo a preparar el proyecto para GitHub Pages o Netlify en los próximos pasos.
