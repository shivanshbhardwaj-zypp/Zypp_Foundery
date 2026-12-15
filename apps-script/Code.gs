/**
 * Zypp Foundery: saves website applications into the Google Sheet.
 * Paste into Extensions > Apps Script of the sheet, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). See README.md.
 */
const SHEET_NAME = 'Sheet1';
const COLUMNS = [
  ['name', 'Full name', 120, true],
  ['email', 'Email', 200, true],
  ['phone', 'Mobile / WhatsApp', 30, true],
  ['city', 'City', 80, true],
  ['linkedin', 'LinkedIn', 300, false],
  ['areas', 'Problems picked', 300, false],
  ['venture', 'Previous venture & role', 3000, true],
  ['traction', 'Peak traction', 3000, true],
  ['lessons', 'Lessons', 3000, true],
  ['idea', 'What they would build', 3000, true],
  ['fit', 'Why them', 3000, true],
  ['availability', 'Availability', 200, false],
  ['resume', 'Resume / LinkedIn link', 500, true],
  ['deck', 'Deck link', 500, false],
  ['video', '90-second video link', 500, true],
  ['consent', 'Consent', 3, true],
];
const URL_FIELDS = ['linkedin', 'resume', 'deck', 'video'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return reply({ ok: true });            // honeypot filled: a bot, drop silently
    const row = [];
    for (const [key, , max, required] of COLUMNS) {
      const v = String(d[key] == null ? '' : d[key]).trim();
      if (required && !v) return reply({ ok: false, error: 'Missing: ' + key });
      if (v.length > max) return reply({ ok: false, error: 'Too long: ' + key });
      if (v && URL_FIELDS.includes(key) && !/^https?:\/\/[^\s]+$/i.test(v)) return reply({ ok: false, error: 'Not a valid link: ' + key });
      row.push(safe(v));
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return reply({ ok: false, error: 'Not a valid email' });
    if (d.consent !== 'yes') return reply({ ok: false, error: 'Consent is required' });

    // one application per email per 10 minutes stops double clicks and floods
    const cache = CacheService.getScriptCache();
    const k = 'e:' + Utilities.base64EncodeWebSafe(String(d.email).toLowerCase());
    if (cache.get(k)) return reply({ ok: false, error: 'We already have this application' });

    lock.waitLock(10000);
    // site-wide cap: a bot rotating emails still can't flood the sheet (60 per 10 minutes)
    const n = Number(cache.get('count') || 0);
    if (n >= 60) return reply({ ok: false, error: 'Too many applications right now, please try again in a few minutes' });
    cache.put('count', String(n + 1), 600);
    const sh = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(['Submitted at'].concat(COLUMNS.map(c => c[1])));
    sh.appendRow([new Date()].concat(row));
    cache.put(k, '1', 600);
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: 'Server error' });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function doGet() { return reply({ ok: true, service: 'zypp-foundery' }); }

// stops "formula injection": a value like =HYPERLINK(...) is stored as text, never run
function safe(v) { return /^[=+\-@\t\r]/.test(v) ? "'" + v : v; }

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
