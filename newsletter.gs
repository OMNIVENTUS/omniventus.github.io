/**
 * Registre d'attente des inscriptions de https://omniventus.com/actualites.
 * Script lié au Google Sheet privé, déployé en application Web (exécutée en tant que propriétaire, accès : tout le monde).
 * Il n'envoie aucun e-mail : les contacts seront importés dans Brevo avec double opt-in.
 *
 * @OnlyCurrentDoc
 */

const SHEET_NAME = 'Inscriptions';
const HEADERS = ['timestamp', 'email', 'consent', 'consent_text_version', 'source', 'status'];
const SOURCE = 'omniventus.com/actualites';
// Une version par texte de case publié : ajouter la nouvelle ici avant de changer le texte sur la page.
const CONSENT_VERSIONS = ['actualites-v1-2026-12-30'];
// Le premier caractère alphanumérique empêche aussi l'injection de formules dans le Sheet.
const EMAIL = /^[a-z0-9][a-z0-9._%+'-]*@[a-z0-9-]+(\.[a-z0-9-]+)+$/;

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const email = String(data.email || '').trim().toLowerCase();

    if (data.website) return reply('error', 'rejected');
    if (data.consent !== true) return reply('error', 'consent_required');
    if (email.length > 254 || !EMAIL.test(email)) return reply('error', 'invalid_email');
    if (!CONSENT_VERSIONS.includes(data.consent_text_version)) return reply('error', 'unknown_consent_version');

    save([new Date(), email, 'oui', data.consent_text_version, SOURCE, 'en_attente_double_optin']);
    // Même réponse pour une réinscription : ne pas révéler qu'une adresse est déjà dans la liste.
    return reply('success');
  } catch (error) {
    console.error(error);
    return reply('error', 'server_error');
  }
}

function save(row) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = book.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = book.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }
    const emails = sheet.getRange(1, 2, sheet.getLastRow(), 1).getValues().map((cells) => cells[0]);
    const index = emails.indexOf(row[1]);
    const line = index === -1 ? emails.length + 1 : index + 1;
    if (line > sheet.getMaxRows()) sheet.insertRowAfter(sheet.getMaxRows());
    sheet.getRange(line, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function reply(status, code) {
  return ContentService.createTextOutput(JSON.stringify({ status, code })).setMimeType(ContentService.MimeType.JSON);
}
