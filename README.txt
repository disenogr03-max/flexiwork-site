INSTRUCCIONES - FlexiWork sitio listo para publicar
Contenido del paquete:
- index.html
- style.css
- script.js
- assets/logo-flexiwork.svg

PASOS PARA PUBLICAR EN GITHUB PAGES:
1. Descarga y descomprime el ZIP.
2. Crea un repositorio en GitHub (público).
3. Sube los archivos al repositorio. Asegúrate de que 'index.html' esté en la raíz.
4. En repo -> Settings -> Pages -> Source: main branch, / (root). Guarda.
5. En unos minutos tu sitio estará en: https://tu-usuario.github.io/tu-repo/

PASOS PARA PUBLICAR EN NETLIFY:
1. Regístrate en Netlify.
2. En 'Sites' -> 'New site from Git' -> conecta tu repo.
3. Selecciona la rama principal y despliega. O simplemente arrastra la carpeta en 'Deploy a site' -> 'Drag & drop your site output folder' (ZIP).
4. Netlify te dará una URL pública.

CÓMO CONECTAR AL FORMULARIO DE GOOGLE (IMPORTANTE):
- Reemplaza en index.html todos los textos "REPLACE_WITH_GOOGLE_FORM_URL" por el enlace de tu Google Form (obtenido cuando crees o publiques el form).
- Puedes obtener el enlace de respuesta en Google Forms: Abrir formulario -> Enviar -> Icono de enlace -> Copiar.
- Si prefieres embeber el formulario dentro de tu sitio, usa el iframe que Google Forms provee en 'Enviar' -> icono "<>" (Insertar HTML) y pega el iframe en la sección que quieras (ejemplo: crea una nueva página postula.html y pega el iframe).

SOBRE EL FORMULARIO:
- Recomiendo usar el script de Google Apps Script que generé anteriormente para crear el Google Form automáticamente.
- Una vez tengas la URL del Form, sustituye el placeholder en index.html y el botón "Postúlate ahora" abrirá el formulario.

¿Quieres que suba el ZIP a un enlace de descarga directa para que lo descargues ahora?