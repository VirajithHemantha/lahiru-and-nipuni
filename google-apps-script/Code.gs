/**
 * Lahiru & Nipuni wedding: saves RSVPs and wishes to Google Sheets.
 *
 * The "RSVP" and "Wishes" sheets, with their headers, are created automatically.
 *
 * Setup:
 *  1. Open the spreadsheet > Extensions > Apps Script, and paste this whole file.
 *  2. Run setup() once and allow the permissions. Both sheets appear.
 *  3. Deploy > New deployment > Web app
 *       Execute as: Me
 *       Who has access: Anyone
 *  4. Copy the URL ending in /exec into GOOGLE_SCRIPT_URL in src/wedding.ts.
 */

const SPREADSHEET_ID = '1VE91EdsDR0l17UrHLEsU-Cs1A3J582zrO_suxrBXlWg';
const TIME_ZONE = 'Asia/Colombo';
const MAX_GUESTS = 10;

const RSVP = {
  name: 'RSVP',
  headers: ['Timestamp', 'Name', 'Attending', 'Guest Count', 'Invited As'],
  widths: [160, 220, 110, 110, 240],
};

const WISHES = {
  name: 'Wishes',
  headers: ['Timestamp', 'Name', 'Wish', 'Invited As'],
  widths: [160, 220, 480, 240],
};

// Run once from the editor to create both sheets.
function setup() {
  getSheet_(RSVP);
  getSheet_(WISHES);
}

// Open the web app URL in a browser to check that the deployment works.
function doGet() {
  return json_({ ok: true, message: 'RSVP endpoint is running' });
}

// One form submission: always one RSVP row, plus a Wishes row if a wish was written.
function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(20000);

    const p = (e && e.parameter) || {};
    const name = clean_(p.name, 200);
    if (!name) return json_({ ok: false, error: 'Name is required' });

    const guests = Math.min(MAX_GUESTS, Math.max(0, Math.floor(Number(p.guests) || 0)));
    const wish = clean_(p.message, 2000);
    const invitedAs = clean_(p.invitedAs, 200);
    const timestamp = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss');

    getSheet_(RSVP).appendRow([timestamp, name, guests > 0 ? 'Yes' : 'No', guests, invitedAs]);
    if (wish) getSheet_(WISHES).appendRow([timestamp, name, wish, invitedAs]);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Returns the sheet, creating it and its header row when missing.
function getSheet_(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(config.name) || ss.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(config.headers);
    sheet.getRange(1, 1, 1, config.headers.length)
      .setFontWeight('bold')
      .setBackground('#b98a2f')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    config.widths.forEach((width, i) => sheet.setColumnWidth(i + 1, width));
    if (config === WISHES) sheet.getRange('C:C').setWrap(true);
  }
  return sheet;
}

// Trims the text and stops values like "=SUM(...)" from running as formulas.
function clean_(value, maxLength) {
  const text = String(value || '').trim().slice(0, maxLength);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
