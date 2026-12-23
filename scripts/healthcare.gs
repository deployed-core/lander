// Deploy the prepared copy from .healthcare/ as a Google Apps Script web app.
// Only the hash of the private server token belongs in this file.
const TOKEN_HASH = "__TOKEN_HASH__";
const SHEET_ID = "__SHEET_ID__";

function doPost(e) {
  const reply = (success) => ContentService.createTextOutput(JSON.stringify({ success }))
    .setMimeType(ContentService.MimeType.JSON);
  try {
    const { token, requestId, enquiry } = JSON.parse(e.postData.contents);
    if (typeof token !== "string" || !/^[0-9a-f]{64}$/.test(token)) return reply(false);
    const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, token)
      .map(b => (b & 255).toString(16).padStart(2, "0")).join("");
    if (digest !== TOKEN_HASH || !/^[a-f0-9-]{36}$/.test(requestId)) return reply(false);

    const values = [enquiry.name, enquiry.organisation, enquiry.size, enquiry.phone,
      enquiry.email, enquiry.interests.join("\n")];
    if (!values.every(value => typeof value === "string" && value.length > 0)) return reply(false);

    const lock = LockService.getScriptLock();
    lock.waitLock(8000);
    try {
      const cache = CacheService.getScriptCache();
      if (cache.get(requestId)) return reply(true);

      const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName("Leads");
      if (!sheet || sheet.getRange("A1").getValue() !== "Submitted (UTC)") return reply(false);
      const row = sheet.getLastRow() + 1;
      if (row > sheet.getMaxRows()) sheet.insertRowsAfter(row - 1, 100);
      // Preserve phone prefixes and write visitor-supplied text literally, even if it starts with "=".
      const text = values.map(value => /^[=+@-]/.test(value) ? "'" + value : value);
      sheet.getRange(row, 1, 1, 7)
        .setNumberFormats([["yyyy-mm-dd hh:mm:ss", "@", "@", "@", "@", "@", "@"]])
        .setWrap(true)
        .setValues([[Date.now() / 86400000 + 25569, ...text]]);
      SpreadsheetApp.flush();
      cache.put(requestId, "saved", 21600);
      return reply(true);
    } finally {
      lock.releaseLock();
    }
  } catch {
    return reply(false);
  }
}
