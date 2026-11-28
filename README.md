# Bitácora socioemocional del constructor · Nuvika

Evaluación psicosocial de cierre para el curso **Parkour 3D en Unity** (Vacaciones con Unity, Nivel 1).
Produce un **informe para acudientes** con:

- Indicador socioemocional tipo semáforo (Verde / Amarillo / Naranja)
- Perfil de actitud del estudiante («Constructor persistente», «Explorador curioso», etc.)
- Fortalezas y aspectos para seguir creciendo, con recomendaciones para casa
- Los dibujos del estudiante con su propio relato
- Logros técnicos en Unity por clase
- Curso recomendado del catálogo Nuvika (Unity N2, Roblox, Minecraft, Code.org, Python, IA, Ciberseguridad)
- Cuando corresponde, y solo tras revisión con coordinación: una observación cuidadosa sobre patrones de aprendizaje (posible neurodivergencia) y sobre bienestar

## Cómo usarlo

1. Abre `index.html` en Chrome o Edge (funciona sin internet; no necesita servidor).
2. Pestaña **1 · Datos**: registra al estudiante.
3. Pulsa **Entregar al estudiante**: se ocultan las partes del tutor. El estudiante responde **2 · Mis respuestas** y hace **3 · Mis dibujos**.
4. El tutor completa **4 · Observación**, la rúbrica de cada dibujo y, si aplica, **5 · Patrones de aprendizaje**.
5. En **6 · Informe**: revisa el panel del tutor, edita cualquier párrafo haciendo clic sobre él y usa **Imprimir o guardar PDF**.

Los datos se guardan solo en el navegador del equipo (localStorage). Usa **Exportar estudiante (.json)** para respaldar o pasar una evaluación a otro equipo, y **Resumen del grupo (.csv)** para coordinación.

## Estructura

```
index.html                 La aplicación completa (un solo archivo)
docs/protocolo.md          Cómo aplicar, ética, consentimiento y ruta de bienestar
docs/banco-de-items.md     Todos los ítems, escalas y la lógica de puntuación
datos/                     Carpeta local para exportaciones (.json/.csv); ignorada por git
```

## Importante

Esta herramienta es **pedagógica**, no clínica. No diagnostica ni reemplaza a un psicólogo, neuropediatra u otro profesional. Lee `docs/protocolo.md` antes de aplicarla.

**Nunca subas al repositorio exportaciones con datos de estudiantes.** La carpeta `datos/` y los archivos `.json`/`.csv` de exportación están en `.gitignore`.
