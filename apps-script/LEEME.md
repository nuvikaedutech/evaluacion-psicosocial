# Recibir las bitácoras en Google Drive (una sola vez, unos 10 minutos)

Con esto, cuando un estudiante toca **Enviar a mi profe**, sus respuestas y dibujos quedan guardados en una carpeta privada de Drive de Nuvika y en una hoja de registro. Si no lo configuras, la página igual funciona: el estudiante descarga un archivo y se lo envía al tutor.

## Pasos

1. **Carpeta.** En Google Drive (cuenta de Nuvika) crea una carpeta privada, por ejemplo *Evaluaciones psicosociales – respuestas*. Compártela solo con coordinación y tutores. Ábrela y copia su ID: es el texto que va después de `/folders/` en la dirección.
2. **Script.** Entra a https://script.google.com → **Nuevo proyecto**. Borra lo que aparece y pega todo el contenido de `Code.gs`. En la línea `FOLDER_ID` pega el ID de la carpeta. Guarda con el nombre *Receptor bitácoras Nuvika*.
3. **Publicar.** Toca **Implementar → Nueva implementación** → tipo **Aplicación web**.
   - *Ejecutar como:* **Yo** (la cuenta de Nuvika)
   - *Quién tiene acceso:* **Cualquier persona**
   Toca **Implementar** y acepta los permisos (Google mostrará una advertencia de «app no verificada»: es tu propio script; toca *Configuración avanzada → Ir a…*).
4. **Copiar la URL** de la aplicación web (termina en `/exec`).
5. **Conectar la página.** En el repositorio abre `docs/index.html`, busca la línea `const ENDPOINT='';` y pega la URL entre las comillas:
   `const ENDPOINT='https://script.google.com/macros/s/XXXX/exec';`
   Guarda (commit). En un par de minutos GitHub Pages se actualiza.
6. **Probar.** Abre el enlace del estudiante, llena una prueba con un nombre ficticio y envíala. Debe aparecer un archivo `.json` en la carpeta y una fila en *Registro de evaluaciones*.

## Cómo lo usa el tutor

1. En la carpeta de Drive, descarga el `.json` de su estudiante (las filas con alertas de bienestar aparecen resaltadas).
2. Abre `tutor.html` → pestaña **1 · Datos** → **Importar bitácoras del estudiante (.json)**. Las respuestas y dibujos del estudiante se unen a la observación del tutor (si ya existe un estudiante con el mismo nombre, se combinan).
3. Completa la observación, la rúbrica de los dibujos y genera el informe.

## Seguridad

- «Cualquier persona» solo significa que la página puede **enviar** datos al script; nadie puede leer la carpeta sin permiso de Drive.
- El script rechaza envíos que no tengan el formato de la bitácora o pesen más de 8 MB.
- Si algún día recibes envíos basura, crea una nueva implementación (cambia la URL) y actualiza `ENDPOINT`.
