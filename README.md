# AgencIApyme · Panel de gestión

Panel web para llevar una pequeña agencia de automatización con IA: citas, ingresos y gastos, cobros pendientes, clientes, impuestos y público objetivo. Todo sale de un único libro de Excel.

Es una **app web instalable (PWA)**: se puede añadir a la pantalla de inicio del iPhone o instalar en el ordenador, y funciona sin conexión.

> Proyecto de TFG. Los datos de ejemplo son inventados.

> [!WARNING]
> **Nunca publiques datos reales en GitHub Pages ni en ningún enlace público.** Esta web es pública: cualquiera puede ver todo lo que va dentro de `index.html`. Los datos de ejemplo se generan con `publicar-web.js`, que quita los nombres de los clientes, las notas y la lista de prospección, y comprueba que no quede ningún nombre del Excel. No subas nunca el Excel ni copias de los datos (`.xlsx`, `.json`, `.csv`): el `.gitignore` los deja fuera.

## Cómo se usa

1. Abre la web.
2. Pulsa **Cargar Excel** y elige tu libro (por ejemplo `PRUEBA.xlsx`).
3. El panel guarda los datos en ese dispositivo. No se envían a ningún servidor.

| Dónde | Qué pasa cuando cambias el Excel |
|---|---|
| Ordenador con Chrome o Edge | Eliges el archivo una vez y el panel lo vuelve a leer solo cada vez que lo guardas. |
| iPhone, Safari o Firefox | Vuelve a pulsar **Cargar otro Excel** después de cambiarlo. |

En el iPhone, guarda el Excel en iCloud Drive o en OneDrive para poder elegirlo desde la app Archivos.

## Instalarla como app

- **iPhone:** abre la web en Safari, toca Compartir y luego **Añadir a pantalla de inicio**.
- **Ordenador (Chrome o Edge):** toca el icono de instalar que aparece en la barra de direcciones.

## Qué hay en la carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa: diseño, cálculos y lectura del Excel. |
| `manifest.webmanifest` | Nombre, colores e iconos de la app instalada. |
| `sw.js` | Permite abrir la app sin conexión. |
| `icono-*.png`, `apple-touch-icon.png` | Iconos de la app. |
| `logo.png` | Logo de la cabecera. |

## Privacidad

- El Excel se lee en el propio navegador. Los datos se guardan solo en ese dispositivo y nunca se suben a GitHub ni a ningún servidor.
- Los datos de ejemplo que trae la web son inventados y anónimos: los clientes se llaman «Cliente de ejemplo 01», «02»…

## Tecnología

- HTML, CSS y JavaScript sin frameworks.
- [SheetJS](https://sheetjs.com/) para leer el Excel.
- Alojada en GitHub Pages.
