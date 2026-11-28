# Protocolo de aplicación

## 1. Propósito

Dar a cada familia una mirada clara y cálida de cómo vivió su hijo o hija el curso: actitud, fortalezas, retos, su mundo creativo y el siguiente paso de aprendizaje recomendado. Secundariamente, detectar a tiempo señales de malestar o patrones de aprendizaje que merezcan una conversación con un profesional.

**No es** una evaluación psicológica, no produce diagnósticos y no debe presentarse como tal.

## 2. Antes del curso

- **Consentimiento informado.** En la inscripción, el acudiente autoriza por escrito el tratamiento de datos del menor para esta evaluación pedagógica (en Colombia aplica la Ley 1581 de 2012 sobre protección de datos personales; los datos de menores requieren autorización de su representante legal). Valida el texto final con asesoría legal.
- **Asentimiento del niño.** Antes de responder, el tutor explica: «Esto no es un examen, no hay respuestas buenas ni malas; nos ayuda a conocerte para que el próximo curso sea mejor para ti».

## 3. Dos herramientas separadas

- **Enlace del estudiante** (`docs/index.html`, publicado con GitHub Pages): solo contiene las preguntas y los dibujos del estudiante. No incluye la observación del tutor, las rúbricas, los patrones de aprendizaje ni el informe, así que el estudiante no puede verlos aunque mire el código de la página.
- **Herramienta del tutor** (`tutor.html`): no se publica. Cada tutor la descarga del repositorio y la abre en su computador.
- Las respuestas viajan del estudiante al tutor por una carpeta privada de Google Drive (ver `apps-script/LEEME.md`) o, como respaldo, en un archivo que el estudiante envía al tutor.

## 4. Momentos de aplicación

| Momento | Quién | Qué | Tiempo |
|---|---|---|---|
| Al cierre de cada clase (1 a 6) | Tutor | Notas breves de observación; en la Clase 6 completa la pestaña 4 | 5 min por clase |
| Clase 6 | Estudiante | Abre el **enlace del estudiante**: datos, 35 frases con caritas, intereses y preguntas abiertas | 15 min |
| Clase 6 | Estudiante | 3 dibujos (y 1 opcional) en pantalla o en papel con foto; escribe qué dibujó; toca «Enviar a mi profe» | 15 a 20 min |
| Después de la clase | Tutor | Descarga el .json de Drive, lo importa en `tutor.html`, completa la rúbrica de dibujos, la pestaña 5 si aplica y el mensaje para la familia | 10 min por estudiante |
| Antes de entregar | Coordinación | Revisa los informes con alertas o patrones | — |

Momentos clave para observar, según el guion del curso:

- **Clase 3 · Lava y respawn:** tolerancia a la frustración y perseverancia.
- **Clase 4 · Monedas y puntaje:** iniciativa, ideas extra, motivación.
- **Clase 6 · Sonido y Build & Run:** sensibilidad auditiva, orgullo al mostrar su juego, manejo de la exposición ante el grupo.
- **Check-in «Tripulación lista» de cada clase:** participación y estado de ánimo al llegar.

En clase virtual, el tutor comparte el enlace del estudiante por el chat. Para estudiantes que aún no leen con fluidez, el tutor lee las frases en voz alta sin sugerir respuestas, o se pide a un adulto en casa que lea sin opinar.

Como el tutor no está al lado del estudiante, es el propio estudiante quien escribe lo que dibujó. Si su relato es muy corto, el tutor puede preguntarle por el dibujo en la clase siguiente o en una llamada breve.

## 5. Cómo se calcula el informe

- Seis dimensiones: confianza en sí mismo, perseverancia, manejo de emociones, trabajo en equipo, motivación y atención.
- Cada dimensión combina el autorreporte (40 %) y la observación del tutor (60 %). Los dibujos ajustan como máximo ±0,25 en una escala de 1 a 4.
- Semáforo por dimensión: Verde ≥ 70, Amarillo 50 a 69, Naranja < 50 (sobre 100).
- El semáforo general toma el color más exigente entre el promedio, las alertas de bienestar y cualquier dimensión por debajo de 35.
- Detalle completo en `banco-de-items.md`.

El tutor puede editar cualquier texto del informe y cambiar el curso recomendado. **Su criterio profesional prevalece sobre el cálculo.**

## 6. Los dibujos

Se usan para tres cosas: conocer el mundo creativo del niño, abrir una conversación y mostrar a la familia algo hecho por su hijo o hija. La rúbrica es **descriptiva** (qué se ve), no interpretativa. Un solo rasgo del dibujo (una figura pequeña, un color oscuro) **no significa nada por sí solo**. Lo que el niño cuenta de su dibujo vale más que cualquier lectura que hagamos de él.

## 7. Ruta de bienestar (alertas de la Misión 2)

Si el estudiante marca «Bastante» o «¡Muy como yo!» en tristeza, acoso o preocupación, o «Nada como yo» / «Un poquito» en tener con quién hablar:

1. El tutor informa a coordinación ese mismo día. No interroga al niño ni promete guardar secretos.
2. Coordinación decide si llama a la familia antes de entregar el informe.
3. Solo con aprobación de coordinación se activa el párrafo de bienestar en el informe.
4. **Si hay cualquier señal de riesgo para la integridad del niño** (menciona hacerse daño, maltrato, abuso), no se espera al informe: se contacta de inmediato a la familia y, si corresponde, a las autoridades de protección de la niñez (en Colombia, ICBF: línea 141).

## 8. Patrones de aprendizaje (posible neurodivergencia)

- Se registran solo conductas **repetidas, en al menos 3 clases y en comparación con el resto del grupo**.
- El informe los menciona únicamente si: (a) superan el umbral, (b) el tutor confirma 3 o más clases y (c) coordinación lo revisó.
- El lenguaje nunca nombra diagnósticos (TDAH, TEA, dislexia, etc.). Describe la forma de aprender del niño, resalta sus talentos y sugiere conversar con un profesional: psicólogo infantil, neuropsicólogo, neuropediatra, terapeuta ocupacional, fonoaudiólogo o psicopedagogo, según el área.
- Lo ideal es entregar este informe **en una reunión** (presencial o virtual), no solo por correo, para poder resolver dudas y acompañar a la familia.

## 9. Entrega a la familia

1. Empieza por las fortalezas y por los dibujos.
2. Lee juntos el semáforo: «amarillo» y «naranja» significan acompañar, no fallar.
3. Comparte las recomendaciones para casa y el curso sugerido.
4. Si hay observación sobre patrones o bienestar, deja espacio para preguntas y ofrece seguimiento.

## 10. Datos y privacidad

- La herramienta del tutor no envía nada a internet; todo queda en el navegador de su equipo.
- La página del estudiante solo envía sus respuestas a la carpeta privada de Drive de Nuvika, y al enviarlas borra la copia del navegador.
- Exporta cada evaluación a `.json` y guárdala en una carpeta con acceso restringido. Borra los registros del equipo al terminar el ciclo.
- Nunca subas exportaciones al repositorio ni las compartas por grupos de mensajería.
