/* MWC 필수 영어: 복습(간격 반복) · 집중 암기 · 틀어놓고 듣기(화면 꺼져도) · 대화 · 현장 카드 */
(function () {
  "use strict";

  var DATA = window.MWC_DATA;
  var CFG = Object.assign({ initialPin: "8080", eventDate: "2027-03-01", sheetUrl: "", vpEn: "Mr. Kim", vpKo: "김 부사장님", vpPr: "미스터 킴", meEn: "Bok", mePr: "복", hall: "3" }, window.MWC_CONFIG || {});
  var C = window.MWC_COMMON;
  var $app = document.getElementById("app");

  /* ================= 저장 ================= */
  var KEY = "mwc-en-v1";
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  var S = load();
  if (S.ver !== DATA.version) { S.cards = {}; S.stars = {}; S.ver = DATA.version; } // 문장 구성이 바뀌면 진도 초기화
  S.cards = S.cards || {};
  S.stars = S.stars || {};
  S.settings = Object.assign({ newPerDay: 12, speed: 1, mode: "basic", sheetUrl: "", enVoice: "", koVoice: "", pinHash: "", eventDate: "" }, S.settings || {});
  if ([5, 8, 12, 15, 20, 30].indexOf(S.settings.newPerDay) < 0) S.settings.newPerDay = 12;
  if ([0.85, 1, 1.15].indexOf(S.settings.speed) < 0) S.settings.speed = 1;
  if (S.settings.eventDate === "2027-03-01") S.settings.eventDate = "";
  S.daily = S.daily || {};
  S.queue = S.queue || [];
  S.device = S.device || ("d" + Math.random().toString(36).slice(2, 8));
  S.starU = S.starU || {};      // 즐겨찾기 바꾼 시각 (동기화용)
  S.other = S.other || {};      // 다른 기기의 하루 공부량 {기기: daily}
  S.resetAt = S.resetAt || 0;
  S.sync = S.sync || { at: 0, ok: null };
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function sheetUrl() { return S.settings.sheetUrl || CFG.sheetUrl; }
  function eventDate() { return S.settings.eventDate || CFG.eventDate; }

  /* ================= 문장 ================= */
  var ALL = [], BY_ID = {}, CAT = {}, RAW_ID = {};
  DATA.categories.forEach(function (c, ci) {
    CAT[c.id] = c;
    c.phrases.forEach(function (p, i) {
      var o = { id: c.id + "-" + i, cat: c.id, catName: c.name, en: C.fill(p[0], CFG), ko: C.fill(p[1], CFG), pr: C.fill(p[2], CFG), pri: p[3] || 2, note: C.fill(p[4] || "", CFG), order: ci * 100 + i };
      ALL.push(o); BY_ID[o.id] = o; RAW_ID[p[0]] = o.id;
    });
  });
  var DLG = DATA.dialogues.map(function (d) {
    return { id: d.id, title: d.title, lines: d.lines.map(function (l) { return { who: l[0], en: C.fill(l[1], CFG), ko: C.fill(l[2], CFG) }; }) };
  });
  var DLG_BY = {}; DLG.forEach(function (d) { DLG_BY[d.id] = d; });

  /* 핵심 패턴: 문장 구조를 한국어로 연결해 기억을 돕는 고리 */
  var PATTERNS = [
    [/^Could you\b/i, "Could you ~?", "~해 주시겠어요? (공손한 부탁)"],
    [/^Would you like me to\b/i, "Would you like me to ~?", "제가 ~해 드릴까요?"],
    [/^Would you like\b/i, "Would you like ~?", "~하시겠어요? / ~드릴까요? (권유)"],
    [/^Would you mind if\b/i, "Would you mind if we ~?", "~해도 괜찮을까요? (아주 공손)"],
    [/^Would .* work for you/i, "Would ~ work for you?", "~ 괜찮으세요? (시간 제안)"],
    [/^Let me\b/i, "Let me ~", "제가 ~할게요"],
    [/^Let's\b/i, "Let's ~", "~합시다 / ~해요"],
    [/^Shall we\b/i, "Shall we ~?", "~할까요? (같이 하자는 제안)"],
    [/^May I\b/i, "May I ~?", "~해도 될까요? (가장 공손)"],
    [/^Can I get you\b/i, "Can I get you ~?", "~ 갖다 드릴까요?"],
    [/^(Can|Could) (I|we)\b/i, "Can I / Could we ~?", "~해도 될까요? / ~받을 수 있을까요?"],
    [/^Please\b/i, "Please ~", "~해 주세요"],
    [/^(I'm )?[Ss]orry to\b/, "Sorry to ~", "~해서 죄송해요"],
    [/^I'm afraid\b/i, "I'm afraid ~", "아쉽지만 ~예요 (안 좋은 소식을 부드럽게)"],
    [/^I'm (very )?sorry, but\b/i, "I'm sorry, but ~", "죄송하지만 ~"],
    [/^Thank you for\b/i, "Thank you for ~ing", "~해 주셔서 감사해요"],
    [/would like to\b/i, "~ would like to ...", "~께서 ...하고 싶어 하세요 (want의 공손한 말)"],
    [/^Where('s| is)\b/i, "Where is ~?", "~이 어디예요?"],
    [/^Is there\b/i, "Is there ~?", "~ 있나요?"],
    [/^Do you have\b/i, "Do you have ~?", "~ 있으세요?"],
    [/^Here('s| is)\b/i, "Here's ~", "여기 ~예요 (건네면서)"],
    [/^How long\b/i, "How long ~?", "얼마나 걸려요?"],
    [/^How much\b/i, "How much ~?", "얼마예요?"],
    [/^(I'll|We'll)\b/i, "I'll / We'll ~", "제가 / 저희가 ~할게요 (약속)"],
    [/is (on the way|running)/i, "~ is running late / on the way", "~가 늦어지고 있어요 / 오는 중이에요"],
    [/^I need\b/i, "I need ~", "~이 필요해요"],
    [/^I lost\b/i, "I lost ~", "~을 잃어버렸어요"],
    [/^To .*, please\.?$/i, "To ~, please.", "~로 가 주세요 (택시)"],
    [/^Are you\b/i, "Are you ~?", "~이세요? / ~하세요?"],
    [/^Is this\b/i, "Is this ~?", "이거 ~예요?"],
    [/^(What|Who|Which|When)\b/i, "의문사 + ~?", "무엇·누구·어느·언제로 시작하면 질문이에요"]
  ];
  function patternOf(en) { for (var i = 0; i < PATTERNS.length; i++) if (PATTERNS[i][0].test(en)) return PATTERNS[i]; return null; }

  /* 끊어 외우기: 의미 덩어리로 나누기 */
  var BREAK = /^(to|for|with|in|at|and|but|so|if|because|who|which|that|about|on|from|by|after|under|instead|right|please)$/i;
  function chunks(en) {
    en = en.replace(/\b(Mr|Ms|Mrs|Dr)\. /g, "$1§");
    var parts = en.match(/[^,.?!]+[,.?!]*/g) || [en];
    var out = [];
    parts.forEach(function (part) {
      var w = part.trim().split(/\s+/), cur = [];
      w.forEach(function (x, i) {
        var bare = x.replace(/[^A-Za-z']/g, "");
        if (cur.length >= 2 && BREAK.test(bare) && w.length - i >= 2) { out.push(cur.join(" ")); cur = []; }
        cur.push(x);
      });
      if (cur.length) {
        if (cur.length === 1 && out.length && !/[,.?!]$/.test(out[out.length - 1])) out[out.length - 1] += " " + cur[0];
        else out.push(cur.join(" "));
      }
    });
    // 긴 덩어리는 앞머리 패턴과 3단어 묶음으로 한 번 더 나누기
    var LEAD = /^(Could you|Would you like|Would you mind|Would you|Let me|Let's|May I|Can I|Can you|Could we|Could I|Shall we|I'm sorry,?|I'm afraid|Thank you for|Please|Sorry to|I'm not sure\.?)\s/i;
    var res = [];
    out.forEach(function (ch) {
      var m = ch.match(LEAD), rest = ch;
      if (m && ch.split(/\s+/).length > 3) { res.push(m[1]); rest = ch.slice(m[0].length); }
      var w = rest.split(/\s+/);
      if (w.length <= 4) { res.push(rest); return; }
      while (w.length) { var n = w.length === 4 ? 2 : w.length <= 4 ? w.length : 3; res.push(w.splice(0, n).join(" ")); }
    });
    return res.map(function (x) { return x.replace(/§/g, ". "); });
  }
  var STOP = /^(a|an|the|to|of|in|on|at|is|are|am|i|you|we|it|my|our|your|for|and|be|me|us|this|that|do|can|will|so|but|with|please|mr|ms)$/i;

  /* ================= 날짜·계획 ================= */
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function dayNum(s) { var p = (s || today()).split("-"); return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000); }
  function dateOf(n) { var d = new Date(n * 86400000); return d.getUTCFullYear() + "-" + pad2(d.getUTCMonth() + 1) + "-" + pad2(d.getUTCDate()); }
  function dToday() { var t = today(); S.daily[t] = S.daily[t] || { new: 0, reviews: 0, listenSec: 0, drills: 0 }; return S.daily[t]; }
  /* 모든 기기 합계 (이 기기 + 동기화된 다른 기기) */
  function dayAll(t) {
    var r = { new: 0, reviews: 0, listenSec: 0, drills: 0 };
    [S.daily[t]].concat(Object.keys(S.other).map(function (k) { return S.other[k][t]; })).forEach(function (d) {
      if (d) for (var k in r) r[k] += d[k] || 0;
    });
    return r;
  }
  function dayDone(d) { return d && (d.reviews >= 5 || d.listenSec >= 600); }
  function streak() {
    var n = dayNum(), s = 0;
    if (!dayDone(dayAll(dateOf(n)))) n--; // 오늘 아직 안 했어도 어제까지 이어지면 유지
    while (dayDone(dayAll(dateOf(n)))) { s++; n--; }
    return s;
  }
  function stage() {
    var t = dayNum();
    for (var i = 0; i < DATA.plan.length; i++) if (t <= dayNum(DATA.plan[i].until)) return Object.assign({ idx: i }, DATA.plan[i]);
    return Object.assign({ idx: DATA.plan.length - 1 }, DATA.plan[DATA.plan.length - 1]);
  }
  function mmdd(s) { var p = s.split("-"); return (+p[1]) + "월 " + (+p[2]) + "일"; }

  /* ================= 간격 반복 ================= */
  var INTERVAL = [0, 1, 2, 4, 7, 14];
  function isLearned(id) { var c = S.cards[id]; return c && c.box >= 3; }
  /* 진도: 외움(3단계) = 복습에서 "알아요" 3번. 그 전 1·2단계도 진도율에 조금씩 반영해요 */
  function stepOf(id) { var c = S.cards[id]; return c ? Math.min(3, c.box) : 0; }
  function progOf(list) {
    var done = 0, ing = 0, pts = 0;
    list.forEach(function (p) { var s = stepOf(p.id), c = S.cards[p.id]; pts += s; if (s >= 3) done++; else if (c) ing++; });
    var n = list.length || 1;
    return { done: done, ing: ing, left: list.length - done, pct: Math.round(pts / (3 * n) * 100), dw: done / n * 100, iw: (pts - 3 * done) / (3 * n) * 100 };
  }
  function dayWord(n) { return n <= 0 ? "오늘" : n === 1 ? "내일" : n === 2 ? "이틀 뒤" : n + "일 뒤"; }
  function progBar(g) { return '<div class="bar two"><i style="width:' + g.dw.toFixed(1) + '%"></i><i class="ing" style="width:' + g.iw.toFixed(1) + '%"></i></div>'; }
  function isWeak(id) { var c = S.cards[id]; return c && c.ng > 0 && c.box <= 1; }
  function weakList() { return ALL.filter(function (p) { return isWeak(p.id); }); }
  function dueList() { var n = dayNum(); return ALL.filter(function (p) { var c = S.cards[p.id]; return c && c.due <= n; }); }
  function newList() {
    var focus = stage().focus;
    function rank(p) { var i = focus.indexOf(p.cat); return i < 0 ? 50 : i; }
    var fresh = ALL.filter(function (p) { return !S.cards[p.id]; });
    // 1) 현재 단계 필수 2) 다른 필수 3) 현재 단계 나머지 4) 나머지
    return fresh.sort(function (a, b) {
      var ka = (a.pri === 1 ? 0 : 2) + (rank(a) < 50 ? 0 : 1), kb = (b.pri === 1 ? 0 : 2) + (rank(b) < 50 ? 0 : 1);
      return ka - kb || rank(a) - rank(b) || a.pri - b.pri || a.order - b.order;
    });
  }
  function newLeftToday() { return Math.max(0, S.settings.newPerDay - dayAll(today()).new); }
  function grade(id, g) {
    var c = S.cards[id], isNew = !c, n = dayNum();
    c = c || { box: 0, due: 0, seen: 0, ok: 0, ng: 0 };
    c.seen++; c.last = n;
    if (g === 0) { c.box = 0; c.due = n; c.ng++; }
    else if (g === 1) { c.box = Math.max(1, Math.min(c.box, 2)); c.due = n + 1; }
    else if (!isNew && c.due > n) { c.ok++; } // 아직 확인할 날이 아니면(같은 날 또 맞힘) 단계는 그대로: 날을 바꿔 맞혀야 오래 기억나요
    else { c.box = Math.min(c.ng >= 2 ? 3 : 5, c.box + 1); c.due = n + INTERVAL[c.box]; c.ok++; } // 여러 번 틀린 문장은 간격을 짧게
    c.u = Date.now(); S.cards[id] = c;
    var d = dToday(); if (isNew) d.new++; d.reviews++;
    save(); syncSoon();
    log("복습", id, ["몰라요", "헷갈려요", "알아요"][g], c.box);
  }

  /* ================= 구글 시트 기록 ================= */
  function log(type, id, result, value) {
    var p = id ? BY_ID[id] : null;
    S.queue.push({ t: new Date().toISOString(), device: S.device, type: type, id: id || "", en: p ? p.en : "", result: result || "", value: value == null ? "" : value });
    if (S.queue.length > 500) S.queue = S.queue.slice(-500);
    save(); scheduleFlush();
  }
  var flushTimer = null;
  function scheduleFlush() { if (!flushTimer) flushTimer = setTimeout(flush, 8000); }
  function flush() {
    flushTimer = null;
    var url = sheetUrl();
    if (!url || !S.queue.length || !navigator.onLine) return Promise.resolve(false);
    var batch = S.queue.slice(0, 100);
    return fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ events: batch }) })
      .then(function () { S.queue = S.queue.slice(batch.length); save(); if (S.queue.length) scheduleFlush(); return true; })
      .catch(function () { return false; });
  }
  /* ================= 기기 간 동기화 =================
   * 구글 시트(Apps Script)에 진도 전체를 저장해 두고, 앱을 열 때·공부한 뒤에 받아서 합쳐요.
   * 문장별로 더 최근에 공부한 기록이 이겨요. 하루 공부량은 기기별로 따로 저장해서 합계를 보여 줘요. */
  var syncTimer = null, syncing = null;
  function syncSoon() { if (!sheetUrl()) return; clearTimeout(syncTimer); syncTimer = setTimeout(function () { syncNow(); }, 4000); }
  function cardNewer(a, b) { // a 가 b 보다 최신이면 true
    if (!b) return true; if (!a) return false;
    if ((a.u || 0) !== (b.u || 0)) return (a.u || 0) > (b.u || 0);
    return (a.seen || 0) > (b.seen || 0) || ((a.seen || 0) === (b.seen || 0) && (a.last || 0) > (b.last || 0));
  }
  function mergeRemote(R2) {
    var changed = false;
    if (!R2 || R2.ver !== DATA.version) return false;
    var rs = Math.max(S.resetAt || 0, R2.resetAt || 0);
    if (rs > (S.resetAt || 0)) { // 다른 기기에서 초기화
      Object.keys(S.cards).forEach(function (id) { if ((S.cards[id].u || 0) < rs) { delete S.cards[id]; changed = true; } });
      S.daily = {}; S.other = {}; S.resetAt = rs;
    }
    Object.keys(R2.cards || {}).forEach(function (id) {
      var rc = R2.cards[id];
      if ((rc.u || 0) < rs || !BY_ID[id]) return;
      if (cardNewer(rc, S.cards[id])) { S.cards[id] = rc; changed = true; }
    });
    Object.keys(R2.starU || {}).forEach(function (id) {
      if ((R2.starU[id] || 0) > (S.starU[id] || 0)) {
        S.starU[id] = R2.starU[id];
        if (R2.stars && R2.stars[id]) S.stars[id] = true; else delete S.stars[id];
        changed = true;
      }
    });
    Object.keys(R2.stars || {}).forEach(function (id) { if (!S.stars[id] && !S.starU[id]) { S.stars[id] = true; changed = true; } });
    Object.keys(R2.daily || {}).forEach(function (dev) { if (dev !== S.device) { S.other[dev] = R2.daily[dev]; changed = true; } });
    if (R2.settings && (R2.settings.u || 0) > (S.settings.u || 0)) {
      ["newPerDay", "eventDate", "mode", "speed", "u"].forEach(function (k) { if (k in R2.settings) S.settings[k] = R2.settings[k]; });
      changed = true;
    }
    return changed;
  }
  function packState() {
    var daily = {}; Object.keys(S.other).forEach(function (k) { daily[k] = S.other[k]; });
    var keep = {}, cut = dateOf(dayNum() - 120); // 오래된 날짜는 빼서 가볍게
    Object.keys(S.daily).forEach(function (t) { if (t >= cut) keep[t] = S.daily[t]; });
    daily[S.device] = keep;
    return { ver: DATA.version, at: Date.now(), by: S.device, resetAt: S.resetAt, cards: S.cards, stars: S.stars, starU: S.starU, daily: daily,
      settings: { newPerDay: S.settings.newPerDay, eventDate: S.settings.eventDate, mode: S.settings.mode, speed: S.settings.speed, u: S.settings.u || 0 } };
  }
  function syncNow(force) {
    var url = sheetUrl();
    if (!url || !navigator.onLine) return Promise.resolve("off");
    if (syncing) return syncing;
    clearTimeout(syncTimer);
    syncing = fetch(url + (url.indexOf("?") < 0 ? "?" : "&") + "action=pull&t=" + Date.now()).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) throw new Error("bad");
      if (!j.sync) { var was = S.sync.ok; S.sync.ok = "old"; save(); if (was !== "old") softRender(); return "old"; }
      var changed = mergeRemote(j.state);
      save();
      return fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "sync", state: packState() }) }).then(function () {
        S.sync.at = Date.now(); S.sync.ok = "ok"; save();
        if (changed) softRender();
        return "ok";
      });
    }).catch(function () { S.sync.ok = "fail"; save(); return "fail"; }).then(function (r) { syncing = null; return r; });
    return syncing;
  }
  function softRender() { // 공부 중인 화면은 건드리지 않아요
    if (!unlocked) return;
    var n = route().name;
    if (["home", "cats", "cat", "must", "starred", "settings", "plan", "sheet"].indexOf(n) >= 0) render();
  }
  function syncAgo() {
    if (!S.sync.at) return "아직 안 했어요";
    var m = Math.round((Date.now() - S.sync.at) / 60000);
    return m < 1 ? "방금" : m < 60 ? m + "분 전" : Math.round(m / 60) < 24 ? Math.round(m / 60) + "시간 전" : Math.round(m / 1440) + "일 전";
  }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") { flush(); if (syncTimer) syncNow(); } else if (unlocked) syncNow(); });
  setInterval(function () { if (unlocked && document.visibilityState === "visible") syncNow(); }, 120000);
  window.addEventListener("online", scheduleFlush);

  /* ================= 소리 =================
   * 1순위: 미리 만든 음성 파일 (자연스러운 목소리, 화면이 꺼져도 계속 재생)
   * 2순위: 기기의 음성 읽기(TTS) */
  var MAN = null;
  fetch("audio/manifest.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (m) { MAN = m; if (route().name === "listen") render(); return offCheck(); }).catch(function () {});
  var AU = new Audio(); AU.preload = "auto";
  var synth = window.speechSynthesis, voices = [];
  function loadVoices() { voices = synth ? synth.getVoices() : []; }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
  function pickVoice(lang) {
    var want = lang === "en" ? S.settings.enVoice : S.settings.koVoice;
    if (want) { var v = voices.find(function (x) { return x.name === want; }); if (v) return v; }
    var pref = lang === "en" ? ["en-US", "en-GB", "en"] : ["ko-KR", "ko"];
    for (var i = 0; i < pref.length; i++) {
      var list = voices.filter(function (x) { return x.lang.replace("_", "-").indexOf(pref[i]) === 0; });
      var good = list.find(function (x) { return /Google|Natural|Premium|Enhanced|Samantha|Yuna/i.test(x.name); });
      if (good || list[0]) return good || list[0];
    }
    return null;
  }
  function tts(text, lang, rate) {
    return new Promise(function (resolve) {
      if (!synth) return resolve();
      var u = new SpeechSynthesisUtterance(lang === "en" ? C.spoken(text) : text);
      var v = pickVoice(lang); u.lang = v ? v.lang : (lang === "en" ? "en-US" : "ko-KR"); if (v) u.voice = v;
      u.rate = rate || 1;
      var done = false; function fin() { if (!done) { done = true; clearTimeout(g); resolve(); } }
      u.onend = fin; u.onerror = fin;
      var g = setTimeout(fin, 1500 + text.length * 170 / (rate || 1));
      synth.speak(u);
    });
  }
  var token = 0;
  function playFile(file, rate, vol) {
    return new Promise(function (resolve, reject) {
      var my = token;
      function cleanup() { AU.onended = null; AU.onerror = null; }
      AU.onended = function () { cleanup(); resolve(); };
      AU.onerror = function () { cleanup(); reject(new Error("audio")); };
      AU.src = "audio/" + file;
      AU.playbackRate = rate || 1;
      AU.volume = vol == null ? 1 : vol;
      var p = AU.play();
      if (p && p.catch) p.catch(function (e) { cleanup(); if (my === token) reject(e); else resolve(); });
    });
  }
  /* step: {file, text, lang, rate(tts), speed, label} 또는 {gap: 초} */
  var SIL = [0.5, 1, 2, 3, 5, 8];
  function playStep(st, vol) {
    if (st.gap) {
      var s = SIL.reduce(function (a, b) { return Math.abs(b - st.gap) < Math.abs(a - st.gap) ? b : a; });
      return playFile("silence-" + s + ".mp3", 1, 0).catch(function () { return wait(st.gap * 1000); });
    }
    if (MAN && st.file) return playFile(st.file, st.speed || 1, vol).catch(function () { return tts(st.text, st.lang, (st.rate || 1) * (st.speed || 1)); });
    return tts(st.text, st.lang, (st.rate || 1) * (st.speed || 1));
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function stopAll() { token++; if (ST) { var u = ST.url; ST = null; setTimeout(function () { try { URL.revokeObjectURL(u); } catch (e) {} }, 1000); } try { AU.pause(); } catch (e) {} if (synth) synth.cancel(); if (LOOP) { LOOP = null; loopUI(); if (!L.on) keepAwake(false); } }
  function clipOf(id, kind) { return MAN && MAN.phr[id] ? MAN.phr[id][kind] : null; }
  function stepFor(id, kind, speed) {
    var p = BY_ID[id];
    if (kind === "ko") return { file: clipOf(id, "ko"), text: p.ko, lang: "ko", rate: 1 };
    return { file: clipOf(id, kind), text: p.en, lang: "en", rate: kind === "sl" ? 0.7 : 0.95, speed: speed || 1 };
  }
  /* 버튼으로 한 문장 듣기 */
  function playOne(id, kind) {
    if (L.on) listenPause();
    stopAll();
    var my = token;
    var seq = kind === "triple" ? [stepFor(id, "en"), { gap: 1 }, stepFor(id, "sl"), { gap: 1 }, stepFor(id, "en")] : [stepFor(id, kind || "en")];
    seq.reduce(function (pr, st) { return pr.then(function () { if (my === token) return playStep(st); }); }, Promise.resolve());
  }
  /* 무한 반복: 멈출 때까지 한 문장을 계속 (다른 소리를 틀거나 화면을 옮기면 멈춰요) */
  var LOOP = null;
  function loopBtn(id) { return '<button class="chip loop' + (LOOP && LOOP.id === id ? " on" : "") + '" data-act="loop" data-id="' + id + '">' + loopLabel(id) + "</button>"; }
  function loopLabel(id) { return LOOP && LOOP.id === id ? "⏹ 반복 멈추기" + (LOOP.n ? " · " + LOOP.n + "번" : "") : "🔁 무한 반복"; }
  function loopUI() {
    var bs = document.querySelectorAll('[data-act="loop"]');
    for (var i = 0; i < bs.length; i++) { var id = bs[i].dataset.id; bs[i].textContent = loopLabel(id); bs[i].classList.toggle("on", !!(LOOP && LOOP.id === id)); }
  }
  function loopOne(id) {
    if (LOOP && LOOP.id === id) { stopAll(); return; }
    if (L.on) listenPause();
    stopAll();
    var my = token; LOOP = { id: id, n: 0 }; loopUI(); keepAwake(true);
    (function next() {
      if (my !== token || !LOOP || LOOP.id !== id) return;
      playStep(stepFor(id, "en")).then(function () {
        if (my !== token || !LOOP) return;
        LOOP.n++; loopUI();
        return wait(1500).then(next);
      }).catch(function () { if (LOOP && my === token) { LOOP = null; loopUI(); } });
    })();
    log("무한 반복", id, "시작");
  }
  function sayText(text, rate) { if (L.on) listenPause(); stopAll(); tts(text, "en", rate || 0.9); }

  /* ================= 화면 꺼짐 방지 ================= */
  var wakeLock = null;
  function keepAwake(on) {
    try {
      if (on && "wakeLock" in navigator && !wakeLock) navigator.wakeLock.request("screen").then(function (w) { wakeLock = w; w.addEventListener("release", function () { wakeLock = null; }); }).catch(function () {});
      else if (!on && wakeLock) { wakeLock.release(); wakeLock = null; }
    } catch (e) {}
  }

  /* ================= 틀어놓고 듣기 ================= */
  var MODES = {
    immerse: { name: "평소에 틀어두기", desc: "영업 현장 대화를 먼저 영어로만 듣고, 바로 뜻과 함께 한 번 더. 사이사이 고객이 자주 하는 말을 여러 억양으로", seq: ["en", 1, "ac", 1.2, "ko", 1, "en", 2.5], src: "mix" },
    basic: { name: "기본", desc: "영어 → 한국어 뜻 → 천천히 영어", seq: ["en", 1, "ko", 1, "sl", 2] },
    drive: { name: "운전·이동", desc: "여러 나라 억양으로, 손 대지 않고 계속", seq: ["ac", 1, "ko", 1, "en", 2.5] },
    sleep: { name: "잠잘 때", desc: "천천히, 작은 소리로 듣다가 타이머로 자동 종료", seq: ["sl", 2, "ko", 3, "sl", 5], vol: 0.55, speed: 0.95, timer: 30 },
    quiz: { name: "한→영 퀴즈", desc: "뜻을 듣고 3초 안에 영어 떠올리기", seq: ["ko", 3, "en", 1, "sl", 2] },
    repeat: { name: "영어만", desc: "영어만 반복해서 귀에 익히기", seq: ["en", 1, "ac", 1, "sl", 2] }
  };
  var SOURCES = [["mix", "영업 현장 믹스"], ["today", "오늘 배울 문장"], ["weak", "못 외운 문장"], ["must", "필수 ★★★"], ["dlgall", "상황 대화 전체"], ["star", "즐겨찾기"], ["all", "전체 문장"]];
  var L = { on: false, src: (S.lpos && S.lpos.src) || (MODES[S.settings.mode] || {}).src || "today", list: [], idx: (S.lpos && S.lpos.idx) || 0, startedAt: 0, count: 0, phase: "", endAt: 0, timer: 0, shuffle: false };

  /* 목록 항목: {type:"p", id} 또는 {type:"d", id, i} */
  /* 영업 현장 믹스: 대화를 영어로만 한 번 → 뜻과 함께 한 번 → 고객이 자주 하는 말 3개. 끝없이 이어져요 */
  var MIX_FIRST = ["d30", "d31", "d32", "d33", "d34", "d35", "d2", "d1", "d22", "d29", "d9", "d3", "d25", "d26", "d27", "d28", "d24"];
  function mixItems() {
    var ds = MIX_FIRST.filter(function (id) { return DLG_BY[id]; }).map(function (id) { return DLG_BY[id]; });
    DLG.forEach(function (d) { if (ds.indexOf(d) < 0) ds.push(d); });
    if (L.shuffle) shuffle(ds);
    var pool = ALL.filter(function (p) { return p.cat === "sales" || p.cat === "hear"; });
    pool.sort(function (a, b) { return a.pri - b.pri; });
    var k = 0, out = [];
    ds.forEach(function (d) {
      d.lines.forEach(function (l, i) { out.push({ type: "d", id: d.id, i: i, pass: 1 }); });
      d.lines.forEach(function (l, i) { out.push({ type: "d", id: d.id, i: i, pass: 2 }); });
      for (var r = 0; r < 3 && pool.length; r++) { out.push({ type: "p", id: pool[k % pool.length].id }); k++; }
    });
    out.keep = true;
    return out;
  }
  function srcItems(src) {
    var ids;
    if (src === "mix") return mixItems();
    if (src === "dlgall" || src.indexOf("dlg-") === 0) {
      var ds = src === "dlgall" ? DLG : [DLG_BY[src.slice(4)]].filter(Boolean), out = [];
      ds.forEach(function (d) { d.lines.forEach(function (l, i) { out.push({ type: "d", id: d.id, i: i }); }); });
      out.keep = true; // 대화는 순서가 섞이면 안 돼요
      return out;
    }
    if (src === "today") {
      ids = dueList().map(function (p) { return p.id; });
      newList().slice(0, newLeftToday()).forEach(function (p) { ids.push(p.id); });
      ALL.forEach(function (p) { var c = S.cards[p.id]; if (c && c.last === dayNum() && ids.indexOf(p.id) < 0) ids.push(p.id); }); // 오늘 본 문장
      if (!ids.length) ids = stageIds();
    } else if (src === "weak") {
      var weak = ALL.filter(function (p) { var c = S.cards[p.id]; return c && c.ng > 0 && c.box <= 2; });
      if (!weak.length) weak = ALL.filter(function (p) { var c = S.cards[p.id]; return c && c.box < 3; });
      // 못 외운 문장은 사이사이 세 번씩 다시 나오게
      ids = [];
      for (var r = 0; r < 3; r++) weak.forEach(function (p, i) { ids.push(weak[(i + r * 2) % weak.length].id); });
    } else if (src === "must") ids = ALL.filter(function (p) { return p.pri === 1; }).map(function (p) { return p.id; });
    else if (src === "star") ids = ALL.filter(function (p) { return S.stars[p.id]; }).map(function (p) { return p.id; });
    else if (src === "all") ids = ALL.map(function (p) { return p.id; });
    else ids = ALL.filter(function (p) { return p.cat === src; }).map(function (p) { return p.id; });
    return ids.map(function (id) { return { type: "p", id: id }; });
  }
  function stageIds() {
    var f = stage().focus;
    var l = ALL.filter(function (p) { return f.indexOf(p.cat) >= 0; });
    if (!l.length) l = ALL.filter(function (p) { return p.pri === 1; });
    return l.map(function (p) { return p.id; });
  }
  function srcName(src) {
    var s = SOURCES.find(function (x) { return x[0] === src; }); if (s) return s[1];
    if (src.indexOf("dlg-") === 0 && DLG_BY[src.slice(4)]) return "대화: " + DLG_BY[src.slice(4)].title;
    return CAT[src] ? CAT[src].name : src;
  }
  function itemText(it) {
    if (!it) return { en: "", ko: "" };
    if (it.type === "p") { var p = BY_ID[it.id]; return { en: p.en, ko: p.ko }; }
    var d = DLG_BY[it.id], l = d.lines[it.i];
    var ko = it.pass === 1 ? "먼저 영어로만 들어 보세요. 바로 다음에 뜻과 함께 한 번 더 나와요." : l.ko;
    return { en: l.en, ko: ko, who: (l.who === "B" ? "나" : "상대방") + (it.pass === 1 ? " · 영어로만" : it.pass === 2 ? " · 뜻과 함께" : ""), title: d.title };
  }
  function stepsFor(it, mode) {
    var m = MODES[mode], sp = S.settings.speed * (m.speed || 1), out = [];
    if (it.type === "d") {
      var d = DLG_BY[it.id], l = d.lines[it.i], c = MAN && MAN.dlg[it.id] ? MAN.dlg[it.id][it.i] : {};
      var en = { file: c.en, text: l.en, lang: "en", rate: 0.95, speed: sp, label: "영어" };
      var sl = { file: c.sl, text: l.en, lang: "en", rate: 0.75, speed: sp, label: "천천히" };
      var ko = { file: c.ko, text: l.ko, lang: "ko", rate: 1, label: "뜻" };
      if (it.pass === 1) out = [en, { gap: 0.7 }];
      else if (it.pass === 2) out = [en, { gap: 0.4 }, ko, { gap: 1 }];
      else if (mode === "quiz") out = [ko, { gap: 3 }, en, { gap: 1.5 }];
      else if (mode === "repeat" || mode === "drive") out = [en, { gap: 1 }];
      else if (mode === "sleep") out = [sl, { gap: 2 }, ko, { gap: 4 }];
      else out = [en, { gap: 0.5 }, ko, { gap: 1 }];
      if (it.i === d.lines.length - 1) out.push({ gap: it.pass === 1 ? 2 : 3 });
      return out;
    }
    var labels = { en: "영어", ac: "다른 억양", sl: "천천히", ko: "뜻" };
    m.seq.forEach(function (x) {
      if (typeof x === "number") out.push({ gap: x });
      else { var st = stepFor(it.id, x, sp); if (x === "ac" && !st.file) st = stepFor(it.id, "en", sp); st.label = labels[x]; out.push(st); }
    });
    return out;
  }
  function listenStart() {
    if (!L.list.length) L.list = srcItems(L.src);
    if (!L.list.length) { toast("재생할 문장이 없어요"); return; }
    if (L.idx >= L.list.length) L.idx = 0;
    if (canStream()) return streamStart();
    listenStartOld();
  }
  /* 끊김 없는 듣기: 문장·뜻·쉬는 시간 소리를 한 줄로 이어 붙여 한 번에 틀어요.
     소리가 한 번도 멈추지 않아서 화면을 끄거나 다른 앱을 써도 휴대폰이 재생을 멈추지 않아요. */
  var ST = null, STREAM_OK = true, BUF = {}, BUF_KEYS = [];
  function canStream() {
    try { return !!(STREAM_OK && MAN && window.MediaSource && MediaSource.isTypeSupported("audio/mpeg")); } catch (e) { return false; }
  }
  function getBuf(file) {
    if (BUF[file]) return Promise.resolve(BUF[file]);
    return fetch("audio/" + file).then(function (r) { if (!r.ok) throw new Error("fetch " + file); return r.arrayBuffer(); }).then(function (ab) {
      BUF[file] = ab; BUF_KEYS.push(file); if (BUF_KEYS.length > 400) delete BUF[BUF_KEYS.shift()];
      return ab;
    });
  }
  function silFile(g) { var s = SIL.reduce(function (a, b) { return Math.abs(b - g) < Math.abs(a - g) ? b : a; }); return "silence-" + s + ".mp3"; }
  function stEnd() { var b = ST && ST.sb && ST.sb.buffered; return b && b.length ? b.end(b.length - 1) : 0; }
  function sbDo(fn) {
    return new Promise(function (res, rej) {
      var sb = ST.sb;
      function ok() { sb.removeEventListener("error", bad); res(); }
      function bad() { sb.removeEventListener("updateend", ok); rej(new Error("sourcebuffer")); }
      sb.addEventListener("updateend", ok, { once: true }); sb.addEventListener("error", bad, { once: true });
      try { fn(sb); } catch (e) { sb.removeEventListener("updateend", ok); sb.removeEventListener("error", bad); rej(e); }
    });
  }
  function streamStart() {
    stopAll();
    var my = token, mode = S.settings.mode, m = MODES[mode];
    L.on = true; L.count = 0; L.startedAt = Date.now();
    L.endAt = L.timer ? Date.now() + L.timer * 60000 : 0;
    keepAwake(mode !== "sleep");
    setMediaHandlers();
    var ms = new MediaSource();
    ST = { ms: ms, sb: null, segs: [], cur: -1, t: 0, feedIdx: L.idx, list: L.list, busy: false, my: my, empty: 0, played: false, vol: m.vol == null ? 1 : m.vol, url: URL.createObjectURL(ms) };
    AU.onended = null; AU.onerror = null;
    AU.src = ST.url; AU.volume = ST.vol; AU.playbackRate = S.settings.speed * (m.speed || 1);
    ms.addEventListener("sourceopen", function () {
      if (!ST || my !== token) return;
      try { ST.sb = ms.addSourceBuffer("audio/mpeg"); ST.sb.mode = "sequence"; } catch (e) { streamFail(my, e); return; }
      streamFeed(my);
    }, { once: true });
    var pr = AU.play(); if (pr && pr.catch) pr.catch(function (e) { if (my === token && ST) streamFail(my, e); });
    L.phase = ""; updateMedia(itemText(L.list[L.idx]));
    render();
  }
  function streamFeed(my) {
    if (!ST || ST.busy || my !== token || !ST.sb) return;
    if (stEnd() - AU.currentTime > 90) return; // 1분 반 정도 앞까지만 미리 붙여요
    ST.busy = true;
    var list = ST.list, idx = ST.feedIdx, it = list[idx];
    var steps = stepsFor(it, S.settings.mode).map(function (st) {
      return st.gap ? { file: silFile(st.gap) } : st.file ? { file: st.file, rate: st.speed || 1, label: st.label } : null;
    }).filter(Boolean);
    if (!steps.some(function (x) { return x.label; })) steps = [];
    Promise.all(steps.map(function (x) { return getBuf(x.file); })).then(function (bufs) {
      if (!ST || my !== token) return;
      var pr = Promise.resolve();
      var ct = AU.currentTime, b = ST.sb.buffered;
      if (ct > 240 && b.length && b.start(0) < ct - 150) pr = sbDo(function (sb) { sb.remove(0, ct - 90); }); // 들은 부분은 지워서 메모리 아끼기
      bufs.forEach(function (ab, k) {
        pr = pr.then(function () {
          if (!ST || my !== token) return;
          return sbDo(function (sb) { sb.appendBuffer(ab); }).then(function () {
            if (!ST) return;
            var t1 = stEnd();
            ST.segs.push({ t0: ST.t, t1: t1, idx: idx, list: list, item: it, label: steps[k].label, rate: steps[k].rate, first: k === 0 });
            ST.t = t1;
          });
        });
      });
      return pr;
    }).then(function () {
      if (!ST || my !== token) return;
      ST.empty = steps.length ? 0 : ST.empty + 1;
      if (ST.empty > list.length) throw new Error("no audio");
      ST.feedIdx = idx + 1;
      if (ST.feedIdx >= list.length) { ST.feedIdx = 0; if (L.shuffle) ST.list = shuffle(list.slice()); }
      ST.busy = false;
      if (ST.segs.length > 400) { var cut = ST.segs.length - 200; ST.segs = ST.segs.slice(cut); ST.cur = Math.max(-1, ST.cur - cut); }
      setTimeout(function () { streamFeed(my); }, 0);
    }).catch(function (e) { if (ST) ST.busy = false; streamFail(my, e); });
  }
  function streamTick() {
    if (!ST || !L.on) return;
    var t = AU.currentTime, segs = ST.segs, i = Math.max(0, ST.cur);
    while (i < segs.length - 1 && t >= segs[i].t1) i++;
    var sg = segs[i];
    if (sg && i !== ST.cur) {
      ST.cur = i;
      if (sg.rate && Math.abs(AU.playbackRate - sg.rate) > 0.001) AU.playbackRate = sg.rate;
      if (sg.label) L.phase = sg.label;
      if (sg.first) {
        if (L.list !== sg.list) L.list = sg.list;
        if (ST.played) L.count++;
        ST.played = true; L.idx = sg.idx;
        updateMedia(itemText(sg.item));
        S.lpos = { src: L.src, idx: L.idx }; save(); // 다음에 열어도 듣던 곳부터
      }
      listenPaint();
    }
    if (L.endAt) {
      var left = L.endAt - Date.now();
      if (left <= 0) { listenPause(); render(); return; }
      AU.volume = left < 60000 ? ST.vol * Math.max(0.15, left / 60000) : ST.vol; // 마지막 1분은 점점 작게
    }
    streamFeed(ST.my);
  }
  function streamFail(my, e) {
    if (my !== token) return;
    try { console.warn("stream fallback", e); } catch (x) {}
    STREAM_OK = false; // 이 기기에서 안 되면 예전 방식으로
    L.on = false; stopAll(); listenStartOld();
  }
  AU.addEventListener("timeupdate", streamTick);
  AU.addEventListener("playing", function () { if (ST) ST.playing = true; });
  AU.addEventListener("pause", function () {
    // 전화가 오는 등 휴대폰이 소리를 멈춘 경우: 멈춘 곳을 저장해 두고, 재생 버튼(잠금 화면 포함)으로 이어서
    if (ST && ST.playing && L.on && AU.paused) { listenPause(); render(); }
  });
  function listenStartOld() {
    stopAll();
    var my = token, mode = S.settings.mode, m = MODES[mode];
    L.on = true; L.count = 0; L.startedAt = Date.now();
    L.endAt = L.timer ? Date.now() + L.timer * 60000 : 0;
    keepAwake(mode !== "sleep");
    setMediaHandlers();
    render();
    (function next() {
      if (!L.on || my !== token) return;
      if (L.endAt && Date.now() >= L.endAt) { listenPause(); render(); return; }
      var it = L.list[L.idx];
      updateMedia(itemText(it));
      var vol = m.vol == null ? 1 : m.vol;
      if (L.endAt && L.endAt - Date.now() < 60000) vol = vol * Math.max(0.15, (L.endAt - Date.now()) / 60000); // 마지막 1분은 점점 작게
      stepsFor(it, mode).reduce(function (pr, st) {
        return pr.then(function () {
          if (!L.on || my !== token) return;
          if (st.label) { L.phase = st.label; listenPaint(); }
          return playStep(st, vol);
        });
      }, Promise.resolve()).then(function () {
        if (!L.on || my !== token) return;
        L.count++; L.idx++;
        if (L.idx >= L.list.length) { L.idx = 0; if (L.shuffle) shuffle(L.list); }
        S.lpos = { src: L.src, idx: L.idx }; save(); // 다음에 열어도 듣던 곳부터
        next();
      });
    })();
  }
  function listenPause() {
    if (!L.on) return;
    L.on = false; L.phase = "";
    stopAll(); keepAwake(false);
    var sec = Math.round((Date.now() - L.startedAt) / 1000);
    S.lpos = { src: L.src, idx: L.idx };
    dToday().listenSec += sec; save(); syncSoon();
    if (sec > 15) log("듣기", "", srcName(L.src) + " · " + MODES[S.settings.mode].name, Math.round(sec / 6) / 10 + "분 / " + L.count + "문장");
    if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "paused";
  }
  function listenJump(d) {
    if (!L.list.length) return;
    var was = L.on; if (was) listenPause();
    L.idx = (L.idx + d + L.list.length) % L.list.length;
    if (was) listenStart(); else { render(); var it = L.list[L.idx]; if (it.type === "p") playOne(it.id); else playLine(it.id, it.i); }
  }
  function listenSetSource(src) { var was = L.on; listenPause(); L.src = src; L.idx = 0; L.list = srcItems(src); if (L.shuffle) shuffle(L.list); if (was) listenStart(); else render(); }
  function listenPaint() {
    var bar = document.getElementById("nowbar"); if (bar) bar.innerHTML = nowbarInner();
    var el = document.getElementById("pl-step"); if (!el) return;
    var t = itemText(L.list[L.idx]);
    el.textContent = (L.idx + 1) + " / " + L.list.length + (L.phase ? " · " + L.phase : "");
    document.getElementById("pl-en").innerHTML = wordify(t.en);
    document.getElementById("pl-ko").textContent = t.ko;
    document.getElementById("pl-who").textContent = t.title ? t.title + " · " + t.who : "";
    document.getElementById("pl-timer").textContent = timerLabel();
  }
  function timerLabel() { if (!L.endAt || !L.on) return L.timer ? L.timer + "분 뒤 자동 종료" : ""; var m = Math.max(0, Math.ceil((L.endAt - Date.now()) / 60000)); return m + "분 뒤 자동 종료"; }
  function shuffle(a) { if (a.keep) return a; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* 잠금 화면·블루투스·차량 버튼으로 조작 */
  function setMediaHandlers() {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.setActionHandler("play", function () { if (!L.on) listenStart(); });
      navigator.mediaSession.setActionHandler("pause", function () { listenPause(); render(); });
      navigator.mediaSession.setActionHandler("nexttrack", function () { listenJump(1); });
      navigator.mediaSession.setActionHandler("previoustrack", function () { listenJump(-1); });
    } catch (e) {}
  }
  function updateMedia(t) {
    if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: t.en, artist: t.ko, album: "MWC 필수 영어 · " + srcName(L.src), artwork: [{ src: "icon-512.png", sizes: "512x512", type: "image/png" }] });
      navigator.mediaSession.playbackState = "playing";
    } catch (e) {}
  }

  /* ================= 공통 UI ================= */
  /* ================= 단어 뜻 ================= */
  var GLOSS = window.MWC_GLOSS || {};
  var WORD_RE = /([A-Za-z][A-Za-z0-9'\u2019+\-]*)/;
  function glossOf(w) {
    w = w.toLowerCase().replace(/\u2019/g, "'").replace(/-$/, "");
    return GLOSS[w] || GLOSS[w.replace(/'s$/, "")] || GLOSS[w.replace(/s$/, "")] || null;
  }
  function wordify(text) {
    return String(text).split(WORD_RE).map(function (part, i) {
      if (i % 2 === 0) return esc(part);
      return glossOf(part) ? '<span class="gw" data-w="' + esc(part) + '">' + esc(part) + "</span>" : esc(part);
    }).join("");
  }
  /* 문장 뜻 풀이: 덩어리별 뜻 + 왜 이런 뜻인지 */
  var BKD = window.MWC_BREAK || {};
  var BK_OPEN = {};
  function breakHTML(id, compact) {
    var b = BKD[id]; if (!b) return "";
    return '<div class="brk' + (compact ? " compact" : "") + '"><div class="bk-title">🧩 뜻 풀이</div><div class="bk-chunks">' +
      b.c.map(function (x) { return '<span class="bk-c"><b>' + esc(C.fill(x[0], CFG)) + "</b><span>" + esc(C.fill(x[1], CFG)) + "</span></span>"; }).join('<span class="bk-plus">+</span>') + "</div>" +
      (b.t ? '<p class="bk-tip">💡 ' + esc(C.fill(b.t, CFG)) + "</p>" : "") + "</div>";
  }
  function showWord(el) {
    var w = el.dataset.w, g = glossOf(w);
    if (!g) return;
    closeWord();
    el.classList.add("on");
    var pop = document.createElement("div");
    pop.className = "wpop"; pop.id = "wpop";
    pop.innerHTML = '<div class="wp-in"><div class="wp-top"><b>' + esc(w.replace(/-$/, "")) + '</b><span class="wp-pr">' + esc(g[1]) + '</span></div><p class="wp-ko">' + esc(g[0]) + "</p>" +
      '<div class="wp-acts"><button class="chip" data-wsay="' + esc(w) + '">▶ 발음 듣기</button><button class="chip" data-wclose="1">닫기</button></div></div>';
    document.body.appendChild(pop);
    if (!L.on) speakWord(w);
    log("단어 뜻", "", w);
  }
  function speakWord(w) { stopAll(); tts(w.replace(/-$/, ""), "en", 0.8); }
  function closeWord() {
    var p = document.getElementById("wpop"); if (p) p.remove();
    var on = document.querySelectorAll(".gw.on"); for (var i = 0; i < on.length; i++) on[i].classList.remove("on");
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest && t.closest("#wpop")) {
      var sb = t.closest("[data-wsay]");
      if (sb) speakWord(sb.dataset.wsay); else if (t.closest("[data-wclose]")) closeWord();
      e.stopPropagation(); e.preventDefault(); return;
    }
    var w = t.closest && t.closest(".gw");
    if (w && !w.closest(".show")) { e.stopPropagation(); e.preventDefault(); showWord(w); return; }
    closeWord();
  }, true);
  window.addEventListener("hashchange", closeWord);

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function stars(n) { return n === 1 ? "★★★" : n === 2 ? "★★" : "★"; }
  var PRI_NAME = { 1: "필수", 2: "중요", 3: "참고" };
  function priBadge(n) { return '<span class="pri p' + n + '">' + PRI_NAME[n] + " " + stars(n) + "</span>"; }
  function toast(msg) { Array.prototype.forEach.call(document.querySelectorAll(".toast"), function (t) { t.remove(); }); var el = document.createElement("div"); el.className = "toast"; el.textContent = msg; document.body.appendChild(el); setTimeout(function () { el.remove(); }, 2200); }
  function go(h) { if (location.hash === "#" + h) render(); else location.hash = h; }
  function topPause(title, act) { return '<div class="top"><button class="back" data-act="back" aria-label="뒤로">‹</button><h1>' + esc(title) + '</h1><button class="pausebtn" data-act="' + act + '">그만하기</button></div>'; }
  function top(title) { return '<div class="top"><button class="back" data-act="back" aria-label="뒤로">‹</button><h1>' + esc(title) + "</h1></div>"; }
  function nowbarInner() {
    if (!L.on) return "";
    var t = itemText(L.list[L.idx]);
    return '<button class="nb-main" data-go="listen"><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="nb-tx">' + esc(t.en) + '</span></button><button class="nb-stop" data-act="ltoggle" aria-label="일시정지">❚❚</button>';
  }
  function hashPin(p) { var h = 0; for (var i = 0; i < p.length; i++) h = (h * 31 + p.charCodeAt(i)) >>> 0; return "h" + h; }
  function pinOk(p) { return S.settings.pinHash ? hashPin(p) === S.settings.pinHash : p === String(CFG.initialPin); }

  /* ================= 잠금 ================= */
  var pinBuf = "";
  function viewLock() {
    var dots = ""; for (var i = 0; i < 4; i++) dots += '<i class="' + (i < pinBuf.length ? "on" : "") + '"></i>';
    var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];
    return '<div class="lock"><div><p class="hero-title">비밀번호를 입력하세요</p><p class="hero-sub">MWC 필수 영어</p><p class="small muted" style="margin:8px 0 0">처음 여는 기기에서는 꼭 비밀번호를 물어요. 한 번 풀면 이 기기에서는 30일 동안 다시 묻지 않아요.</p></div><div class="dots" id="dots">' + dots + '</div><div class="pad">' +
      keys.map(function (k) { return k ? '<button data-act="pin" data-k="' + k + '" aria-label="' + (k === "⌫" ? "지우기" : k) + '">' + k + "</button>" : "<span></span>"; }).join("") + "</div></div>";
  }
  function pressPin(k) {
    if (k === "⌫") pinBuf = pinBuf.slice(0, -1); else if (pinBuf.length < 4) pinBuf += k;
    if (pinBuf.length === 4) {
      if (pinOk(pinBuf)) { try { localStorage.setItem("mwc-unlocked", String(Date.now())); } catch (e) {} pinBuf = ""; unlocked = true; log("접속", "", "잠금 해제"); render(); syncNow(); return; }
      render(); var d = document.getElementById("dots"); if (d) d.classList.add("shake"); pinBuf = ""; setTimeout(render, 400); return;
    }
    render();
  }

  /* ================= 홈 ================= */
  var CHEERS = ["오늘도 30분이면 충분해요", "매일 조금씩이 가장 빨라요", "어제보다 한 문장 더", "현장에서 웃으며 말하는 날을 위해", "포기하지 않으면 반드시 돼요"];
  function viewHome() {
    var days = dayNum(eventDate()) - dayNum();
    var st = stage(), sk = streak(), d = dayAll(today());
    var due = dueList().length, nl = Math.min(newLeftToday(), newList().length), todo = due + nl;
    var weak = weakList().length;
    var mustAll = ALL.filter(function (p) { return p.pri === 1; });
    var mg = progOf(mustAll), mustLearned = mg.done, pct = mg.pct;
    var lmin = Math.round(d.listenSec / 60);
    var rv = revLeft(), dl = drillLeft();
    var goals =
      (rv ? goalRow(false, (rv.title || (rv.extra ? "추가 연습" : "오늘 복습")) + " 이어서", rv.done + "개 했어요 · " + rv.queue.length + "개 남음 · 멈춘 곳부터", "review", "이어서") :
      goalRow(todo === 0 && d.reviews > 0, "오늘 복습", todo ? todo + "개 · 약 " + Math.max(3, Math.round(todo * 0.7)) + "분" : d.reviews ? d.reviews + "개 완료" : "더 연습할 수 있어요", "review", todo ? "시작" : "더 하기")) +
      goalRow(lmin >= 15, "틀어놓고 듣기 15분", lmin + "분 들었어요 · 이동, 운전, 쉴 때", "listen", "재생") +
      (dl ? goalRow(false, "집중 암기 이어서", dl.i + "개 했어요 · " + (dl.ids.length - dl.i) + "개 남음", "drill", "이어서") : weak ? goalRow(false, "못 외운 문장 집중 암기", weak + "개 남았어요", "drill", "시작") : "");
    return '<div class="home"><section class="col">' +
      '<div><p class="eyebrow">' + (days > 0 ? "MWC D-" + days : days === 0 ? "오늘 MWC 개막" : "MWC 현장") + (sk ? ' · <span class="fire">🔥 ' + sk + "일 연속</span>" : "") + '</p>' +
      '<p class="hero-title">' + esc(CFG.meEn) + "님, " + CHEERS[dayNum() % CHEERS.length] + "</p></div>" +
      installCard(false) + syncBanner() +
      (days <= 14 && OFF.have !== null && OFF.have < OFF.total ? '<button class="card sync-bn warn" data-go="settings"><b>📶 출장 전 음성 미리 받기</b><span>전시장 와이파이가 끊겨도 소리가 나오게, 와이파이에서 한 번 받아 두세요 ›</span></button>' : "") +
      '<div class="card goals"><h2>오늘의 목표</h2>' + goals + "</div>" +
      '<button class="card stage" data-go="plan"><span class="stage-top"><span class="pill">' + (st.idx + 1) + "/" + DATA.plan.length + "단계</span><b>" + esc(st.title) + '</b><span class="chev">›</span></span>' +
      '<span class="muted small">' + esc(st.goal) + (st.idx < DATA.plan.length - 1 ? " · " + mmdd(st.until) + "까지" : "") + "</span></button>" +
      '<button class="card must-card" data-go="must"><div class="dday"><div><h2>필수 문장 마스터 <span class="chev">›</span></h2><span class="muted small">★★★ ' + mustAll.length + "개 · 외움 " + mustLearned + " · 익히는 중 " + mg.ing + "</span></div>" +
      '<span class="num">' + pct + '%</span></div>' + progBar(mg) +
      '<div class="stats"><div><b>' + ALL.filter(function (p) { return isLearned(p.id); }).length + '</b><span>외운 문장</span></div><div><b>' + d.reviews + '</b><span>오늘 복습</span></div><div><b>' + lmin + '분</b><span>오늘 듣기</span></div></div></button>' +
      '</section><div class="menu">' +
      '<button class="row" data-act="listenfrom" data-v="mix" data-mode="immerse"><span class="ic">🎧</span><span class="tx"><b>평소에 틀어두기</b><span>영업 현장 대화와 고객이 자주 하는 말. 일하면서 배경처럼</span></span><span class="chev">›</span></button>' +
      menuRow("must", "★", "주요 표현 점검", "꼭 외울 필수 " + mustAll.length + "개. 못 외운 것만 골라 점검") +
      menuRow("listen", "▶", "틀어놓고 듣기", "운전, 이동, 잠잘 때. 화면을 꺼도 들려요") +
      menuRow("cards", "!", "현장 카드", "행사 당일, 말 대신 화면을 보여주세요") +
      menuRow("cats", "가", "상황별 문장", ALL.length + "개 문장, " + DATA.categories.length + "개 상황") +
      menuRow("talks", "💬", "상황 대화", DLG.length + "개 대화, 여러 나라 억양") +
      menuRow("patterns", "≡", "핵심 패턴", "패턴 하나로 문장 여러 개를 외워요") +
      menuRow("drill", "◎", "집중 암기", weak ? "못 외운 문장 " + weak + "개" : "끊어 외우기, 빈칸 채우기") +
      menuRow("starred", "☆", "즐겨찾기", Object.keys(S.stars).length + "개") +
      menuRow("settings", "⚙", "설정", "화면 색, 비밀번호, 앱 설치, 하루 분량") +
      menuRow("guide", "?", "사용법", "처음이라면 1분만 보세요") +
      "</div></div>";
  }
  function syncBanner() {
    if (!sheetUrl()) return "";
    if (S.sync.ok === "old") return '<button class="card sync-bn warn" data-go="sheet"><b>🔄 기기 동기화 켜기</b><span>시트 코드를 한 번만 업데이트하면 휴대폰·PC·탭 진도가 같아져요 ›</span></button>';
    return "";
  }
  function goalRow(done, t, s, h, btn) {
    return '<div class="goal' + (done ? " done" : "") + '"><span class="check" aria-hidden="true">' + (done ? "✓" : "") + '</span><span class="tx"><b>' + esc(t) + "</b><span>" + esc(s) + '</span></span><button class="mini" data-go="' + h + '">' + btn + "</button></div>";
  }
  function menuRow(h, ic, t, s) {
    return '<button class="row" data-go="' + h + '"><span class="ic">' + ic + '</span><span class="tx"><b>' + esc(t) + "</b><span>" + esc(s) + '</span></span><span class="chev">›</span></button>';
  }

  /* ================= 계획 ================= */
  function viewPlan() {
    var cur = stage().idx, start = dayNum("2026-11-28");
    return top("MWC까지 계획") +
      '<div class="card"><h2>하루 30분이면 돼요</h2><p class="muted" style="margin:6px 0 0">① 오늘 복습 10~15분: 새 문장 ' + S.settings.newPerDay + "개와 다시 볼 문장<br>② 틀어놓고 듣기 15분 이상: 출퇴근, 운전, 잠들기 전<br>③ 몰라요를 누른 문장은 그 자리에서 집중 암기<br><br>하루 빼먹어도 괜찮아요. 다음 날 복습만 하면 그대로 이어져요.</p></div>" +
      '<div class="timeline">' + DATA.plan.map(function (p, i) {
        var from = i === 0 ? start : dayNum(DATA.plan[i - 1].until) + 1;
        var range = i === DATA.plan.length - 1 ? mmdd(dateOf(from)) + " ~ 행사 당일" : mmdd(dateOf(from)) + " ~ " + mmdd(p.until);
        var cats = p.focus.map(function (f) { return CAT[f] ? CAT[f].name : f; }).join(", ");
        return '<div class="tl' + (i === cur ? " now" : i < cur ? " past" : "") + '"><span class="tl-dot"></span><div class="tl-body"><span class="small muted">' + range + (i === cur ? " · 지금 여기" : "") + "</span><b>" + esc(p.title) + "</b><span>" + esc(p.goal) + "</span>" + (cats ? '<span class="small muted">' + esc(cats) + "</span>" : "") + "</div></div>";
      }).join("") + "</div>";
  }

  /* ================= 상황 목록 / 문장 ================= */
  function viewCats() {
    return top("상황별 문장") + '<div class="menu">' + DATA.categories.map(function (c) {
      var ps = ALL.filter(function (p) { return p.cat === c.id; }), l = ps.filter(function (p) { return isLearned(p.id); }).length;
      var mu = ps.filter(function (p) { return p.pri === 1; }), ml = mu.filter(function (p) { return isLearned(p.id); }).length;
      return '<button class="row" data-go="cat/' + c.id + '"><span class="tx"><b>' + esc(c.name) + "</b><span>" + esc(c.desc) + '</span><span class="pri p1 inl">필수 ' + ml + "/" + mu.length + "</span></span>" + '<span class="pill' + (l === ps.length ? " good" : "") + '">' + l + "/" + ps.length + '</span><span class="chev">›</span></button>';
    }).join("") + "</div>";
  }
  function phraseCard(p) {
    var pt = patternOf(p.en);
    return '<div class="phrase"><span class="stars" aria-label="중요도">' + priBadge(p.pri) + (isLearned(p.id) ? ' <span class="pill good">외움</span>' : stepOf(p.id) && !isWeak(p.id) ? ' <span class="pill">익히는 중 ' + stepOf(p.id) + "/3</span>" : isWeak(p.id) ? ' <span class="pill warn">집중</span>' : "") + "</span>" +
      '<div class="en">' + wordify(p.en) + '</div><div class="ko">' + esc(p.ko) + '</div><div class="pr">' + esc(p.pr) + "</div>" +
      (p.note ? '<div class="note">' + esc(p.note) + "</div>" : "") +
      (pt ? '<div class="hook"><b>' + esc(pt[1]) + "</b> = " + esc(pt[2]) + "</div>" : "") +
      (BK_OPEN[p.id] ? breakHTML(p.id) : "") +
      '<div class="acts"><button class="chip" data-act="play" data-id="' + p.id + '">▶ 듣기</button>' + loopBtn(p.id) + '<button class="chip" data-act="slow" data-id="' + p.id + '">천천히</button>' +
      (BKD[p.id] ? '<button class="chip bk' + (BK_OPEN[p.id] ? " on" : "") + '" data-act="bk" data-id="' + p.id + '">🧩 뜻 풀이</button>' : "") +
      '<button class="chip" data-go="drill/' + p.id + '">외우기</button>' +
      '<button class="chip" data-act="showone" data-id="' + p.id + '">보여주기</button>' +
      '<button class="chip star' + (S.stars[p.id] ? " on" : "") + '" data-act="star" data-id="' + p.id + '" aria-label="즐겨찾기">' + (S.stars[p.id] ? "★" : "☆") + "</button></div></div>";
  }
  var CATF = "all";
  function viewCat(id) {
    var c = CAT[id]; if (!c) return viewCats();
    var ps = ALL.filter(function (p) { return p.cat === id; });
    var shown = CATF === "must" ? ps.filter(function (p) { return p.pri === 1; }) : ps;
    return top(c.name) + '<p class="muted" style="margin:0">' + esc(c.desc) + "</p>" + priLegend() +
      '<div class="seg">' + [["all", "전체 " + ps.length], ["must", "필수만 " + ps.filter(function (p) { return p.pri === 1; }).length]].map(function (x) { return '<button class="' + (CATF === x[0] ? "on" : "") + '" data-act="catf" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>" +
      '<div class="plist">' + shown.map(phraseCard).join("") + "</div>" +
      '<div class="dock"><div><button class="btn" data-act="listenfrom" data-v="' + id + '">▶ 이 상황 전체 틀어놓기</button></div></div>';
  }
  function priLegend() {
    return '<div class="legend"><span class="lg">' + priBadge(1) + " 출장 전 반드시 외우기</span><span class=\"lg\">" + priBadge(2) + " 들으면 알아듣기</span></div>";
  }

  /* ================= 주요 표현 점검 (필수만 모아서) ================= */
  var M = { f: "todo", hide: true, open: {} };
  function mustIds(onlyTodo) { return ALL.filter(function (p) { return p.pri === 1 && (!onlyTodo || !isLearned(p.id)); }).map(function (p) { return p.id; }); }
  function viewMust() {
    var all = ALL.filter(function (p) { return p.pri === 1; });
    var g = progOf(all), done = g.done, left = g.left, pct = g.pct;
    var list = all.filter(function (p) { return M.f === "all" || (M.f === "done" ? isLearned(p.id) : !isLearned(p.id)); });
    var body = DATA.categories.map(function (c) {
      var ps = list.filter(function (p) { return p.cat === c.id; });
      if (!ps.length) return "";
      var tot = all.filter(function (p) { return p.cat === c.id; }), tl = tot.filter(function (p) { return isLearned(p.id); }).length;
      return '<div class="mgroup"><div class="mg-head"><b>' + esc(c.name) + '</b><span class="pill' + (tl === tot.length ? " good" : "") + '">' + tl + "/" + tot.length + "</span></div>" +
        ps.map(function (p) {
          var open = !M.hide || M.open[p.id], lv = isLearned(p.id), sp = stepOf(p.id);
          return '<button class="mrow' + (lv ? " ok" : sp ? " part" : "") + '" data-act="mtap" data-id="' + p.id + '"><span class="m-dot" aria-hidden="true">' + (lv ? "✓" : sp ? sp + "/3" : "") + '</span><span class="m-tx"><b>' + esc(p.ko) + "</b>" +
            (open ? '<span class="m-en">' + wordify(p.en) + '</span><span class="m-pr">' + esc(p.pr) + "</span>" : '<span class="m-hid">눌러서 영어 확인</span>') + "</span></button>";
        }).join("") + "</div>";
    }).join("");
    return top("주요 표현 점검") +
      '<div class="card"><div class="dday"><div><h2>필수 ' + all.length + "개</h2><span class=\"muted small\">" + done + "개 외움 · " + g.ing + "개 익히는 중</span></div><span class=\"num\">" + pct + '%</span></div>' + progBar(g) +
      '<p class="muted small" style="margin:10px 0 0">이 목록이 출장 전에 꼭 외울 전부예요. 한국어를 보고 영어가 바로 떠오르면 외운 거예요. 오래 기억하도록 복습에서 <b>"알아요"를 3번</b>(오늘 → 내일 → 이틀 뒤) 받으면 ✓ 외움이 돼요. <b>1/3, 2/3</b>은 익히는 중이고, 진도율에도 조금씩 반영돼요.</p>' +
      '<div class="btns" style="margin-top:12px">' + (left ? '<button class="btn" data-act="mustreview">못 외운 필수 점검 (' + Math.min(20, left) + "개씩)</button>" : '<button class="btn" data-act="mustreview">필수 다시 점검 (20개씩)</button>') +
      '<button class="btn soft" data-act="listenfrom" data-v="must">▶ 필수만 틀어놓기</button></div></div>' +
      '<div class="seg">' + [["todo", "못 외움 " + left], ["done", "외움 " + done], ["all", "전체 " + all.length]].map(function (x) { return '<button class="' + (M.f === x[0] ? "on" : "") + '" data-act="mustf" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>" +
      '<label class="toggle"><input type="checkbox" data-act="musthide"' + (M.hide ? " checked" : "") + '> 영어 가리고 스스로 점검하기</label>' +
      (body || '<div class="empty"><b>' + (M.f === "todo" ? "필수 표현을 모두 외웠어요!" : "아직 외운 문장이 없어요") + "</b>" + (M.f === "todo" ? "출장 전까지 가끔 \"필수만 틀어놓기\"로 유지하세요." : "복습을 하면 여기에 모여요.") + "</div>");
  }

  function viewStarred() {
    var ps = ALL.filter(function (p) { return S.stars[p.id]; });
    return top("즐겨찾기") + (ps.length ? '<div class="plist">' + ps.map(phraseCard).join("") + '</div><div class="dock"><div><button class="btn" data-act="listenfrom" data-v="star">▶ 즐겨찾기 틀어놓기</button></div></div>'
      : '<div class="empty"><b>아직 없어요</b>문장 카드의 ☆ 버튼을 누르면 여기에 모여요.</div>');
  }

  /* ================= 핵심 패턴 ================= */
  function viewPatterns() {
    var groups = [];
    PATTERNS.forEach(function (pt) {
      var ex = ALL.filter(function (p) { return patternOf(p.en) === pt; });
      if (ex.length >= 2) groups.push({ pt: pt, ex: ex });
    });
    groups.sort(function (a, b) { return b.ex.length - a.ex.length; });
    return top("핵심 패턴") + '<p class="muted" style="margin:0">문장을 통째로 외우기 전에 앞부분 패턴을 먼저 익히면, 뒷말만 바꿔 끼우면 돼요. 많이 쓰는 순서예요.</p>' +
      '<div class="plist">' + groups.map(function (g) {
        return '<div class="card pattern"><div class="pt-head"><b>' + esc(g.pt[1]) + '</b><span class="pill">' + g.ex.length + '문장</span></div><p class="pt-ko">' + esc(g.pt[2]) + "</p>" +
          g.ex.slice(0, 5).map(function (p) { return '<button class="ex" data-act="play" data-id="' + p.id + '"><span class="ex-ic">▶</span><span class="ex-tx"><b>' + esc(p.en) + "</b><small>" + esc(p.ko) + "</small></span></button>"; }).join("") + "</div>";
      }).join("") + "</div>";
  }

  /* ================= 복습 ================= */
  var R = null;
  /* 중간에 그만둬도 오늘 안에는 멈춘 곳부터 이어서 (기기에 저장) */
  function saveRev() {
    S.rev = R && R.queue.length ? { date: today(), queue: R.queue.slice(), total: R.total, done: R.done, extra: R.extra, title: R.title || "" } : null;
    save();
  }
  function revLeft() { return S.rev && S.rev.date === today() && S.rev.queue && S.rev.queue.length ? S.rev : null; }
  function startReview() {
    var rv = revLeft();
    if (rv) {
      var qq = rv.queue.filter(function (id) { return BY_ID[id]; });
      if (qq.length) { R = { queue: qq, total: rv.total, shown: false, done: rv.done, extra: rv.extra, title: rv.title, resumed: rv.done > 0 }; return; }
    }
    var q = dueList().map(function (p) { return p.id; }).concat(newList().slice(0, newLeftToday()).map(function (p) { return p.id; }));
    var extra = !q.length;
    if (extra) q = ALL.slice().sort(function (a, b) { var ca = S.cards[a.id], cb = S.cards[b.id]; return (ca ? ca.box : 0) - (cb ? cb.box : 0) || a.pri - b.pri; }).slice(0, 10).map(function (p) { return p.id; });
    R = { queue: q, total: q.length, shown: false, done: 0, extra: extra };
  }
  function viewReview() {
    if (!R) startReview();
    if (!R.queue.length) {
      var r = R, sk = streak(); R = null; S.rev = null; save();
      return top("오늘 복습") + '<div class="flash"><p class="big-emoji" aria-hidden="true">🎉</p><p class="q">' + r.done + '문장 복습 완료!</p><p class="muted">' + (sk > 1 ? sk + "일 연속이에요. 이대로만 가면 돼요." : "내일 다시 보면 훨씬 오래 기억나요.") + "</p></div>" +
        '<div class="btns"><button class="btn" data-act="listenfrom" data-v="today">방금 문장 틀어놓고 듣기</button>' + (weakList().length ? '<button class="btn soft" data-go="drill">못 외운 문장 집중 암기</button>' : "") + '<button class="btn gray" data-go="home">홈으로</button></div>';
    }
    var p = BY_ID[R.queue[0]], c = S.cards[p.id];
    var label = !c ? "새 문장" : c.box === 0 ? "다시 보기" : c.box < 3 ? "복습 · 외움 " + c.box + "/3" : "복습 · 외움 ✓";
    var head = topPause((R.title ? R.title + " " : R.extra ? "추가 연습 " : "오늘 복습 ") + (R.done + 1) + " / " + R.total, "pauserev") + '<div class="bar wide"><i style="width:' + Math.round(R.done / R.total * 100) + '%"></i></div>' +
      (R.resumed ? '<p class="resume-note">지난번 멈춘 곳부터 이어서 해요 · ' + R.done + "개 했어요</p>" : "");
    var pt = patternOf(p.en);
    if (!R.shown) {
      return head + '<div class="flash"><span class="tag">' + label + " · " + esc(p.catName) + "</span>" + priBadge(p.pri) + '<p class="q">' + esc(p.ko) + "</p>" +
        (!c ? '<p class="hint">처음 보는 문장이에요. 정답을 보고 세 번 들으며 익히세요</p>' : '<p class="hint">영어로 어떻게 말할까요? 속으로 떠올려 보세요</p>') +
        (c && pt ? '<p class="hint-pt">힌트: ' + esc(pt[1]) + "</p>" : "") + "</div>" +
        '<div class="dock"><div><button class="btn" data-act="reveal">정답 보기</button></div></div>';
    }
    return head + '<div class="flash"><span class="tag">' + label + " · " + esc(p.catName) + "</span>" + priBadge(p.pri) + '<p class="muted" style="margin:0">' + esc(p.ko) + '</p><p class="a">' + wordify(p.en) + '</p><p class="pr">' + esc(p.pr) + "</p>" + breakHTML(p.id, true) +
      (pt ? '<p class="hook center"><b>' + esc(pt[1]) + "</b> = " + esc(pt[2]) + "</p>" : "") +
      (p.note ? '<p class="small accent" style="margin:0">' + esc(p.note) + "</p>" : "") +
      '<div class="chips center"><button class="chip" data-act="play" data-id="' + p.id + '">▶ 다시 듣기</button>' + loopBtn(p.id) + '<button class="chip" data-act="slow" data-id="' + p.id + '">천천히</button></div></div>' +
      '<div class="dock"><div class="btns three"><button class="btn grade bad" data-act="grade" data-g="0">몰라요<small>바로 집중 암기</small></button><button class="btn grade mid" data-act="grade" data-g="1">헷갈려요<small>내일 다시</small></button><button class="btn grade ok" data-act="grade" data-g="2">알아요<small>' + nextLabel(p.id) + "</small></button></div></div>";
  }
  function nextLabel(id) { var c = S.cards[id]; if (c && c.due > dayNum()) return dayWord(c.due - dayNum()) + " 확인"; var b = Math.min(c && c.ng >= 2 ? 3 : 5, (c ? c.box : 0) + 1); return dayWord(INTERVAL[b]); }

  /* ================= 집중 암기 =================
   * 1 듣고 이해(3번 듣기 + 패턴 연결) → 2 끊어서 쌓기 → 3 빈칸 채우기 → 4 첫 글자만 보고 → 5 한국어만 보고 떠올리기 */
  var DR = null;
  function saveDrill() {
    S.drl = DR && !DR.from && DR.ids.length > 1 && DR.i < DR.ids.length ? { date: today(), ids: DR.ids.slice(), i: DR.i } : null;
    save();
  }
  function drillLeft() { return S.drl && S.drl.date === today() && S.drl.i < S.drl.ids.length ? S.drl : null; }
  function startDrill(id, from) {
    var dl = drillLeft();
    if (!id && !from && dl) { DR = { ids: dl.ids.filter(function (x) { return BY_ID[x]; }), i: dl.i, step: 0, from: "", reveal: {}, autoPlayed: -1, final: false, resumed: dl.i > 0 }; return; }
    var ids = id ? [id] : weakList().map(function (p) { return p.id; });
    if (!ids.length) ids = ALL.filter(function (p) { var c = S.cards[p.id]; return c && c.box <= 1; }).map(function (p) { return p.id; }).slice(0, 10);
    DR = { ids: ids, i: 0, step: 0, from: from || "", reveal: {}, autoPlayed: -1, final: false };
  }
  var STEP_NAMES = ["듣고 이해하기", "끊어서 쌓기", "빈칸 채우기", "첫 글자만 보고", "한국어만 보고"];
  function viewDrill(arg) {
    if (!DR || (arg && DR.ids.indexOf(arg) < 0)) startDrill(arg, DR && DR.from);
    if (!DR.ids.length) return top("집중 암기") + '<div class="empty"><b>못 외운 문장이 없어요</b>복습에서 "몰라요"를 누른 문장이 여기에 모여요.<br>문장 카드의 "외우기" 버튼으로 아무 문장이나 연습할 수도 있어요.</div>';
    if (DR.i >= DR.ids.length) {
      var n = DR.ids.length; DR = null; S.drl = null; save();
      return top("집중 암기") + '<div class="flash"><p class="big-emoji" aria-hidden="true">💪</p><p class="q">' + n + '문장 집중 암기 완료</p><p class="muted">잠들기 전에 "못 외운 문장"을 틀어 두면 한 번 더 굳어져요.</p></div>' +
        '<div class="btns"><button class="btn" data-act="listenfrom" data-v="weak" data-mode="sleep">못 외운 문장 잠잘 때 듣기</button><button class="btn gray" data-go="home">홈으로</button></div>';
    }
    var p = BY_ID[DR.ids[DR.i]], st = DR.step, pt = patternOf(p.en);
    var dots = STEP_NAMES.map(function (nm, i) { return '<i class="' + (i < st ? "on" : i === st ? "cur" : "") + '"></i>'; }).join("");
    var head = topPause("집중 암기" + (DR.ids.length > 1 ? " " + (DR.i + 1) + " / " + DR.ids.length : ""), "pausedrill") +
      (DR.resumed && DR.step === 0 ? '<p class="resume-note">지난번 멈춘 곳부터 이어서 해요 · ' + DR.i + "개 했어요</p>" : "") +
      '<div class="steps"><div class="stepdots">' + dots + "</div><span>" + (st + 1) + ". " + STEP_NAMES[st] + "</span></div>";
    var body = "", foot = "";
    if (st === 0) {
      if (DR.autoPlayed !== DR.i) { DR.autoPlayed = DR.i; setTimeout(function () { playOne(p.id, "triple"); }, 300); }
      body = '<div class="flash"><p class="muted" style="margin:0">' + esc(p.ko) + '</p><p class="a">' + wordify(p.en) + '</p><p class="pr">' + esc(p.pr) + "</p>" + breakHTML(p.id, true) +
        (pt ? '<p class="hook center"><b>' + esc(pt[1]) + "</b> = " + esc(pt[2]) + "</p>" : "") +
        '<p class="hint">소리를 들으며 입 모양으로 따라 해 보세요. 소리 내지 않아도 돼요.</p><div class="chips center"><button class="chip" data-act="play3" data-id="' + p.id + '">▶ 3번 듣기</button>' + loopBtn(p.id) + '<button class="chip" data-act="slow" data-id="' + p.id + '">천천히</button></div></div>';
      foot = '<button class="btn" data-act="dnext">다음 · 끊어서 쌓기</button>';
    } else if (st === 1) {
      var ch = chunks(p.en), acc = [];
      body = '<div class="card"><p class="muted small" style="margin:0 0 10px">짧은 덩어리부터 하나씩 늘려 가며 들어요. 위에서부터 차례로 눌러 보세요.</p><div class="build">' +
        ch.map(function (x) { acc.push(x); var t = acc.join(" "); return '<button class="buildrow" data-act="say" data-t="' + esc(t) + '"><span class="ex-ic">▶</span><span>' + esc(t) + "</span></button>"; }).join("") + "</div>" +
        '<div class="chunks">' + ch.map(function (x) { return '<span class="chunk">' + esc(x) + "</span>"; }).join('<span class="slash">/</span>') + '</div><p class="ko-under">' + esc(p.ko) + "</p></div>";
      foot = '<button class="btn" data-act="dnext">다음 · 빈칸 채우기</button>';
    } else if (st === 2 || st === 3) {
      var hidden = 0;
      var html = p.en.split(/\s+/).map(function (w, i) {
        var bare = w.replace(/[^A-Za-z']/g, "");
        var hide = st === 3 ? bare.length > 0 : (bare.length > 2 && !STOP.test(bare) && (hidden++ % 2 === 0 || bare.length > 6));
        if (!hide) return '<span class="w">' + esc(w) + "</span>";
        var shown = DR.reveal[i];
        var mask = st === 3 ? w.replace(/([A-Za-z])([A-Za-z']*)/, function (m, a, b) { return a + b.replace(/[A-Za-z']/g, "_"); }) : w.replace(/[A-Za-z']/g, "_");
        return '<button class="w blank' + (shown ? " open" : "") + '" data-act="blank" data-i="' + i + '">' + esc(shown ? w : mask) + "</button>";
      }).join(" ");
      body = '<div class="flash"><p class="muted" style="margin:0">' + esc(p.ko) + '</p><p class="cloze">' + html + '</p><p class="hint">빈칸 단어를 속으로 말한 뒤 눌러서 확인하세요</p><div class="chips center"><button class="chip" data-act="play" data-id="' + p.id + '">▶ 정답 듣기</button></div></div>';
      foot = '<div class="btns two"><button class="btn gray" data-act="dback">한 단계 전으로</button><button class="btn" data-act="dnext">다 맞혔어요</button></div>';
    } else {
      body = DR.final ? '<div class="flash"><p class="muted" style="margin:0">' + esc(p.ko) + '</p><p class="a">' + wordify(p.en) + '</p><p class="pr">' + esc(p.pr) + "</p></div>"
        : '<div class="flash"><span class="tag">마지막 확인</span><p class="q">' + esc(p.ko) + '</p><p class="hint">영어 문장 전체를 속으로 말해 보세요</p></div>';
      foot = DR.final ? '<div class="btns two"><button class="btn grade bad" data-act="dagain">아직이요<small>처음부터 한 번 더</small></button><button class="btn grade ok" data-act="ddone">익혔어요<small>내일 복습에서 확인</small></button></div>'
        : '<button class="btn" data-act="dfinal">정답 보기</button>';
    }
    return head + body + '<div class="dock"><div>' + foot + "</div></div>";
  }

  /* ================= 듣기 화면 ================= */
  function viewListen(src) {
    if (src && src !== L.src) { if (L.on) listenPause(); L.src = src; L.idx = 0; L.list = []; }
    if (!L.list.length) { L.list = srcItems(L.src); if (L.shuffle) shuffle(L.list); }
    var t = itemText(L.list[L.idx]), st = S.settings, m = MODES[st.mode];
    var srcChips = SOURCES.concat(SOURCES.some(function (x) { return x[0] === L.src; }) ? [] : [[L.src, srcName(L.src)]]);
    return top("틀어놓고 듣기") + '<div class="split"><div class="col">' +
      '<div class="player">' + (t.en ? '<span class="step" id="pl-step">' + (L.idx + 1) + " / " + L.list.length + (L.phase ? " · " + L.phase : "") + '</span><span class="small muted" id="pl-who">' + (t.title ? esc(t.title + " · " + t.who) : "") + '</span><div class="en" id="pl-en">' + wordify(t.en) + '</div><div class="ko" id="pl-ko">' + esc(t.ko) + "</div>"
        : '<div class="empty"><b>재생할 문장이 없어요</b>다른 목록을 골라 보세요.</div>') + '<span class="small muted" id="pl-timer">' + timerLabel() + "</span></div>" +
      '<div class="controls"><button class="round" data-act="lprev" aria-label="이전">⏮</button><button class="round big" data-act="ltoggle" aria-label="' + (L.on ? "일시정지" : "재생") + '">' + (L.on ? "❚❚" : "▶") + '</button><button class="round" data-act="lnext" aria-label="다음">⏭</button></div>' +
      '<p class="small muted center" style="margin:0">' + (MAN ? "화면을 꺼도 계속 들려요. 잠금 화면, 이어폰, 차량 버튼으로도 넘길 수 있어요." : "지금은 기기 목소리로 읽고 있어요. 이때는 화면을 켜 두세요.") + "</p>" +
      '</div><div class="card opt"><label>언제 들으세요?</label><div class="modes">' +
      Object.keys(MODES).map(function (k) { var x = MODES[k]; return '<button class="mode' + (st.mode === k ? " on" : "") + '" data-act="lmode" data-v="' + k + '"><b>' + x.name + "</b><span>" + x.desc + "</span></button>"; }).join("") + "</div>" +
      '<label>무엇을 들을까요?</label><div class="chips">' + srcChips.map(function (s) { return '<button class="chip' + (L.src === s[0] ? " on" : "") + '" data-act="lsrc" data-v="' + s[0] + '">' + esc(s[1]) + "</button>"; }).join("") + "</div>" +
      '<label>속도</label><div class="seg">' + [[0.85, "느리게"], [1, "보통"], [1.15, "빠르게"]].map(function (x) { return '<button class="' + (st.speed === x[0] ? "on" : "") + '" data-act="lspeed" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>" +
      '<label>자동 종료</label><div class="seg">' + [[0, "끄기"], [15, "15분"], [30, "30분"], [60, "1시간"], [90, "90분"]].map(function (x) { return '<button class="' + (L.timer === x[0] ? "on" : "") + '" data-act="ltimer" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>" +
      '<div class="chips"><button class="chip' + (L.shuffle ? " on" : "") + '" data-act="lshuf">순서 섞기</button></div>' +
      '<p class="small muted" style="margin:0">' + esc(m.desc) + (st.mode === "drive" ? ". 운전 중에는 화면을 보지 마세요." : "") + "</p></div></div>";
  }

  /* ================= 대화 ================= */
  function viewTalks() {
    return top("상황 대화") + '<p class="muted" style="margin:0">실제 상황을 두 사람 목소리로 들려줘요. 상대방은 영국, 인도, 호주, 아일랜드 등 여러 억양이에요. 파란 말풍선이 나예요.</p>' +
      '<div class="menu">' + DLG.map(function (d) { return menuRow("talk/" + d.id, "💬", d.title, d.lines.length + "마디"); }).join("") + "</div>" +
      '<div class="dock"><div><button class="btn" data-act="listenfrom" data-v="dlgall">▶ 모든 대화 이어서 틀어놓기</button></div></div>';
  }
  function viewTalk(id) {
    var d = DLG_BY[id]; if (!d) return viewTalks();
    return top(d.title) + '<p class="muted small" style="margin:0">말풍선을 누르면 그 문장만 들려요.</p><div class="convo">' + d.lines.map(function (l, i) {
      return '<button class="line ' + l.who + '" data-act="talkline" data-i="' + i + '"><span class="who">' + (l.who === "B" ? "나" : "상대방") + '</span><span class="en">' + wordify(l.en) + '</span><span class="ko">' + esc(l.ko) + "</span></button>";
    }).join("") + "</div>" +
      '<div class="dock"><div class="btns two"><button class="btn" data-act="listenfrom" data-v="dlg-' + id + '" data-mode="repeat">▶ 대화만 듣기</button><button class="btn soft" data-act="listenfrom" data-v="dlg-' + id + '" data-mode="basic">뜻과 함께 듣기</button></div></div>';
  }
  function playLine(id, i) {
    var l = DLG_BY[id].lines[i], c = MAN && MAN.dlg[id] ? MAN.dlg[id][i] : {};
    if (L.on) listenPause(); stopAll();
    playStep({ file: c.en, text: l.en, lang: "en", rate: 0.95 });
  }

  /* ================= 현장 카드 ================= */
  /* 원문(자리표시자 포함) 영어로 지정 → 문장 순서가 바뀌어도 안 깨져요 */
  var CARD_GROUPS = [
    ["못 알아들었을 때", ["Could you speak a little more slowly, please?", "Sorry, could you say that again?", "Could you type it on my phone?", "Let me get a colleague who can help you.", "I'm not the right person for that, but let me find someone who is.", "Just to confirm, three o'clock, right?", "Could you send that by text message? It's easier for me."]],
    ["VIP 모시기", ["Welcome, Mr. Lopez. I'm {ME} from LG U+. I'll be looking after you today.", "Let me take you to our meeting room.", "Would you like coffee or tea?", "{VP} will be with you shortly.", "Mr. Lopez, this is {VP}, our Executive Vice President.", "In the meantime, may I show you around our booth?", "Let me walk you out."]],
    ["부사장님 의전", ["Let me introduce {VP}, our Executive Vice President and head of our B2B business.", "Sorry to keep you waiting. {VP} is running a few minutes late.", "{VP} will speak in Korean, and our interpreter will translate.", "I'm sorry to interrupt, but we need to wrap up in five minutes.", "I'm afraid we have to leave for our next meeting.", "I'm very sorry, but {VP}'s schedule has changed.", "We're stuck in traffic. We'll be about ten minutes late.", "Hello, we're from LG U+. We have a meeting at ten with Ms. Garcia.", "Let me call our interpreter."]],
    ["부스", ["Hi, welcome to LG U+!", "Let me check. Please wait here for a moment.", "One of our specialists will walk you through it.", "May I scan your badge?", "Could you leave your business card? We'll follow up with you.", "I'm sorry, I can't comment on that.", "The screen isn't working. Could you take a look?"]],
    ["이동", ["To Fira Gran Via, please.", "Please take me to this address.", "How long will it take?", "Where is Hall {HALL}?", "Could you call a taxi for us?", "Please wait here. We'll be back in ten minutes.", "Excuse me, could we get through, please?", "Where's the nearest restroom?"]],
    ["공항·호텔", ["I'm here on business, for MWC.", "Five days. I'm staying at this hotel.", "We're checking in for {VP}. The reservation is under LG U+.", "Where can I pick up my MWC badge?", "We'd like to check out, please.", "Could I get an invoice with our company name on it?", "To the airport, please. Terminal 1.", "We'd like to check in for our flight to Seoul."]],
    ["긴급", ["Please help me.", "My wallet was stolen.", "I need a doctor.", "Please call an ambulance.", "I lost my badge.", "{VP} isn't feeling well. Is there a doctor nearby?"]]
  ];

  function viewCards() {
    return top("현장 카드") + '<p class="muted" style="margin:0">누르면 큰 글씨와 소리가 함께 나와요. 휴대폰을 상대에게 보여주세요.</p>' +
      CARD_GROUPS.map(function (g) {
        return '<div class="cgroup"><h2>' + esc(g[0]) + '</h2><div class="cgrid">' + g[1].map(function (raw) {
          var id = RAW_ID[raw], p = BY_ID[id]; if (!p) return "";
          return '<button class="ccard" data-act="showone" data-id="' + id + '"><b>' + esc(p.en) + "</b><span>" + esc(p.ko) + "</span></button>";
        }).join("") + "</div></div>";
      }).join("");
  }
  function openShow(id) {
    var p = BY_ID[id]; if (!p) return;
    var el = document.createElement("div"); el.className = "show"; el.setAttribute("role", "dialog");
    el.innerHTML = '<button class="close" aria-label="닫기">×</button><div class="en">' + esc(p.en) + '</div><div class="ko">' + esc(p.ko) + '</div><div class="pr">' + esc(p.pr) + '</div><div class="chips center"><button class="chip" data-x="play">▶ 다시 소리 내기</button></div>';
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (b && b.dataset.x === "play") { playOne(id); return; }
      if (b && b.classList.contains("close")) { stopAll(); el.remove(); keepAwake(false); }
    });
    document.body.appendChild(el); keepAwake(true); playOne(id); log("보여주기", id);
  }

  /* ================= 설정 ================= */
  /* ================= 사용법 (처음 한 번 자동으로, 이후 홈·설정에서 다시 보기) ================= */
  var GUIDE_I = 0;
  function guideSeen() { try { return localStorage.getItem("mwc-guide") === "1"; } catch (e) { return true; } }
  function guideDone() { try { localStorage.setItem("mwc-guide", "1"); } catch (e) {} }
  function gBtn(cls, t, s) { return '<span class="g-btn ' + cls + '"><b>' + t + "</b>" + (s ? "<small>" + s + "</small>" : "") + "</span>"; }
  function guideSteps() {
    var must = ALL.filter(function (p) { return p.pri === 1; }).length;
    return [
      { ic: "👋", t: esc(CFG.meEn) + "님, 반가워요", b: "<p>이 앱 하나로 MWC 영어를 준비해요. 하루 30분, 딱 세 가지만 하면 돼요.</p>" +
        '<ol class="g-list"><li><b>오늘 복습</b> 10~15분</li><li><b>틀어놓고 듣기</b> 15분 이상 (출퇴근, 운전, 잠들기 전)</li><li><b>못 외운 문장 집중 암기</b></li></ol>' +
        '<p class="muted">홈 화면 "오늘의 목표"에 그날 할 일이 자동으로 나와요. MWC까지 남은 날에 맞춰 분량을 정해 줘요.</p>' },
      { ic: "📖", t: "오늘 복습", b: "<p>영어가 나오면 먼저 뜻을 떠올려 보고 <b>정답 보기</b>를 누르세요. 그다음 솔직하게 하나를 고르면 돼요.</p>" +
        '<div class="g-demo three">' + gBtn("bad", "몰라요", "바로 집중 암기") + gBtn("mid", "헷갈려요", "내일 다시") + gBtn("ok", "알아요", "며칠 뒤 다시") + "</div>" +
        '<p class="muted">"알아요"를 누른 문장은 1일, 2일, 4일, 7일, 14일 뒤에 다시 나와요. 잊어버릴 때쯤 다시 보여 줘서 오래 남아요.</p>' },
      { ic: "🎯", t: "집중 암기", b: "<p>\"몰라요\"를 누르면 그 문장을 5단계로 외워요.</p>" +
        '<ol class="g-list"><li>세 번 듣기</li><li>덩어리로 끊어서 순서대로 맞추기</li><li>빈칸 채우기</li><li>첫 글자만 보고 말해 보기</li><li>한국어만 보고 영어 떠올리기</li></ol>' +
        '<p class="muted">외울 때까지 복습에 계속 다시 나와요. 기억력 걱정은 앱이 대신 해요.</p>' },
      { ic: "🎧", t: "틀어놓고 듣기", b: "<p>화면을 꺼도 계속 들려요. 이어폰이나 차량 버튼으로 넘길 수 있어요.</p>" +
        '<ul class="g-list"><li><b>평소에 틀어두기</b> (추천): 영업 대화를 영어로만 듣고, 바로 뜻과 함께 한 번 더</li><li><b>운전·이동</b>: 여러 나라 억양으로, 손 안 대고</li><li><b>잠잘 때</b>: 작고 느리게, 타이머로 자동 종료</li><li><b>한→영 퀴즈</b>: 뜻을 듣고 3초 안에 영어 떠올리기</li></ul>' +
        '<p class="muted">홈 화면 맨 위 🎧 버튼 하나면 바로 시작돼요.</p>' },
      { ic: "💬", t: "문장과 대화", b: "<p><b>상황별 문장</b> " + ALL.length + "개, <b>상황 대화</b> " + DLG.length + "개가 있어요.</p>" +
        '<ul class="g-list"><li><span class=\"pri p1\">필수 ★★★</span> 가 꼭 외울 <b>주요 표현 ' + must + "개</b>예요. 홈의 <b>주요 표현 점검</b>에서 못 외운 것만 골라 볼 수 있어요.</li><li><span class=\"pri p2\">중요 ★★</span> 는 들으면 알아듣는 정도면 충분해요</li><li><b>🧩 뜻 풀이</b>는 문장을 덩어리로 나눠 왜 그런 뜻인지 보여줘요. 복습 정답 화면에 항상 나와요</li><li>모르는 <b>영어 단어를 누르면 뜻과 발음</b>이 나와요. <b>🔁 무한 반복</b>은 멈출 때까지 한 문장을 계속 들려줘요</li><li>문장을 누르면 소리가 나와요. ☆로 즐겨찾기, \"외우기\"로 바로 집중 암기</li><li>대화는 실제 상황을 두 사람 목소리로 들려줘요</li><li>공부하다 언제든 오른쪽 위 <b>그만하기</b>를 누르면 저장돼요. 홈에서 <b>이어서</b>를 누르면 멈춘 곳부터 해요</li><li>출장 전에 <b>설정 → 음성 미리 받기</b>를 해 두면 전시장 와이파이가 끊겨도 소리가 나와요</li></ul>" },
      { ic: "📱", t: "행사 당일엔 현장 카드", b: "<p>말이 안 나오면 <b>현장 카드</b>를 누르세요. 큰 글씨로 화면에 뜨고 소리도 같이 나와요. 휴대폰을 상대에게 보여주면 돼요.</p>" +
        '<div class="g-demo card">' + gBtn("", "Could you speak a little more slowly, please?", "조금만 천천히 말씀해 주시겠어요?") + "</div>" +
        '<p class="muted">못 알아들었을 때, VIP 모시기, 부사장님 의전, 이동, 긴급 상황별로 모아 뒀어요.</p>' },
      { ic: "✅", t: "준비 끝!", b: '<ul class="g-list"><li><b>앱으로 설치</b>하면 아이콘 하나로 열리고 와이파이가 약해도 돼요</li><li>화면 색, 비밀번호는 <b>설정</b>에서 바꿔요</li><li>하루 빼먹어도 괜찮아요. 다음 날 복습만 하면 그대로 이어져요</li></ul>' +
        '<p class="muted">이 사용법은 홈 화면 맨 아래 "사용법"에서 언제든 다시 볼 수 있어요.</p>', last: true }
    ];
  }
  function viewGuide() {
    var st = guideSteps(); if (GUIDE_I >= st.length) GUIDE_I = st.length - 1;
    var g = st[GUIDE_I], dots = st.map(function (x, i) { return '<i class="' + (i === GUIDE_I ? "on" : "") + '"></i>'; }).join("");
    return '<div class="guide" id="guide"><div class="g-top"><span class="muted small">' + (GUIDE_I + 1) + " / " + st.length + '</span><button class="g-skip" data-act="gskip">건너뛰기</button></div>' +
      '<div class="g-body"><p class="g-ic" aria-hidden="true">' + g.ic + '</p><h1 class="g-title">' + g.t + "</h1>" + g.b + "</div>" +
      '<div class="dots g-dots">' + dots + "</div></div>" +
      '<div class="dock"><div class="btns two">' +
      (g.last ? '<button class="btn soft" data-act="gend" data-v="home">홈으로</button><button class="btn" data-act="gend" data-v="review">오늘 복습 시작</button>'
        : (GUIDE_I ? '<button class="btn gray" data-act="gprev">이전</button>' : '<button class="btn gray" data-act="gskip">건너뛰기</button>') + '<button class="btn" data-act="gnext">다음</button>') + "</div></div>";
  }
  var gx = null;
  document.addEventListener("touchstart", function (e) { gx = document.getElementById("guide") ? e.touches[0].clientX : null; }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (gx == null || !document.getElementById("guide")) return;
    var dx = e.changedTouches[0].clientX - gx; gx = null;
    if (Math.abs(dx) < 60) return;
    var n = guideSteps().length;
    GUIDE_I = Math.max(0, Math.min(n - 1, GUIDE_I + (dx < 0 ? 1 : -1))); render();
  }, { passive: true });

  /* ================= 앱 설치 ================= */
  var installEvt = null;
  function isStandalone() { return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true; }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); installEvt = e; if (unlocked && (route().name === "home" || route().name === "settings")) render(); });
  window.addEventListener("appinstalled", function () { installEvt = null; log("앱 설치", "", "설치 완료"); toast("설치했어요. 홈 화면의 MWC 영어 아이콘으로 여세요"); render(); });
  function installHelp() {
    var ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(ua)) return "Safari 아래쪽 공유 버튼(□↑) → '홈 화면에 추가'를 누르세요.";
    if (/SamsungBrowser/.test(ua)) return "삼성 인터넷 아래쪽 메뉴(≡) → '현재 페이지 추가' → '홈 화면'을 누르세요.";
    if (/Android/.test(ua)) return "크롬 오른쪽 위 ⋮ → '앱 설치' 또는 '홈 화면에 추가'를 누르세요.";
    return "크롬·엣지 주소창 오른쪽의 설치 아이콘(⊕)을 누르거나, 메뉴 → '앱 설치'를 누르세요.";
  }
  function installCard(inSettings) {
    if (isStandalone()) return inSettings ? '<div class="card"><h2>앱 설치</h2><p class="small muted" style="margin:6px 0 0">이미 앱으로 쓰고 있어요.</p></div>' : "";
    var hidden = false; try { hidden = localStorage.getItem("mwc-install-hide") === "1"; } catch (e) {}
    if (!inSettings && hidden) return "";
    return '<div class="card btns install"><div class="install-top"><img src="icon-192.png" alt="" width="48" height="48"><div><h2>앱으로 설치하기</h2><p class="small muted" style="margin:2px 0 0">홈 화면 아이콘 하나로 바로 열리고, 전시장 와이파이가 약해도 열려요.</p></div></div>' +
      (installEvt ? '<button class="btn" data-act="install">설치하기</button>' : '<p class="small" style="margin:0">' + esc(installHelp()) + "</p>") +
      (inSettings ? "" : '<button class="btn gray" data-act="installhide">나중에</button>') + "</div>";
  }

  /* ================= 화면 색 ================= */
  var THEMES = [["light", "밝게", "#f2f4f6"], ["warm", "따뜻하게", "#f5efe6"], ["sky", "하늘색", "#e9f1fc"], ["dark", "어둡게", "#101012"], ["auto", "기기 설정 따라", "linear-gradient(135deg,#f2f4f6 50%,#101012 50%)"]];
  function curTheme() { try { return localStorage.getItem("mwc-theme") || "light"; } catch (e) { return "light"; } }
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("mwc-theme", t); } catch (e) {}
    var m = document.getElementById("theme-color");
    if (m) m.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#f2f4f6");
  }
  function viewSettings() {
    var st = S.settings;
    var en = voices.filter(function (v) { return /^en/i.test(v.lang); }), ko = voices.filter(function (v) { return /^ko/i.test(v.lang); });
    function opts(list, cur) { return '<option value="">자동 선택</option>' + list.map(function (v) { return '<option' + (v.name === cur ? " selected" : "") + ' value="' + esc(v.name) + '">' + esc(v.name + " (" + v.lang + ")") + "</option>"; }).join(""); }
    var th = curTheme();
    return top("설정") + installCard(true) + offCard() + '<div class="card btns"><h2>사용법</h2><button class="btn soft" data-act="guide">사용법 다시 보기</button></div>' +
      '<div class="card btns"><h2>화면 색</h2><div class="themes">' + THEMES.map(function (t) { return '<button class="theme' + (th === t[0] ? " on" : "") + '" data-act="theme" data-v="' + t[0] + '"><span class="sw" style="background:' + t[2] + '"></span>' + t[1] + "</button>"; }).join("") + "</div></div>" +
      '<div class="card btns"><h2>공부 분량</h2><div class="field"><label for="s-new">하루 새 문장 수</label><select id="s-new">' + [5, 8, 12, 15, 20, 30].map(function (n) { return "<option" + (n === st.newPerDay ? " selected" : "") + ">" + n + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label for="s-date">MWC 시작일</label><input id="s-date" type="date" value="' + esc(eventDate()) + '"></div></div>' +
      '<div class="card"><h2>문장에 들어가는 이름</h2><p class="small muted" style="margin:6px 0 0">부사장님: ' + esc(CFG.vpEn) + " (" + esc(CFG.vpKo) + ")<br>내 이름: " + esc(CFG.meEn) + "<br>부스: Hall " + esc(CFG.hall) + "<br>바꾸려면 Claude에게 알려 주세요. 문장과 음성이 같이 바뀌어요.</p></div>" +
      '<div class="card btns"><h2>구글 시트 기록</h2><p class="small muted" style="margin:0">' + (sheetUrl() ? "연결되어 있어요." + (st.sheetLink ? ' <a href="' + esc(st.sheetLink) + '" target="_blank" rel="noopener">시트 열기</a>' : "") : "아직 연결 전이에요. 복습·듣기 기록을 내 구글 시트에 쌓아요.") + "</p>" +
      (sheetUrl() ? '<div class="sync-row"><span><b>기기 동기화</b><br><span class="small muted">' + (S.sync.ok === "old" ? "시트 코드 업데이트가 필요해요" : S.sync.ok === "fail" ? "마지막 시도 실패 · " + syncAgo() : "마지막 동기화 " + syncAgo()) + '</span></span><button class="mini" data-act="syncnow">지금 맞추기</button></div>' : "") +
      '<button class="btn soft" data-go="sheet">' + (sheetUrl() ? (S.sync.ok === "old" ? "동기화 켜는 방법 보기" : "연결 방법 다시 보기") : "구글 시트 연결하기 (5분)") + "</button>" +
      '<div class="field"><label for="s-sheet">연결 주소</label><input id="s-sheet" type="url" inputmode="url" placeholder="https://script.google.com/macros/s/.../exec" value="' + esc(st.sheetUrl || CFG.sheetUrl) + '"></div>' +
      '<button class="btn soft" data-act="testsheet">연결 테스트</button><p class="small muted" style="margin:0">아직 못 보낸 기록: ' + S.queue.length + "개</p></div>" +
      '<div class="card btns"><h2>비밀번호 바꾸기</h2><div class="field"><label for="s-pin">새 비밀번호 (숫자 4자리)</label><input id="s-pin" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password"></div>' +
      '<button class="btn soft" data-act="setpin">비밀번호 저장</button><p class="small muted" style="margin:0">이 기기에서만 바뀌어요.</p></div>' +
      '<div class="card btns"><h2>기기 목소리</h2><p class="small muted" style="margin:0">음성 파일을 못 불러올 때만 써요.</p><div class="field"><label for="s-env">영어</label><select id="s-env">' + opts(en, st.enVoice) + '</select></div><div class="field"><label for="s-kov">한국어</label><select id="s-kov">' + opts(ko, st.koVoice) + "</select></div></div>" +
      '<div class="btns"><button class="btn" data-act="savesettings">저장</button><button class="btn gray" data-act="lock">잠그기</button><button class="btn gray" data-act="reset">학습 기록 초기화</button></div>';
  }
  /* ================= 전시장 대비: 음성 미리 받기 ================= */
  var OFF = { run: false, have: null, total: 0, fail: 0 };
  function audioFiles() {
    var s = {};
    (function w(o) { for (var k in o) { var v = o[k]; if (typeof v === "string") s[v] = 1; else if (v && typeof v === "object") w(v); } })(MAN || {});
    return Object.keys(s);
  }
  function offCheck() {
    if (!window.caches || !MAN) return Promise.resolve();
    var files = audioFiles();
    return caches.open("mwc-audio").then(function (c) { return c.keys(); }).then(function (keys) {
      var got = {}; keys.forEach(function (k) { var m = k.url.match(/audio\/(x\/[^?]+)$/); if (m) got[m[1]] = 1; });
      OFF.total = files.length; OFF.have = files.filter(function (f) { return got[f]; }).length;
    }).catch(function () {});
  }
  function offText() {
    if (!window.caches) return "이 브라우저는 미리 받기를 지원하지 않아요.";
    if (OFF.have === null) return "확인하는 중이에요…";
    if (OFF.run) return "받는 중 " + OFF.have + " / " + OFF.total + " (" + Math.round(OFF.have / OFF.total * 100) + "%) · 화면을 켜 두세요";
    if (OFF.have >= OFF.total) return "✓ 모든 음성을 받아 뒀어요. 인터넷이 없어도 들려요.";
    return OFF.have + " / " + OFF.total + "개 받아 둠" + (OFF.fail ? " · " + OFF.fail + "개 실패, 다시 눌러 주세요" : "");
  }
  function offCard() {
    if (OFF.have === null) offCheck().then(function () { var el = document.getElementById("off-st"); if (el) el.textContent = offText(); else if (route().name === "settings") render(); });
    var done = OFF.have !== null && OFF.have >= OFF.total;
    return '<div class="card btns"><h2>📶 전시장 대비 · 음성 미리 받기</h2><p class="small muted" style="margin:0">전시장 와이파이는 자주 끊겨요. 출장 전에 와이파이에서 한 번 받아 두면 인터넷 없이도 모든 문장과 대화가 들려요. (약 60MB)</p>' +
      '<p class="small" id="off-st" style="margin:0">' + esc(offText()) + "</p>" +
      (done ? "" : '<button class="btn soft" data-act="offdl"' + (OFF.run ? " disabled" : "") + ">" + (OFF.run ? "받는 중…" : OFF.have ? "남은 음성 받기" : "모든 음성 받기") + "</button>") + "</div>";
  }
  function offDownload() {
    if (OFF.run || !window.caches || !MAN) return;
    OFF.run = true; OFF.fail = 0;
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    var files = audioFiles(), cache;
    function upd() { var el = document.getElementById("off-st"); if (el) el.textContent = offText(); }
    caches.open("mwc-audio").then(function (c) {
      cache = c; return c.keys();
    }).then(function (keys) {
      var got = {}; keys.forEach(function (k) { var m = k.url.match(/audio\/(x\/[^?]+)$/); if (m) got[m[1]] = 1; });
      var todo = files.filter(function (f) { return !got[f]; }), i = 0;
      OFF.total = files.length; OFF.have = files.length - todo.length; upd(); render();
      function worker() {
        if (i >= todo.length) return Promise.resolve();
        var f = todo[i++];
        return fetch("audio/" + f).then(function (r) { if (!r.ok) throw 0; return cache.put("audio/" + f, r); })
          .then(function () { OFF.have++; }, function () { OFF.fail++; }).then(function () { if (OFF.have % 10 === 0) upd(); return worker(); });
      }
      return Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
    }).then(function () {
      OFF.run = false; log("음성 미리 받기", "", OFF.have + "/" + OFF.total);
      toast(OFF.fail ? OFF.fail + "개를 못 받았어요. 다시 눌러 주세요" : "모든 음성을 받아 뒀어요");
      if (route().name === "settings") render();
    }).catch(function () { OFF.run = false; toast("받기에 실패했어요. 인터넷을 확인해 주세요"); render(); });
  }

  /* ================= 구글 시트 연결 안내 ================= */
  var SH = { code: "", msg: "", ok: false };
  function loadSheetCode() {
    if (SH.code) return Promise.resolve(SH.code);
    return fetch("google-sheet/Code.gs", { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (t) { SH.code = t; return t; });
  }
  function viewSheet() {
    var st = S.settings, cur = st.sheetUrl || CFG.sheetUrl;
    function step(n, t, body) { return '<div class="card sstep"><div class="sn">' + n + '</div><div class="sb"><b>' + t + "</b>" + body + "</div></div>"; }
    return top("구글 시트 연결") +
      '<p class="muted" style="margin:0">한 번만 하면 돼요. <b>PC에서</b> 크롬으로 하는 게 가장 쉬워요. 구글에 로그인된 상태로 시작하세요.</p>' +
      (S.sync.ok === "old" ? updateGuide() : "") +
      (cur && SH.ok ? '<div class="card ok-card"><b>✓ 연결됐어요</b>' + (st.sheetLink ? '<a class="btn soft" href="' + esc(st.sheetLink) + '" target="_blank" rel="noopener">내 구글 시트 열기</a>' : "") + "</div>" : "") +
      step(1, "코드 복사하기", '<span>아래 버튼을 누르면 연결용 코드가 복사돼요.</span><button class="btn soft" data-act="sheetcopy">코드 복사</button>' +
        (SH.showCode ? '<textarea class="codebox" readonly>' + esc(SH.code) + "</textarea><span class=\"small muted\">복사가 안 되면 위 칸을 길게 눌러 전체 선택 후 복사하세요.</span>" : "")) +
      step(2, "Apps Script 열고 붙여넣기", '<span>버튼을 누르면 새 프로젝트가 열려요. 원래 있던 글자를 <b>모두 지우고</b> 붙여넣은 뒤, 💾 저장(Ctrl+S)을 누르세요.</span><a class="btn soft" href="https://script.google.com/home/projects/create" target="_blank" rel="noopener">Apps Script 열기</a>') +
      step(3, "웹 앱으로 배포하기", '<ol class="slist"><li>오른쪽 위 파란 버튼 <b>배포</b> → <b>새 배포</b></li><li>왼쪽 ⚙ 톱니 → <b>웹 앱</b> 선택</li><li>다음 사용자 인증 정보로 실행: <b>나</b></li><li>액세스 권한이 있는 사용자: <b>모든 사용자</b></li><li><b>배포</b> 누르기</li></ol>') +
      step(4, "권한 허용하기", '<span><b>액세스 승인</b> → 내 구글 계정 선택. "Google에서 확인하지 않은 앱" 경고가 나오면 정상이에요. 내가 직접 만든 코드라서 그래요.</span><ol class="slist"><li>왼쪽 아래 <b>고급</b></li><li><b>(안전하지 않음)으로 이동</b></li><li><b>허용</b></li></ol>') +
      step(5, "주소 붙여넣고 연결하기", '<span>배포가 끝나면 나오는 <b>웹 앱 URL</b>을 복사(Copy)해서 아래 칸에 붙여넣으세요. https://script.google.com/macros/s/ 로 시작해요.</span>' +
        '<div class="field"><label for="s-sheet2">웹 앱 URL</label><input id="s-sheet2" type="url" inputmode="url" placeholder="https://script.google.com/macros/s/.../exec" value="' + esc(cur) + '"></div>' +
        '<button class="btn" data-act="sheetconnect">연결하기</button>' + (SH.msg ? '<p class="small ' + (SH.ok ? "good-tx" : "bad-tx") + '" style="margin:0">' + esc(SH.msg) + "</p>" : "")) +
      '<p class="small muted" style="margin:0">연결되면 내 구글 드라이브에 "MWC 영어 학습기록" 시트가 생기고, 복습·듣기 기록이 한 줄씩 쌓여요. 이 주소를 Claude에게 보내 주시면 휴대폰, 폴드, 탭 모든 기기에 한 번에 적용해 드려요.</p>';
  }
  function updateGuide() {
    return '<div class="card upd"><h2>🔄 기기 동기화 켜기 (한 번만, 3분)</h2><p class="small muted" style="margin:0">시트 연결은 잘 되고 있어요. 휴대폰·PC·탭 진도를 맞추려면 Apps Script 코드만 새것으로 바꾸면 돼요. 주소는 그대로예요. <b>PC</b>에서 하세요.</p>' +
      '<ol class="slist"><li>아래 <b>새 코드 복사</b></li><li><b>내 Apps Script 열기</b> → 지난번 만든 프로젝트(제목 없는 프로젝트) 클릭</li><li>원래 코드를 <b>모두 지우고</b> 붙여넣기 → 💾 저장(Ctrl+S)</li><li>오른쪽 위 <b>배포 → 배포 관리</b></li><li>✏️ 연필(수정) → 버전: <b>새 버전</b> → <b>배포</b></li><li>권한을 다시 물으면 지난번처럼 <b>허용</b></li><li>이 앱으로 돌아와 <b>동기화 확인</b></li></ol>' +
      '<button class="btn soft" data-act="sheetcopy">새 코드 복사</button>' + (SH.showCode ? '<textarea class="codebox" readonly>' + esc(SH.code) + "</textarea>" : "") +
      '<a class="btn soft" href="https://script.google.com/home" target="_blank" rel="noopener">내 Apps Script 열기</a>' +
      '<button class="btn" data-act="syncnow">동기화 확인</button></div>';
  }
  function sheetConnect() {
    var el = document.getElementById("s-sheet2"), u = el ? el.value.trim() : "";
    if (!/^https:\/\/script\.google(usercontent)?\.com\/.+/.test(u)) { SH.ok = false; SH.msg = "주소가 맞지 않아요. https://script.google.com/macros/s/ 로 시작하는 웹 앱 URL을 넣어 주세요."; render(); return; }
    if (/\/edit(\?|$)|\/home\//.test(u)) { SH.ok = false; SH.msg = "편집 화면 주소예요. 배포 후 나오는 '웹 앱 URL'(끝이 /exec)을 넣어 주세요."; render(); return; }
    S.settings.sheetUrl = u === CFG.sheetUrl ? "" : u; save();
    SH.msg = "연결하는 중이에요..."; SH.ok = false; render();
    fetch(u).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) throw new Error("bad");
      SH.ok = true; SH.msg = "연결됐어요! 지금부터 기록이 시트에 쌓여요.";
      if (j.sheet) S.settings.sheetLink = j.sheet;
      if (!j.sync) S.sync.ok = "old"; save(); log("연결 테스트", "", "OK"); flush(); syncNow().then(render); render();
    }).catch(function () {
      SH.ok = false; SH.msg = "아직 연결이 안 돼요. 3단계에서 '모든 사용자'를 골랐는지, 4단계 권한 허용을 마쳤는지 확인해 주세요. 주소는 저장해 뒀어요.";
      render();
    });
  }

  function readSettings() {
    var st = S.settings;
    function val(id) { var el = document.getElementById(id); return el ? el.value : null; }
    if (val("s-new")) st.newPerDay = +val("s-new");
    if (val("s-date")) st.eventDate = val("s-date") === CFG.eventDate ? "" : val("s-date");
    if (val("s-env") !== null) st.enVoice = val("s-env");
    if (val("s-kov") !== null) st.koVoice = val("s-kov");
    if (val("s-sheet") !== null) { var u = val("s-sheet").trim(); st.sheetUrl = u === CFG.sheetUrl ? "" : u; }
    save();
  }

  /* ================= 라우팅 ================= */
  /* 잠금: 처음 여는 기기는 항상 비밀번호를 물어요. 한 번 풀면 이 기기에서 30일 동안 유지, 설정의 '잠그기'로 바로 잠글 수 있어요 */
  var UNLOCK_DAYS = 30;
  var unlocked = false;
  try { var ut = +localStorage.getItem("mwc-unlocked"); unlocked = ut > 1 && Date.now() - ut < UNLOCK_DAYS * 864e5; } catch (e) {}
  function route() { var h = (location.hash || "#home").slice(1).split("/"); return { name: h[0] || "home", arg: h[1] }; }
  function render() {
    if (!unlocked) { $app.innerHTML = viewLock(); return; }
    var r = route();
    var v = {
      home: viewHome, plan: viewPlan, cats: viewCats, cat: function () { return viewCat(r.arg); }, starred: viewStarred, patterns: viewPatterns,
      review: viewReview, drill: function () { return viewDrill(r.arg); }, listen: function () { return viewListen(r.arg); },
      talks: viewTalks, talk: function () { return viewTalk(r.arg); }, cards: viewCards, settings: viewSettings, guide: viewGuide, must: viewMust, sheet: viewSheet
    }[r.name] || viewHome;
    if (r.name === "home" && !guideSeen()) v = viewGuide; // 처음 한 번은 사용법부터
    $app.innerHTML = v() + (r.name !== "listen" && L.on ? '<div class="nowbar" id="nowbar">' + nowbarInner() + "</div>" : "");
  }
  var lastRoute = route().name;
  window.addEventListener("hashchange", function () {
    var r = route();
    if (r.name === "review" && lastRoute !== "review" && lastRoute !== "drill" && !(R && R.keep)) R = null;
    if (R) R.keep = false;
    if (r.name === "drill" && lastRoute !== "drill" && lastRoute !== "review") DR = null;
    if (!L.on) stopAll();
    lastRoute = r.name; render(); window.scrollTo(0, 0);
  });

  /* ================= 이벤트 ================= */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-go],[data-act]");
    if (!b || b.closest(".show")) return;
    if (b.dataset.go) { go(b.dataset.go); return; }
    var a = b.dataset.act, id = b.dataset.id;
    switch (a) {
      case "back": if (history.length > 1) history.back(); else go("home"); break;
      case "pin": pressPin(b.dataset.k); break;
      case "play": playOne(id); break;
      case "loop": loopOne(id); break;
      case "bk": BK_OPEN[id] = !BK_OPEN[id]; render(); break;
      case "pauserev":
        stopAll(); saveRev(); log("복습", "", "그만하기", R ? R.done + "/" + R.total : "");
        toast(R && R.queue.length ? "여기까지 저장했어요. 홈에서 이어서 할 수 있어요" : "저장했어요"); R = null; go("home"); break;
      case "pausedrill":
        stopAll();
        if (DR && DR.from === "review") { DR = null; saveRev(); R = null; toast("여기까지 저장했어요. 홈에서 이어서 할 수 있어요"); go("home"); break; }
        saveDrill(); DR = null; toast("여기까지 저장했어요. 홈에서 이어서 할 수 있어요"); go("home"); break;
      case "slow": playOne(id, "sl"); break;
      case "play3": playOne(id, "triple"); break;
      case "say": sayText(b.dataset.t, 0.85); break;
      case "star":
        if (S.stars[id]) delete S.stars[id]; else S.stars[id] = true; S.starU[id] = Date.now(); save(); syncSoon();
        b.classList.toggle("on", !!S.stars[id]); b.textContent = S.stars[id] ? "★" : "☆"; break;
      case "showone": openShow(id); break;
      case "reveal": R.shown = true; render(); playOne(R.queue[0], S.cards[R.queue[0]] ? "en" : "triple"); break;
      case "grade":
        var g = +b.dataset.g, cur = R.queue.shift();
        var before = stepOf(cur), early = S.cards[cur] && S.cards[cur].due > dayNum();
        grade(cur, g); R.shown = false; R.resumed = false; stopAll();
        if (g === 2 && early) toast("좋아요 · 외움 " + stepOf(cur) + "/3 그대로 · " + dayWord(S.cards[cur].due - dayNum()) + " 확인하면 올라가요");
        else if (g === 2) { var af = stepOf(cur); toast(af >= 3 && before < 3 ? "🎉 외웠어요! 진도율에 반영됐어요" : af < 3 ? "좋아요 · 외움 " + af + "/3 · " + dayWord(INTERVAL[S.cards[cur].box]) + " 한 번 더 확인" : "외움 유지 · " + dayWord(INTERVAL[S.cards[cur].box]) + " 확인"); }
        if (g === 0) { // 몰라요: 4문장 뒤에 다시 나오고, 지금 바로 집중 암기
          R.queue.splice(Math.min(4, R.queue.length), 0, cur); R.total = Math.max(R.total, R.done + R.queue.length);
          saveRev(); startDrill(cur, "review"); lastRoute = "drill"; location.hash = "drill/" + cur;
        } else { R.done++; saveRev(); render(); }
        break;
      case "dnext": DR.step++; DR.reveal = {}; stopAll(); render(); break;
      case "dback": DR.step = Math.max(0, DR.step - 1); DR.reveal = {}; render(); break;
      case "blank": DR.reveal[b.dataset.i] = true; render(); break;
      case "dfinal": DR.final = true; render(); playOne(DR.ids[DR.i]); break;
      case "dagain": DR.final = false; DR.step = 0; DR.autoPlayed = -1; render(); break;
      case "ddone":
        var did = DR.ids[DR.i], c = S.cards[did];
        if (c) { c.box = Math.max(1, c.box); c.due = Math.max(c.due, dayNum() + (DR.from === "review" ? 0 : 1)); c.last = dayNum(); c.u = Date.now(); }
        else S.cards[did] = { box: 1, due: dayNum() + 1, seen: 1, ok: 0, ng: 0, last: dayNum(), u: Date.now() };
        dToday().drills++; save(); syncSoon(); log("집중 암기", did, "외웠어요"); toast("외움 " + stepOf(did) + "/3 · 복습에서 \"알아요\"를 받으면 올라가요");
        if (DR.from === "review") { DR = null; lastRoute = "review"; location.hash = "review"; break; }
        DR.i++; DR.step = 0; DR.final = false; DR.reveal = {}; DR.resumed = false; saveDrill(); render();
        break;
      case "ltoggle": if (L.on) { listenPause(); render(); } else listenStart(); break;
      case "lprev": listenJump(-1); break;
      case "lnext": listenJump(1); break;
      case "lsrc": listenSetSource(b.dataset.v); break;
      case "lmode":
        S.settings.mode = b.dataset.v; save();
        if (MODES[b.dataset.v].timer && !L.timer) L.timer = MODES[b.dataset.v].timer;
        if (MODES[b.dataset.v].src && L.src !== MODES[b.dataset.v].src) { listenSetSource(MODES[b.dataset.v].src); break; }
        if (L.on) { listenPause(); listenStart(); } else render(); break;
      case "lspeed": S.settings.speed = +b.dataset.v; save(); if (L.on) { listenPause(); listenStart(); } else render(); break;
      case "ltimer": L.timer = +b.dataset.v; L.endAt = L.timer && L.on ? Date.now() + L.timer * 60000 : 0; render(); break;
      case "lshuf": L.shuffle = !L.shuffle; L.list = srcItems(L.src); if (L.shuffle) shuffle(L.list); L.idx = 0; if (L.on) { listenPause(); listenStart(); } else render(); break;
      case "listenfrom":
        if (b.dataset.mode) { S.settings.mode = b.dataset.mode; if (MODES[b.dataset.mode].timer && !L.timer) L.timer = MODES[b.dataset.mode].timer; save(); }
        if (L.on) listenPause();
        L.src = b.dataset.v; L.idx = 0; L.list = srcItems(L.src); if (L.shuffle) shuffle(L.list);
        lastRoute = "listen"; location.hash = "listen"; listenStart(); break;
      case "talkline": playLine(route().arg, +b.dataset.i); break;
      case "testsheet":
        readSettings();
        if (!sheetUrl()) { toast("연결 주소를 먼저 넣어 주세요"); break; }
        log("연결 테스트", "", "OK");
        flush().then(function (ok) { toast(ok ? "보냈어요. 시트에 한 줄이 생겼는지 확인해 보세요" : "보내지 못했어요. 주소와 인터넷을 확인해 주세요"); render(); });
        break;
      case "setpin":
        var v = (document.getElementById("s-pin").value || "").trim();
        if (!/^\d{4}$/.test(v)) { toast("숫자 4자리를 입력해 주세요"); break; }
        S.settings.pinHash = hashPin(v); save(); toast("비밀번호를 바꿨어요"); render(); break;
      case "theme": applyTheme(b.dataset.v); render(); break;
      case "catf": CATF = b.dataset.v; render(); break;
      case "sheetconnect": sheetConnect(); break;
      case "offdl": offDownload(); break;
      case "sheetcopy":
        loadSheetCode().then(function (t) {
          return navigator.clipboard.writeText(t).then(function () { toast("코드를 복사했어요. 2단계로 가세요"); });
        }).catch(function () { SH.showCode = true; render(); toast("아래 칸에서 직접 복사해 주세요"); });
        break;
      case "mustf": M.f = b.dataset.v; render(); break;
      case "musthide": M.hide = b.checked; M.open = {}; render(); break;
      case "mtap": M.open[id] = true; playOne(id); if (M.hide) render(); break;
      case "mustreview":
        // 익히는 중(확인할 날이 된 것 먼저) → 아직 안 본 것 순서로 20개씩
        var mq = mustIds(true); if (!mq.length) mq = mustIds(false);
        var nd = dayNum();
        function mk(x) { var c = S.cards[x]; return !c ? 2 : c.due <= nd ? 0 : 1; }
        mq.sort(function (x, y) { return mk(x) - mk(y) || BY_ID[x].order - BY_ID[y].order; });
        mq = mq.slice(0, 20);
        R = { queue: mq, total: mq.length, shown: false, done: 0, extra: true, title: "필수 점검", keep: true };
        log("필수 점검", "", mq.length + "개"); go("review"); break;
      case "gnext": GUIDE_I++; render(); window.scrollTo(0, 0); break;
      case "gprev": GUIDE_I = Math.max(0, GUIDE_I - 1); render(); window.scrollTo(0, 0); break;
      case "gskip": guideDone(); GUIDE_I = 0; log("사용법", "", "건너뜀"); if (route().name === "home") render(); else go("home"); break;
      case "gend": guideDone(); GUIDE_I = 0; log("사용법", "", "끝까지 봄"); if (b.dataset.v === "home" && route().name === "home") render(); else go(b.dataset.v); break;
      case "guide": GUIDE_I = 0; go("guide"); break;
      case "install":
        if (!installEvt) { toast(installHelp()); break; }
        installEvt.prompt();
        installEvt.userChoice.then(function (r) { if (r.outcome === "accepted") installEvt = null; render(); });
        break;
      case "installhide": try { localStorage.setItem("mwc-install-hide", "1"); } catch (e3) {} toast("설정 화면에서 언제든 설치할 수 있어요"); render(); break;
      case "savesettings": readSettings(); S.settings.u = Date.now(); save(); syncSoon(); toast("저장했어요"); go("home"); break;
      case "syncnow": toast("동기화하는 중이에요"); syncNow(true).then(function (r) { toast(r === "ok" ? "모든 기기와 맞췄어요" : r === "old" ? "시트 코드를 한 번 업데이트해야 해요" : "지금은 동기화가 안 돼요. 인터넷을 확인해 주세요"); render(); }); break;
      case "lock": try { localStorage.removeItem("mwc-unlocked"); } catch (e2) {} unlocked = false; listenPause(); render(); break;
      case "reset":
        if (b.dataset.armed) { S.cards = {}; S.daily = {}; S.other = {}; S.resetAt = Date.now(); save(); syncSoon(); toast("학습 기록을 지웠어요"); go("home"); }
        else { b.dataset.armed = "1"; b.textContent = "한 번 더 누르면 지워져요"; b.classList.add("danger"); }
        break;
    }
  });

  /* ================= 시작 ================= */
  applyTheme(curTheme());
  if (unlocked) log("접속", "", "앱 열기");
  render();
  if (unlocked) syncNow();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(function () {});
})();
