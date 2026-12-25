/**
 * PetFinder.my - AI Fur Good | Google Sheets Live Survey Webhook
 * ===============================================================
 * Bind this script directly to your Google Sheet:
 *   "PetFinder.my - AI Fur Good | Research & Audience Survey Hub"
 *   (ID: 1gV5YhAU4f1vlMVUE_GJN4F76UpB7rWWMxLVhHwg0jRw)
 *
 * SETUP (2 minutes):
 *   1. Open the Google Sheet -> Extensions -> Apps Script
 *   2. Delete any placeholder code and paste this entire file
 *   3. Click Deploy -> New deployment -> Select type: Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 *   4. Authorize & copy the generated Web App URL (https://script.google.com/macros/s/.../exec)
 *   5. Paste that URL into `docs/config.js` (GOOGLE_APPS_SCRIPT_URL) and push to GitHub.
 */

const SHEET_NAME = 'Survey_Responses';
const MIN_HUMAN_SECONDS = 45;

function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  const count = sheet ? Math.max(0, sheet.getLastRow() - 1) : 0;
  return jsonResponse({
    ok: true,
    service: 'PetFinder.my AI Fur Good Survey Webhook',
    sheet: SHEET_NAME,
    total_rows: count,
    timestamp_utc: new Date().toISOString(),
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const payload = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({ ok: false, error: 'Missing tab: ' + SHEET_NAME });
    }

    const lastCol = sheet.getLastColumn();
    const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);

    // Ensure submission_id & withdrawal_code exist
    const submissionId = sanitizeCell(payload.submission_id || Utilities.getUuid());
    const withdrawalCode = sanitizeCell(
      payload.withdrawal_code || ('PFM-' + Utilities.getUuid().slice(0, 8).toUpperCase())
    );

    // Idempotency guard: prevent duplicate submission_id rows
    const idIdx = headers.indexOf('submission_id');
    if (idIdx >= 0 && sheet.getLastRow() > 1) {
      const existing = sheet.getRange(2, idIdx + 1, sheet.getLastRow() - 1, 1).getValues();
      for (let i = 0; i < existing.length; i++) {
        if (String(existing[i][0]) === submissionId) {
          return jsonResponse({
            ok: true,
            duplicate: true,
            submission_id: submissionId,
            withdrawal_code: withdrawalCode,
          });
        }
      }
    }

    // Server-side FIT Framework (Brooks et al. 2026) anti-fraud scoring
    const honeypot = String(payload.honeypot_triggered || '').toLowerCase() === 'true'
      || Boolean(payload._hp_website && String(payload._hp_website).trim().length > 0);
    const completionSec = Number(payload.completion_seconds || 0);
    const attnPass = String(payload.attention_check_response || '').startsWith('4 - Agree');
    const vwValid = checkVanWestendorpMonotonic(payload);

    let fitScore = 100;
    if (honeypot) {
      fitScore = 0;
    } else {
      if (!attnPass) fitScore -= 45;
      if (completionSec > 0 && completionSec < MIN_HUMAN_SECONDS) fitScore -= 40;
      else if (completionSec > 0 && completionSec < 90) fitScore -= 15;
      if (payload.audience_track === 'PET_OWNER' && vwValid === false) fitScore -= 20;
      if (hasRepeatedGibberish(payload.open_wishlist_feature) || hasRepeatedGibberish(payload.open_dealbreaker)) {
        fitScore -= 15;
      }
    }
    fitScore = Math.max(0, Math.min(100, fitScore));
    const fitStatus = honeypot || fitScore < 40 ? 'REJECT_BOT' : (fitScore >= 70 ? 'VALID' : 'REVIEW');

    // Enrich server-verified fields
    payload.submission_id = submissionId;
    payload.submitted_at_utc = new Date().toISOString();
    payload.honeypot_triggered = honeypot ? 'TRUE' : 'FALSE';
    payload.attention_check_pass = attnPass ? 'TRUE' : 'FALSE';
    payload.vw_monotonic_valid = (vwValid === null) ? '' : (vwValid ? 'TRUE' : 'FALSE');
    payload.fit_quality_score = fitScore;
    payload.fit_status = fitStatus;
    payload.withdrawal_code = withdrawalCode;

    // Map strictly by Row 1 header order so columns can never misalign
    const row = headers.map((h) => {
      const val = payload[h];
      if (Array.isArray(val)) return sanitizeCell(val.join(' | '));
      if (val === undefined || val === null) return '';
      return sanitizeCell(val);
    });

    sheet.appendRow(row);

    return jsonResponse({
      ok: true,
      submission_id: submissionId,
      withdrawal_code: withdrawalCode,
      fit_quality_score: fitScore,
      fit_status: fitStatus,
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function checkVanWestendorpMonotonic(p) {
  if (p.audience_track !== 'PET_OWNER') return null;
  const a = parseFloat(p.vw_too_cheap_rm);
  const b = parseFloat(p.vw_bargain_rm);
  const c = parseFloat(p.vw_expensive_rm);
  const d = parseFloat(p.vw_too_expensive_rm);
  if ([a, b, c, d].some((v) => Number.isNaN(v))) return false;
  return a >= 0 && a <= b && b <= c && c <= d;
}

function hasRepeatedGibberish(text) {
  if (!text) return false;
  const s = String(text).trim();
  if (s.length < 3) return false;
  return /(.)\1{5,}/.test(s); // e.g., "aaaaaaa"
}

/**
 * Prevent spreadsheet formula injection (=, +, -, @ prefixes).
 */
function sanitizeCell(value) {
  if (typeof value === 'number' || typeof value === 'boolean') return value;
  const s = String(value);
  if (/^[=+\-@\t\r]/.test(s)) return "'" + s;
  return s;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
