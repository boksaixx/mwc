/**
 * MWC 영어 앱 → 구글 시트 기록 연결
 * 이 코드를 Apps Script 에 붙여넣고 "웹 앱"으로 배포하면,
 * 처음 연결할 때 내 드라이브에 "MWC 영어 학습기록" 시트가 자동으로 만들어져요.
 * (시트의 확장 프로그램 → Apps Script 에 붙여넣으면 그 시트에 바로 쌓여요)
 */
var SHEET_NAME = "학습기록";
var FILE_NAME = "MWC 영어 학습기록";
var HEADERS = ["시간", "기기", "종류", "문장ID", "영어 문장", "결과", "값"];
var SYNC_SHEET = "동기화";  // 여러 기기 학습 진도를 맞추는 곳 (숨김 탭, 건드리지 마세요)
var CHUNK = 40000;

function getBook_() {
  var ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) {}
  if (ss) return ss;
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty("SHEET_ID");
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) {} }
  ss = SpreadsheetApp.create(FILE_NAME);
  props.setProperty("SHEET_ID", ss.getId());
  return ss;
}

function getSheet_() {
  var ss = getBook_();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    var first = ss.getSheets()[0];
    if (ss.getSheets().length === 1 && first.getLastRow() === 0) { sh = first; sh.setName(SHEET_NAME); }
    else sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#e8f0fe");
    sh.setColumnWidth(1, 150); sh.setColumnWidth(5, 380);
  }
  return sh;
}

/* 기기 간 동기화: 학습 진도 전체를 JSON 으로 저장하고 꺼내요 */
function syncSheet_() {
  var ss = getBook_();
  var sh = ss.getSheetByName(SYNC_SHEET);
  if (!sh) { sh = ss.insertSheet(SYNC_SHEET); sh.hideSheet(); }
  return sh;
}
function readState_() {
  var sh = syncSheet_(), n = sh.getLastRow();
  if (!n) return null;
  var txt = sh.getRange(1, 1, n, 1).getValues().map(function (r) { return r[0]; }).join("");
  try { return JSON.parse(txt); } catch (e) { return null; }
}
function writeState_(state) {
  var sh = syncSheet_(), txt = JSON.stringify(state), rows = [];
  for (var i = 0; i < txt.length; i += CHUNK) rows.push([txt.slice(i, i + CHUNK)]);
  sh.clearContents();
  sh.getRange(1, 1, rows.length, 1).setNumberFormat("@").setValues(rows);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (body.action === "sync" && body.state) { writeState_(body.state); return out_({ ok: true, saved: true }); }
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

/* 앱의 "연결하기" 버튼이 부르는 곳. 시트를 준비하고 시트 주소를 알려 줘요 */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === "pull") return out_({ ok: true, sync: 1, state: readState_() });
  var sh = getSheet_();
  return out_({ ok: true, sync: 1, message: "MWC 영어 기록 연결이 동작 중이에요", sheet: sh.getParent().getUrl(), rows: sh.getLastRow() - 1 });
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
