# Bitácora socioemocional del constructor · Nuvika

Evaluación psicosocial de cierre para el curso **Parkour 3D en Unity** (Vacaciones con Unity, Nivel 1). Tiene **dos herramientas separadas**:

| | Para quién | Dónde | Qué contiene |
|---|---|---|---|
| **Enlace del estudiante** | Estudiante | `docs/index.html`, publicado con GitHub Pages | Datos básicos, 35 frases con caritas, intereses, preguntas abiertas, 3 dibujos (y 1 opcional) y el botón «Enviar a mi profe» |
| **Herramienta del tutor** | Tutor y coordinación | `tutor.html`, **no se publica** | Observación por clase, rúbrica de dibujos, patrones de aprendizaje, alertas de bienestar e informe para acudientes |

El estudiante nunca ve las partes del tutor: no están en el código de su página.

## El informe para acudientes incluye

- Indicador socioemocional tipo semáforo (Verde / Amarillo / Naranja) y un perfil del estudiante («Constructor persistente», «Explorador curioso», etc.)
- Fortalezas y aspectos para seguir creciendo, con recomendaciones para la casa
- Los dibujos del estudiante con su propio relato
- Logros técnicos en Unity por clase
- Curso recomendado del catálogo Nuvika (Unity N2, Roblox, Minecraft, Code.org, Python, IA, Ciberseguridad)
- Solo tras revisión con coordinación: una observación cuidadosa sobre patrones de aprendizaje (posible neurodivergencia) y sobre bienestar

## Puesta en marcha (una vez)

1. **Página del estudiante:** en GitHub, ve a **Settings → Pages** → *Deploy from a branch* → rama `main`, carpeta **`/docs`** → **Save**. El enlace queda en `https://nuvikaedutech.github.io/evaluacion-psicosocial/`.
2. **Recepción en Drive (recomendado):** sigue `apps-script/LEEME.md` para que los envíos lleguen a una carpeta privada de Drive. Sin este paso, el estudiante descarga un archivo y se lo envía al tutor por WhatsApp o correo.
3. **Herramienta del tutor:** cada tutor descarga `tutor.html` (botón *Raw* → guardar, o *Code → Download ZIP*) y la abre en Chrome o Edge. Funciona sin internet.

## Flujo de cada curso

1. Clase 6: el tutor comparte el enlace del estudiante. El estudiante responde, dibuja y toca **Enviar a mi profe**.
2. El tutor descarga los `.json` de la carpeta de Drive y los importa en `tutor.html` (**1 · Datos → Importar respuestas del estudiante**; acepta varios archivos a la vez y los combina por nombre).
3. El tutor completa su observación, la rúbrica de los dibujos y, si aplica, los patrones de aprendizaje.
4. Revisa el informe, edita lo que quiera y lo imprime o guarda en PDF.

## Estructura

```
docs/index.html            Página del estudiante (lo único que publica GitHub Pages)
tutor.html                 Herramienta del tutor (no publicada)
apps-script/               Script de Google para recibir los envíos en Drive
guias/protocolo.md         Cómo aplicar, ética, consentimiento y ruta de bienestar
guias/banco-de-items.md    Ítems, escalas y lógica de puntuación (generado desde tutor.html)
scripts/generar-banco.js   Regenera el banco de ítems
datos/                     Carpeta local para exportaciones; ignorada por git
```

Si cambias una frase del estudiante, cámbiala en **ambos** archivos (`docs/index.html` y `tutor.html`) con el mismo código de ítem.

## Importante

Herramienta **pedagógica**, no clínica: no diagnostica ni reemplaza a un profesional de la salud. Lee `guias/protocolo.md` antes de aplicarla. **Nunca subas al repositorio respuestas de estudiantes.**
