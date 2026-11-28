/**
 * MWC 영어 앱 → 구글 시트 기록 연결
 * 사용법은 google-sheet/README.md 참고
 */
var SHEET_NAME = "학습기록";
var HEADERS = ["시간", "기기", "종류", "문장ID", "영어 문장", "결과", "값"];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sh;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var body = JSON.parse(e.postData.contents || "{}");
    var events = body.events || [];
    if (!events.length) return out_({ ok: true, added: 0 });
    var rows = events.slice(0, 200).map(function (ev) {
      var t = ev.t ? new Date(ev.t) : new Date();
      return [t, String(ev.device || ""), String(ev.type || ""), String(ev.id || ""), String(ev.en || ""), String(ev.result || ""), String(ev.value == null ? "" : ev.value)];
    });
    var sh = getSheet_();
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEADERS.length).setValues(rows);
    return out_({ ok: true, added: rows.length });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  getSheet_();
  return out_({ ok: true, message: "MWC 영어 기록 연결이 동작 중이에요" });
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
