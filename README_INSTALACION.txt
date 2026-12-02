STUPIDFY 5.4 — PUBLICAR EN GITHUB PAGES

1) Descomprime este paquete.
2) En GitHub crea un repositorio nuevo (por ejemplo stupidfy).
3) Sube TODOS los archivos y carpetas que contiene este paquete. No cambies la estructura.
4) Asegúrate de que index.html está en la raíz del repositorio.
5) En Settings > Pages, selecciona Deploy from a branch, Branch: main, Folder: /(root), Save.
6) Espera a que GitHub publique y abre el enlace https://TUUSUARIO.github.io/stupidfy/ en Safari.
7) En iPhone: Safari > Compartir > Añadir a pantalla de inicio > Añadir.

NOTAS
- GitHub Pages publica contenido estático; no es una conversión automática. Esta copia incluye manifest, iconos y service worker PWA.
- La caché permite abrir la carcasa de la app sin conexión después de haberla cargado online. Fuentes musicales externas requieren conexión y pueden limitar la reproducción.
- En iPhone, la instalación se realiza desde Safari usando Añadir a pantalla de inicio.
- Mantén exportaciones de seguridad desde STUPIDFY; los datos guardados en el navegador no se sincronizan entre dispositivos.

NOVEDAD 5.4 — REPRODUCCIÓN CON PANTALLA BLOQUEADA
Se ha reforzado la integración con los controles multimedia del iPhone (pantalla bloqueada/auriculares),
la identificación del audio en segundo plano y los atributos de reproducción nativa de iOS.
IMPORTANTE: la reproducción en segundo plano depende también del tipo de fuente. Los archivos locales,
streams de audio y podcasts servidos como audio HTML5 son los compatibles. Los vídeos reproducidos
mediante el reproductor incrustado de YouTube pueden detenerse al bloquear el iPhone por limitaciones
de iOS/YouTube; una página web no puede saltarse esa restricción.
Tras actualizar GitHub Pages, cierra la app instalada y vuelve a abrirla con conexión para que cargue
la nueva versión. Si no se actualiza, elimina el acceso directo de inicio y añádelo de nuevo.
