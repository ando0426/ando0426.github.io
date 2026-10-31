# Anderson Restrepo Jaramillo — Portafolio

Application Support Engineer · Oracle & SQL · AWS · ITIL

**Sitio:** https://ando0426.github.io

Portafolio personal con experiencia, proyectos y hoja de vida descargable en español e inglés.
HTML, CSS y JavaScript sin frameworks, publicado con GitHub Pages.

## Proyectos destacados

| Proyecto | Qué es | Enlace |
|---|---|---|
| MAS Abogados | Sitio corporativo bilingüe para una firma jurídica de Medellín (SEO local, GA4, WhatsApp, migración de hosting y correo) | [masabogados.com.co](https://masabogados.com.co) |
| Control de Horas | App web móvil que calcula pago por horas con recargos según la ley colombiana (GitHub Pages + Apps Script + Google Sheets) | [App](https://ando0426.github.io/Control-horas/) · [Código](https://github.com/ando0426/Control-horas) |
| Guido IA | Bot de Telegram (Python + Oracle) para que funcionarios consulten medidas cautelares y descarguen resoluciones, oficios y certificados en PDF | Herramienta interna |

## Estructura

```
index.html                 Página principal (ES/EN)
assets/css/styles.css      Estilos (modo claro y oscuro)
assets/js/main.js          Cambio de idioma y tema
assets/img/                Capturas de los proyectos y favicon
cv/cv-es.html, cv-en.html  Fuente de la hoja de vida (editable)
cv/*.pdf                   Hoja de vida en PDF
```

## Cómo publicarlo (Símbolo del sistema, cmd)

1. En GitHub cree un repositorio **público** llamado exactamente `ando0426.github.io`
   (así la página queda en `https://ando0426.github.io`, sin nada más en la dirección).
2. Abra **cmd** dentro de esta carpeta y ejecute:

```bat
git init
git add .
git commit -m "Portafolio inicial"
git branch -M main
git remote add origin https://github.com/ando0426/ando0426.github.io.git
git push -u origin main
```

3. En el repositorio vaya a **Settings › Pages**, elija la rama `main` y la carpeta `/ (root)`, y presione **Save**.
4. En uno o dos minutos la página estará en línea.

## Cómo actualizar la hoja de vida

1. Edite `cv/cv-es.html` y `cv/cv-en.html` (son texto normal).
2. Ábralos en Chrome, presione `Ctrl + P` › **Guardar como PDF** (tamaño Carta, márgenes predeterminados, sin encabezados).
3. Guarde el PDF con el mismo nombre dentro de `cv/` y suba el cambio:

```bat
git add .
git commit -m "Actualizo hoja de vida"
git push
```
