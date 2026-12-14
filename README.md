# Asistencia de alumnos

Sistema web para tomar asistencia. Los alumnos **escanean un QR** que proyectás en clase (cambia cada minuto) y marcan su presente desde el celular, y vos ves todo al instante en el **panel docente**, con estadísticas de quién faltó más y quién menos.

- **Páginas (GitHub Pages):** `index.html` para alumnos y `docente.html` para el panel docente con clave.
- **Datos (Google Sheet + Apps Script):** todo queda guardado en una planilla de tu Google Drive.

Es todo gratis y no necesitás servidor propio.

```
asistencia-web/
├── index.html          Página de los alumnos
├── docente.html        Panel docente (clave)
├── estilos.css         Estilos compartidos
├── api.js              Comunicación con el servidor
├── qr.js               Generador de códigos QR (funciona sin internet)
├── config.js           ← acá va la URL de tu Apps Script
└── apps-script/
    └── Codigo.gs       Servidor (se pega en Apps Script, no se usa desde GitHub)
```

---

## 1. Crear la base de datos y el servidor (Google)

1. Entrá a [sheets.new](https://sheets.new) y creá una planilla vacía. Ponele de nombre, por ejemplo, **Asistencia**.
2. En la planilla: **Extensiones → Apps Script**.
3. Borrá lo que aparece y pegá todo el contenido de `apps-script/Codigo.gs`.
4. En la línea `const CLAVE_DOCENTE = 'cambiá-esta-clave';` poné **tu propia clave**. Es la que vas a usar para entrar al panel docente.
5. Guardá con el ícono del disquete.
6. Arriba, en el selector de funciones, elegí **preparar** y apretá **Ejecutar**.
   - Google te va a pedir permisos: **Revisar permisos**, elegí tu cuenta, después **Configuración avanzada → Ir a Asistencia (no seguro) → Permitir**. Es normal: el script es tuyo y solo usa esta planilla.
   - Al terminar, la planilla tiene 4 hojas: *Cursos, Alumnos, Asistencia, Codigos*.
7. **Implementar → Nueva implementación**:
   - Tipo: **Aplicación web** (ícono del engranaje).
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier persona**.
   - **Implementar** y copiá la **URL de la aplicación web**, que termina en `/exec`.

## 2. Configurar las páginas

Abrí `config.js` y pegá la URL:

```js
window.API_URL = 'https://script.google.com/macros/s/AKfy.../exec';
```

## 3. Publicar en GitHub Pages

1. Creá un repositorio nuevo en GitHub, por ejemplo `asistencia`. Tiene que ser **público** para usar Pages gratis.
2. Subí los archivos: **Add file → Upload files** y arrastrá todo el contenido de la carpeta.
   > La clave docente **no** queda en GitHub: solo está dentro del Apps Script. En el repo, `Codigo.gs` queda con la clave de ejemplo.
3. Andá a **Settings → Pages**. En *Build and deployment* elegí **Deploy from a branch**, rama `main`, carpeta `/ (root)` y **Save**.
4. En un minuto queda publicado en:
   - Alumnos: `https://TU-USUARIO.github.io/asistencia/`
   - Docente: `https://TU-USUARIO.github.io/asistencia/docente.html`

## 4. Uso en clase

1. Entrá al panel docente con tu clave y creá el curso.
2. Cargá los alumnos en **Alumnos y cursos**:
   - **Subir Excel o CSV:** el archivo .xlsx o .csv con la lista de inscriptos. Si la planilla tiene columnas *Apellido* y *Nombre* (o *Alumno*, *Apellido y nombre*), las detecta sola y saltea legajos, DNI y alumnos repetidos. Si la lista está en **Google Sheets**, usá *Archivo → Descargar → Microsoft Excel (.xlsx)*.
   - **Copiar y pegar:** seleccioná las columnas en Google Sheets o Excel, copialas y pegalas en el recuadro.
   - Siempre te muestra la lista antes de agregarla, para que la revises.
3. Al empezar la clase, en **Tomar asistencia**, apretá **Abrir registro**. Ahí elegís:
   - **Código del día:** viene propuesta una palabra; podés cambiarla.
   - **Presente hasta (min):** después de esos minutos, el alumno queda como **tarde**.
   - **Cierra a los (min):** después de esos minutos ya no se puede registrar nadie.
4. Apretá **Proyectar QR**: el QR ocupa toda la pantalla del proyector. Los alumnos lo escanean con la cámara del celular, eligen su nombre y tocan **Estoy presente**. El QR **cambia cada minuto**, así que una foto reenviada por WhatsApp no sirve.
5. Quien no pueda escanear entra al link de alumnos y escribe el **código del día**, que se muestra al lado del QR.
6. Tu lista se actualiza sola mientras se registran.
7. Al cerrar el registro, revisá la lista: podés corregir a mano (por ejemplo, una justificada) y apretá **Guardar**. Los que no se registraron quedan **ausentes**.
8. En **Estadísticas** tenés el ranking de los que más y menos faltaron, el % de cada alumno y quiénes están por debajo del mínimo para regularizar. También tenés la libreta completa y la asistencia de cada clase.

Para clases de otros días, o si falla internet, la asistencia se puede cargar a mano en cualquier fecha.

### Controles contra presentes "desde la casa"

- El QR cambia cada minuto y el código del día cambia en cada clase. El registro se cierra solo a los minutos que elijas.
- Si **un mismo celular** registra a más de un alumno, el panel te avisa con los nombres.
- No es infalible, pero desalienta bastante. La palabra final siempre la tenés vos al revisar y guardar.

## Cambiar algo del servidor más adelante

Si modificás `Codigo.gs` en Apps Script, entrá a **Implementar → Gestionar implementaciones → ✏️ Editar → Versión: Nueva versión → Implementar**. Así la URL sigue siendo la misma y no hay que tocar `config.js`. Si el cambio agrega columnas a las hojas, volvé a ejecutar **preparar** (no borra datos).

## Preguntas frecuentes

- **¿Dónde están los datos?** En tu Google Sheet. Podés abrirla, filtrarla o descargarla cuando quieras. No borres ni reordenes las columnas de la primera fila.
- **¿Los alumnos necesitan cuenta?** No. Solo el link.
- **¿Puedo tener varios cursos?** Sí. Se cambian desde el selector del panel y cada uno tiene su propio mínimo de asistencia.
- **Olvidé la clave.** Mirala o cambiala en la línea `CLAVE_DOCENTE` del Apps Script y volvé a implementar una nueva versión.
