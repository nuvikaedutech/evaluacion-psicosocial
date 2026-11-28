/**
 * Nuvika · Receptor de bitácoras de estudiantes
 * Guarda cada envío de la página del estudiante como un archivo .json en una carpeta de Drive
 * y anota una fila en la hoja «Registro de evaluaciones» dentro de esa misma carpeta.
 * Instrucciones de instalación: apps-script/LEEME.md
 */

// 1. Crea en Drive una carpeta privada (por ejemplo «Evaluaciones psicosociales – respuestas»).
// 2. Copia su ID (lo que va después de /folders/ en la dirección) y pégalo aquí:
const FOLDER_ID = '1odGivZbx8bnZtqOgTL9K6Dydewefvp0a'; // Evaluaciones psicosociales – respuestas (privado)

const MAX_BYTES = 8 * 1024 * 1024; // límite de seguridad por envío (8 MB)
const HOJA = 'Registro de evaluaciones';

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents;
    if (!raw || raw.length > MAX_BYTES) return respuesta_({ ok: false, error: 'vacío o demasiado grande' });
    const data = JSON.parse(raw);
    if (!data || data.origen !== 'estudiante' || !data.datos || !data.nino) {
      return respuesta_({ ok: false, error: 'formato no válido' });
    }
    const d = data.datos;
    const carpeta = DriveApp.getFolderById(FOLDER_ID);
    const stamp = Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd_HH-mm');
    const nombre = 'nuvika_' + limpiar_(d.nombre || 'estudiante') + '_' + stamp + '.json';
    const archivo = carpeta.createFile(nombre, raw, 'application/json');

    const alertas = contarAlertas_(data.wb || {});
    hoja_(carpeta).appendRow([
      new Date(), d.nombre || '', d.edad || '', d.grado || '', d.tutor || '', d.grupo || '',
      Object.keys(data.nino).length, Object.keys(data.dib || {}).filter(function (k) { return data.dib[k] && data.dib[k].img; }).length,
      alertas, archivo.getUrl()
    ]);
    if (alertas > 0) {
      // Fila resaltada para que coordinación la vea primero
      const sh = hoja_(carpeta);
      sh.getRange(sh.getLastRow(), 1, 1, 10).setBackground('#FFE4D6');
    }
    return respuesta_({ ok: true });
  } catch (err) {
    return respuesta_({ ok: false, error: String(err) });
  }
}

/**
 * Ejecuta esta función desde el editor (botón ▶ Ejecutar) para comprobar
 * permisos y carpeta. Crea un envío de prueba y muestra el resultado en el registro.
 */
function probar() {
  const prueba = {
    origen: 'estudiante',
    datos: { nombre: 'Prueba desde el editor', edad: '10', tutor: 'Coordinación', fecha: new Date().toISOString().slice(0, 10) },
    nino: { a1: 3 }, wb: {}, int: {}, ab: {}, dib: {}
  };
  const r = doPost({ postData: { contents: JSON.stringify(prueba) } });
  Logger.log(r.getContent());
}

function doGet() {
  return ContentService.createTextOutput('Receptor de bitácoras Nuvika activo.');
}

function contarAlertas_(wb) {
  let n = 0;
  ['b1', 'b2', 'b3'].forEach(function (k) { if (wb[k] >= 3) n++; });
  if (wb.b4 != null && wb.b4 <= 2) n++;
  return n;
}

function hoja_(carpeta) {
  const it = carpeta.getFilesByName(HOJA);
  if (it.hasNext()) return SpreadsheetApp.open(it.next()).getSheets()[0];
  const ss = SpreadsheetApp.create(HOJA);
  DriveApp.getFileById(ss.getId()).moveTo(carpeta);
  const sh = ss.getSheets()[0];
  sh.appendRow(['Recibido', 'Estudiante', 'Edad', 'Grado', 'Tutor', 'Grupo', 'Respuestas misión 1', 'Dibujos', 'Alertas de bienestar', 'Archivo']);
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, 10).setFontWeight('bold').setBackground('#E0F2FE');
  return sh;
}

function limpiar_(s) {
  return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '').toLowerCase().slice(0, 60);
}

function respuesta_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
