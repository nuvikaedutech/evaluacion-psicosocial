const fs=require('fs');const s=fs.readFileSync(process.argv[2],'utf8');
const block=s.split(/\/\* =+ BANCO DE ÍTEMS[^*]*\*\//)[1].split('/* ======================= ESTADO')[0];
const {DIMS,KID,WB,COURSES,DRAW,DOBS,TUT,TEC,LOG,PAT,KSC,TSC,ESC,PSC,ISC}=new Function(block+';return {DIMS,KID,WB,COURSES,DRAW,DOBS,TUT,TEC,LOG,PAT,KSC,TSC,ESC,PSC,ISC}')();
const dn=id=>DIMS.find(d=>d.id===id).n;let o=[];
o.push('# Banco de ítems y puntuación\n\n_Versión **clase demo** (Parkour 3D en Unity, Clase 1). Generado automáticamente a partir de `src/tutor.html`. Si cambias los ítems en el código, vuelve a generar este archivo con `node scripts/generar-banco.js src/tutor.html guias/banco-de-items.md`._\n');
o.push('## Dimensiones\n\n| Código | Dimensión | Perfil cuando es la más alta |\n|---|---|---|');DIMS.forEach(d=>o.push(`| ${d.id} | ${d.n} | ${d.prof[0]} |`));
o.push(`\n## A. Autorreporte del estudiante (Misión 1)\n\nEscala: ${KSC.map((l,i)=>`${i+1} = ${l}`).join(' · ')}. Los ítems marcados (R) se invierten (5 − respuesta).\n\n| # | Dimensión | Frase |\n|---|---|---|`);
KID.forEach(k=>o.push(`| ${k.id} | ${dn(k.d)} | ${k.t}${k.r?' (R)':''} |`));
o.push(`\n## B. Bienestar (Misión 2) · no puntúa, genera alertas\n\n| # | Frase | Alerta si |\n|---|---|---|`);
WB.forEach(w=>o.push(`| ${w.id} | ${w.t} | ${w.id==='b4'?'respuesta ≤ 2':'respuesta ≥ 3'} |`));
o.push(`\n## C. Intereses (Misión 3)\n\nEscala: ${ISC.map((l,i)=>`${i+1} = ${l}`).join(' · ')}.\n\n| Curso | Frase para el niño |\n|---|---|`);COURSES.forEach(c=>o.push(`| ${c.n} | ${c.k} |`));
o.push('\n## D. Dibujos\n\n| # | Consigna | Pregunta del tutor | Dimensión relacionada |\n|---|---|---|---|');DRAW.forEach(d=>o.push(`| ${d.t} | ${d.p} | ${d.ask} | ${dn(d.dim)} |`));
o.push('\nRúbrica descriptiva del tutor:\n');DOBS.forEach(x=>o.push(`- **${x.n}:** ${x.o.map(v=>v[1]).join(' / ')}`));
o.push('\nAjustes a la puntuación (máximo ±0,25 por dimensión en escala 1 a 4): la elaboración ajusta Atención y Motivación; alegría o calma suma y tristeza, enojo o miedo resta en la dimensión del dibujo; mostrar una solución en «Cuando algo me sale mal…» suma a Perseverancia; incluir otras personas en el dibujo 1 suma a Participación y trabajo en equipo.');
o.push(`\n## E. Observación del tutor\n\nEscala: ${TSC.map((l,i)=>`${i+1} = ${l}`).join(' · ')}.\n\n| # | Dimensión | Conducta |\n|---|---|---|`);TUT.forEach(t=>o.push(`| ${t.id} | ${dn(t.d)} | ${t.t} |`));
o.push(`\nDesempeño técnico (solo para recomendar curso). Escala: ${ESC.map((l,i)=>`${i+1} = ${l}`).join(' · ')}.\n`);TEC.forEach(t=>o.push(`- ${t.t}`));
o.push('\nLogros de la clase demo:\n');LOG.forEach(l=>o.push(`- ${l.t}`));
o.push(`\n## F. Patrones de aprendizaje\n\nEscala: ${PSC.map((l,i)=>`${i} = ${l}`).join(' · ')}. En la demo es una sola clase: solo se registra lo muy notorio y constante. Un área supera el umbral cuando al menos la mitad de sus conductas son «Frecuente» o más **y** el promedio del área es ≥ 1,5.\n`);
PAT.forEach(g=>{o.push(`### ${g.n}\n\nProfesional sugerido: ${g.prof}.\n`);g.items.forEach(([id,t])=>o.push(`- ${id}. ${t}`));o.push('')});
o.push(`## G. Cálculo

1. Promedio por dimensión del autorreporte (con ítems invertidos) y de la observación del tutor.
2. Valor = 0,4 × estudiante + 0,6 × tutor + ajuste de dibujos (si falta una fuente, se usa la otra).
3. Porcentaje = (valor − 1) / 3 × 100.
4. Color: Verde ≥ 70 · Amarillo 50 a 69 · Naranja < 50.
5. Color general: el más exigente entre (a) el promedio de las dimensiones, (b) bienestar: 1 alerta → Amarillo, 2 o más → Naranja, (c) cualquier dimensión < 35 → al menos Amarillo.
6. Curso recomendado: interés del niño × 3 + puntos de ajuste según edad, desempeño técnico, logros y dimensiones. El tutor puede elegir otro curso.
7. Se informa como diferencia de percepción cuando el autorreporte y el tutor difieren más de 1 punto en una dimensión.
`);
fs.writeFileSync(process.argv[3],o.join('\n'));
