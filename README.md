# Evaluación psicosocial · Clase demo Nuvika

Evaluación para la **clase demo de Parkour 3D en Unity** (guion de la Clase 1, *Bienvenidos a Nuvika y construcción del mundo*). Después de la demo, la familia recibe un informe en PDF con la actitud del estudiante, sus logros, sus dibujos y el curso que le recomendamos. Las clases posteriores tendrán su propia versión.

| | Para quién | Dónde | Qué contiene |
|---|---|---|---|
| **Enlace del estudiante** | Estudiante | `docs/index.html` → https://nuvikaedutech.github.io/evaluacion-psicosocial/ | Bitácora guiada por Cuny en 5 pasos: datos, 12 frases sobre la clase, bienestar, intereses, 2 dibujos (+1 opcional) y «Enviar a mi profe» |
| **Herramienta del tutor** | Tutor y coordinación | `tutor.html` (no se publica) | Importar bitácoras, observación por momentos del guion, logros de la demo, señales, alertas de bienestar e informe PDF |

Las bitácoras llegan a la carpeta privada de Drive *Evaluaciones psicosociales – respuestas (privado)* mediante el script de `apps-script/`.

## Flujo de cada demo

1. Durante la demo, el tutor observa los momentos clave del guion.
2. Al cerrar (o en casa ese día) el estudiante abre el enlace, responde, dibuja y toca **Enviar a mi profe**.
3. El tutor descarga el `.json` de Drive y lo importa en `tutor.html` → **1 · Datos → Importar bitácoras del estudiante**.
4. Completa **4 · Observación** (y **5 · Señales** solo si algo fue muy notorio), revisa **6 · Informe** y lo guarda en PDF (activar «Gráficos de fondo»).

## Estructura

```
docs/index.html            Página del estudiante (lo único que publica GitHub Pages)
docs/img/                  Logo y mascotas (Cuny, Lila, Mielita, Xotchil)
src/tutor.html             Código fuente de la herramienta del tutor
tutor.html                 Herramienta del tutor generada, con las imágenes incrustadas
apps-script/               Receptor de bitácoras en Google Drive
guias/protocolo.md         Cómo aplicar en la demo, bienestar, entrega y datos
guias/banco-de-items.md    Ítems, escalas y puntuación (generado)
scripts/                   construir-tutor.py y generar-banco.js
```

## Para editar

- **Herramienta del tutor:** edita `src/tutor.html` y ejecuta `python3 scripts/construir-tutor.py`, que genera `tutor.html`.
- **Una frase del estudiante:** cámbiala en `docs/index.html` **y** en `src/tutor.html`, con el mismo código de ítem. Después regenera el banco: `node scripts/generar-banco.js src/tutor.html guias/banco-de-items.md`.
- **GitHub Pages:** Settings → Pages → rama `main`, carpeta `/docs`.

## Importante

Herramienta pedagógica, no clínica: no diagnostica ni reemplaza a un profesional de la salud. El informe de una demo es **preliminar**. Lee `guias/protocolo.md` antes de usarla. **Nunca subas al repositorio bitácoras ni informes de estudiantes.**
