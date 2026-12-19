// Script para la hoja de Google Sheets que guarda la encuesta de regalos.
// Pégalo en: Extensiones > Apps Script

const NOMBRE_HOJA = 'Respuestas';
const LIMITE = 15;
const PRECIO_MAX = 120000;
const ENCABEZADOS = ['Fecha', 'Nombre', 'Opción 1', 'Precio 1', 'Link 1', 'Comentario 1', 'Opción 2', 'Precio 2', 'Link 2', 'Comentario 2', 'Opción 3', 'Precio 3', 'Link 3', 'Comentario 3'];

function obtenerHoja_() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(NOMBRE_HOJA);
  if (!hoja) {
    hoja = libro.insertSheet(NOMBRE_HOJA);
  }
  // Mantiene los encabezados al día con las columnas actuales
  const fila1 = hoja.getRange(1, 1, 1, ENCABEZADOS.length);
  if (fila1.getValues()[0].join('|') !== ENCABEZADOS.join('|')) {
    fila1.setValues([ENCABEZADOS]).setFontWeight('bold');
    hoja.setFrozenRows(1);
  }
  return hoja;
}

function respuesta_(objeto) {
  return ContentService
    .createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}

// Evita que un texto que empiece por = + - @ se interprete como fórmula
function limpiar_(valor) {
  const texto = String(valor || '').trim();
  return /^[=+\-@]/.test(texto) ? "'" + texto : texto;
}

// Solo acepta links http/https; cualquier otra cosa se guarda vacía
function linkSeguro_(valor) {
  const texto = String(valor || '').trim();
  return /^https?:\/\/\S+$/i.test(texto) ? texto : '';
}

function totalRespuestas_(hoja) {
  return Math.max(hoja.getLastRow() - 1, 0);
}

// Devuelve cuántas personas han respondido
function doGet() {
  const hoja = obtenerHoja_();
  return respuesta_({ ok: true, total: totalRespuestas_(hoja), limite: LIMITE });
}

// Guarda una respuesta nueva
function doPost(e) {
  const candado = LockService.getScriptLock();
  candado.waitLock(10000);
  try {
    const datos = JSON.parse(e.postData.contents);
    const nombre = limpiar_(datos.nombre);
    const opciones = [datos.opcion1, datos.opcion2, datos.opcion3].map(limpiar_);
    const links = [datos.link1, datos.link2, datos.link3].map(linkSeguro_);
    const precios = [datos.precio1, datos.precio2, datos.precio3].map(function (p) {
      const n = parseInt(String(p || '').replace(/\D/g, ''), 10);
      return isNaN(n) ? 0 : n;
    });
    const comentarios = [datos.comentario1, datos.comentario2, datos.comentario3].map(limpiar_);

    if (precios.some(function (p) { return p <= 0 || p > PRECIO_MAX; })) {
      return respuesta_({ ok: false, error: 'Cada regalo debe tener un precio entre $1 y $120.000.' });
    }

    if (!nombre || opciones.some(function (o) { return !o; })) {
      return respuesta_({ ok: false, error: 'Escribe tu nombre y las tres opciones.' });
    }

    const hoja = obtenerHoja_();
    const total = totalRespuestas_(hoja);

    if (total >= LIMITE) {
      return respuesta_({ ok: false, error: 'La encuesta ya está completa (' + LIMITE + ' respuestas).' });
    }

    if (total > 0) {
      const nombres = hoja.getRange(2, 2, total, 1).getValues()
        .map(function (fila) { return String(fila[0]).trim().toLowerCase(); });
      if (nombres.indexOf(nombre.toLowerCase()) !== -1) {
        return respuesta_({ ok: false, error: 'Ya hay una respuesta con ese nombre.' });
      }
    }

    hoja.appendRow([
      new Date(), nombre,
      opciones[0], precios[0], links[0], comentarios[0],
      opciones[1], precios[1], links[1], comentarios[1],
      opciones[2], precios[2], links[2], comentarios[2]
    ]);
    const ultima = hoja.getLastRow();
    [4, 8, 12].forEach(function (col) {
      hoja.getRange(ultima, col).setNumberFormat('"$"#,##0');
    });
    return respuesta_({ ok: true, total: total + 1, limite: LIMITE });
  } catch (err) {
    return respuesta_({ ok: false, error: 'Error al guardar: ' + err.message });
  } finally {
    candado.releaseLock();
  }
}
