/* MWC 영어 앱: 문장 학습 · 간격 반복 복습 · 연속 듣기 · 대화 듣기 · 보여주기 */
(function () {
  "use strict";

  var DATA = window.MWC_DATA;
  var CFG = window.MWC_CONFIG || {};
  var $app = document.getElementById("app");

  /* ---------- 저장소 ---------- */
  var KEY = "mwc-en-v1";
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  var S = load();
  S.cards = S.cards || {};       // id -> {box, due, seen, ok, ng}
  S.stars = S.stars || {};       // id -> true
  S.settings = Object.assign({
    eventDate: CFG.eventDate || "2027-03-01",
    newPerDay: 15,
    rate: 0.9,
    gap: 1.5,
    pattern: "ekE",
    sheetUrl: CFG.sheetUrl || "",
    enVoice: "",
    koVoice: "",
    pinHash: ""
  }, S.settings || {});
  S.daily = S.daily || {};       // yyyy-mm-dd -> {new, reviews, listenSec}
  S.queue = S.queue || [];       // 시트로 보낼 기록
  S.device = S.device || ("d" + Math.random().toString(36).slice(2, 8));
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------- 문장 목록 ---------- */
  var ALL = [];
  var BY_ID = {};
  DATA.categories.forEach(function (c, ci) {
    c.phrases.forEach(function (p, i) {
      var o = { id: c.id + "-" + i, cat: c.id, catName: c.name, en: p[0], ko: p[1], pr: p[2], pri: p[3] || 2, note: p[4] || "", order: ci * 100 + i };
      ALL.push(o); BY_ID[o.id] = o;
    });
  });

  /* ---------- 날짜 ---------- */
  function today() { var d = new Date(); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function dayNum(s) { var p = (s || today()).split("-"); return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000); }
  function dToday() { var t = today(); S.daily[t] = S.daily[t] || { new: 0, reviews: 0, listenSec: 0 }; return S.daily[t]; }

  /* ---------- 간격 반복 (라이트너 상자) ---------- */
  var INTERVAL = [0, 1, 2, 4, 7, 14]; // 상자별 다음 복습까지 날짜
  function isLearned(id) { var c = S.cards[id]; return c && c.box >= 3; }
  function dueList() {
    var n = dayNum();
    return ALL.filter(function (p) { var c = S.cards[p.id]; return c && c.due <= n; });
  }
  function newList() {
    return ALL.filter(function (p) { return !S.cards[p.id]; })
      .sort(function (a, b) { return a.pri - b.pri || a.order - b.order; });
  }
  function newLeftToday() { return Math.max(0, S.settings.newPerDay - dToday().new); }
  function grade(id, g) {
    var c = S.cards[id];
    var isNew = !c;
    c = c || { box: 0, due: 0, seen: 0, ok: 0, ng: 0 };
    c.seen++;
    var n = dayNum();
    if (g === 0) { c.box = 0; c.due = n; c.ng++; }
    else if (g === 1) { c.box = Math.max(1, Math.min(c.box, 2)); c.due = n + 1; }
    else { c.box = Math.min(5, c.box + 1); c.due = n + INTERVAL[c.box]; c.ok++; }
    S.cards[id] = c;
    var d = dToday();
    if (isNew) d.new++;
    d.reviews++;
    save();
    log("복습", id, ["몰라요", "헷갈려요", "알아요"][g], c.box);
  }

  /* ---------- 구글 시트 기록 ---------- */
  function log(type, id, result, value) {
    var p = id ? BY_ID[id] : null;
    S.queue.push({ t: new Date().toISOString(), device: S.device, type: type, id: id || "", en: p ? p.en : "", result: result || "", value: value == null ? "" : value });
    if (S.queue.length > 500) S.queue = S.queue.slice(-500);
    save();
    scheduleFlush();
  }
  var flushTimer = null;
  function scheduleFlush() { if (!flushTimer) flushTimer = setTimeout(flush, 8000); }
  function flush() {
    flushTimer = null;
    var url = S.settings.sheetUrl;
    if (!url || !S.queue.length || !navigator.onLine) return Promise.resolve(false);
    var batch = S.queue.slice(0, 100);
    return fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ events: batch }) })
      .then(function () {
        S.queue = S.queue.slice(batch.length); save();
        if (S.queue.length) scheduleFlush();
        return true;
      })
      .catch(function () { return false; });
  }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(); });
  window.addEventListener("online", function () { scheduleFlush(); });

  /* ---------- 음성 (브라우저 TTS) ---------- */
  var synth = window.speechSynthesis;
  var voices = [];
  function loadVoices() { voices = synth ? synth.getVoices() : []; }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
  function pickVoice(lang) {
    var want = lang === "en" ? S.settings.enVoice : S.settings.koVoice;
    if (want) { var v = voices.find(function (x) { return x.name === want; }); if (v) return v; }
    var pref = lang === "en" ? ["en-US", "en-GB", "en"] : ["ko-KR", "ko"];
    for (var i = 0; i < pref.length; i++) {
      var list = voices.filter(function (x) { return x.lang.replace("_", "-").indexOf(pref[i]) === 0; });
      var good = list.find(function (x) { return /Samantha|Google|Natural|Premium|Enhanced|Yuna|Siri/i.test(x.name); });
      if (good || list[0]) return good || list[0];
    }
    return null;
  }
  function altVoice(base) {
    var list = voices.filter(function (x) { return /^en/i.test(x.lang) && (!base || x.name !== base.name); });
    var pref = list.find(function (x) { return /Daniel|Alex|Fred|Male|UK|GB|Arthur|Aaron/i.test(x.name); });
    return pref || list[0] || base;
  }
  function spoken(t) { return t.replace(/U\+/g, "U plus").replace(/MWC/g, "M W C").replace(/B2B/g, "B to B"); }
  var speakToken = 0;
  function speak(text, lang, rate, voice) {
    return new Promise(function (resolve) {
      if (!synth) return resolve();
      var u = new SpeechSynthesisUtterance(lang === "en" ? spoken(text) : text);
      u.lang = lang === "en" ? "en-US" : "ko-KR";
      var v = voice || pickVoice(lang);
      if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = rate || 1;
      var done = false;
      function fin() { if (!done) { done = true; clearTimeout(guard); resolve(); } }
      u.onend = fin; u.onerror = fin;
      var guard = setTimeout(fin, 1500 + text.length * 160 / (rate || 1)); // 일부 기기에서 onend가 안 올 때 대비
      synth.speak(u);
    });
  }
  function stopSpeak() { speakToken++; if (synth) synth.cancel(); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function playOne(id, rate) { stopSpeak(); var p = BY_ID[id]; if (p) speak(p.en, "en", rate || S.settings.rate); }

  /* ---------- 화면 꺼짐 방지 ---------- */
  var wakeLock = null;
  function keepAwake(on) {
    try {
      if (on && "wakeLock" in navigator && !wakeLock) {
        navigator.wakeLock.request("screen").then(function (w) { wakeLock = w; w.addEventListener("release", function () { wakeLock = null; }); }).catch(function () {});
      } else if (!on && wakeLock) { wakeLock.release(); wakeLock = null; }
    } catch (e) {}
  }

  /* ---------- 공통 ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function stars(n) { return n === 1 ? "★★★" : n === 2 ? "★★" : "★"; }
  function toast(msg) {
    var el = document.createElement("div"); el.className = "toast"; el.textContent = msg;
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 1800);
  }
  function go(h) { location.hash = h; }
  function top(title, back) {
    return '<div class="top">' + (back !== false ? '<button class="back" data-act="back" aria-label="뒤로">‹</button>' : "") + "<h1>" + esc(title) + "</h1></div>";
  }
  function hashPin(p) { var h = 0; for (var i = 0; i < p.length; i++) h = (h * 31 + p.charCodeAt(i)) >>> 0; return "h" + h; }
  var DEFAULT_PIN = String(CFG.initialPin || "8080");
  function pinOk(p) { return S.settings.pinHash ? hashPin(p) === S.settings.pinHash : p === DEFAULT_PIN; }

  /* ---------- 화면: 잠금 ---------- */
  var pinBuf = "";
  function viewLock() {
    var dots = ""; for (var i = 0; i < 4; i++) dots += '<i class="' + (i < pinBuf.length ? "on" : "") + '"></i>';
    var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];
    return '<div class="lock"><div><p class="hero-title">비밀번호를 입력하세요</p><p class="hero-sub">MWC 필수 영어</p></div>' +
      '<div class="dots" id="dots">' + dots + '</div><div class="pad">' +
      keys.map(function (k) { return k ? '<button data-act="pin" data-k="' + k + '" aria-label="' + (k === "⌫" ? "지우기" : k) + '">' + k + "</button>" : "<span></span>"; }).join("") +
      "</div></div>";
  }
  function pressPin(k) {
    if (k === "⌫") pinBuf = pinBuf.slice(0, -1);
    else if (pinBuf.length < 4) pinBuf += k;
    if (pinBuf.length === 4) {
      if (pinOk(pinBuf)) {
        try { sessionStorage.setItem("mwc-unlocked", "1"); localStorage.setItem("mwc-unlocked", "1"); } catch (e) {}
        pinBuf = ""; unlocked = true; log("접속", "", "잠금 해제"); render(); return;
      }
      render(); var d = document.getElementById("dots"); if (d) d.classList.add("shake");
      pinBuf = ""; setTimeout(render, 400); return;
    }
    render();
  }

  /* ---------- 화면: 홈 ---------- */
  function viewHome() {
    var days = dayNum(S.settings.eventDate) - dayNum();
    var learned = ALL.filter(function (p) { return isLearned(p.id); }).length;
    var mustAll = ALL.filter(function (p) { return p.pri === 1; });
    var mustLearned = mustAll.filter(function (p) { return isLearned(p.id); }).length;
    var due = dueList().length;
    var nl = Math.min(newLeftToday(), newList().length);
    var todo = due + nl;
    var d = dToday();
    var pct = Math.round(mustLearned / mustAll.length * 100);
    return '<div class="home"><section class="col"><div><p class="hero-title">' + (todo ? "오늘 공부할 문장이<br>" + todo + "개 있어요" : "오늘 할 복습을<br>모두 끝냈어요") + '</p>' +
      '<p class="hero-sub">' + (days > 0 ? "MWC까지 " + days + "일 남았어요" : days === 0 ? "오늘이 MWC예요. 화이팅!" : "MWC 기간이에요. 현장에서 꺼내 보세요") + "</p></div>" +
      '<button class="btn" data-go="review">' + (todo ? "오늘 복습 시작하기" : "더 연습하기") + "</button>" +
      '<div class="card"><div class="dday"><div><h2>필수 문장 마스터</h2><span class="muted small">★★★ 문장 ' + mustAll.length + "개 중 " + mustLearned + "개 외움</span></div>" +
      '<span class="num">' + pct + '%</span></div><div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="stats"><div><b>' + learned + '</b><span>외운 문장</span></div><div><b>' + d.reviews + '</b><span>오늘 복습</span></div><div><b>' + Math.round(d.listenSec / 60) + '분</b><span>오늘 듣기</span></div></div></div></section>' +
      '<div class="menu">' +
      menuRow("listen", "▶", "틀어놓고 듣기", "화면만 켜 두면 계속 재생돼요") +
      menuRow("cats", "가", "상황별 문장", ALL.length + "개 문장, 10개 상황") +
      menuRow("talks", "💬", "상황 대화 듣기", DATA.dialogues.length + "개 대화") +
      menuRow("show", "Aa", "현장에서 보여주기", "말 대신 화면을 보여주세요") +
      menuRow("starred", "☆", "즐겨찾기", Object.keys(S.stars).length + "개") +
      menuRow("settings", "⚙", "설정", "D-day, 비밀번호, 구글 시트, 목소리") +
      "</div></div>";
  }
  function menuRow(h, ic, t, s, pill) {
    return '<button class="row" data-go="' + h + '"><span class="ic">' + ic + '</span><span class="tx"><b>' + esc(t) + "</b><span>" + esc(s) + "</span></span>" + (pill || "") + '<span class="chev">›</span></button>';
  }

  /* ---------- 화면: 상황 목록 / 문장 목록 ---------- */
  function viewCats() {
    return top("상황별 문장") + '<div class="menu">' + DATA.categories.map(function (c) {
      var ps = ALL.filter(function (p) { return p.cat === c.id; });
      var l = ps.filter(function (p) { return isLearned(p.id); }).length;
      return '<button class="row" data-go="cat/' + c.id + '"><span class="tx"><b>' + esc(c.name) + "</b><span>" + esc(c.desc) + '</span></span><span class="pill' + (l === ps.length ? " good" : "") + '">' + l + "/" + ps.length + '</span><span class="chev">›</span></button>';
    }).join("") + "</div>";
  }
  function phraseCard(p) {
    return '<div class="phrase" id="p-' + p.id + '"><span class="stars" aria-label="중요도">' + stars(p.pri) + (isLearned(p.id) ? ' <span class="pill good">외움</span>' : "") + "</span>" +
      '<div class="en">' + esc(p.en) + '</div><div class="ko">' + esc(p.ko) + '</div><div class="pr">' + esc(p.pr) + "</div>" +
      (p.note ? '<div class="note">' + esc(p.note) + "</div>" : "") +
      '<div class="acts"><button class="chip" data-act="play" data-id="' + p.id + '">▶ 듣기</button>' +
      '<button class="chip" data-act="slow" data-id="' + p.id + '">천천히</button>' +
      '<button class="chip star' + (S.stars[p.id] ? " on" : "") + '" data-act="star" data-id="' + p.id + '">' + (S.stars[p.id] ? "★" : "☆") + " 즐겨찾기</button>" +
      '<button class="chip" data-act="showone" data-id="' + p.id + '">보여주기</button></div></div>';
  }
  function viewCat(id) {
    var c = DATA.categories.find(function (x) { return x.id === id; });
    if (!c) return viewCats();
    var ps = ALL.filter(function (p) { return p.cat === id; });
    return top(c.name) + '<p class="muted" style="margin:0">' + esc(c.desc) + '</p><div class="plist">' + ps.map(phraseCard).join("") + "</div>" +
      '<div class="dock"><div><button class="btn" data-go="listen/' + id + '">▶ 이 상황 전체 듣기</button></div></div>';
  }
  function viewStarred() {
    var ps = ALL.filter(function (p) { return S.stars[p.id]; });
    return top("즐겨찾기") + (ps.length ? '<div class="plist">' + ps.map(phraseCard).join("") + '</div><div class="dock"><div><button class="btn" data-go="listen/star">▶ 즐겨찾기 전체 듣기</button></div></div>'
      : '<div class="empty"><b>아직 없어요</b>문장 카드의 ☆ 버튼을 누르면 여기에 모여요.</div>');
  }

  /* ---------- 화면: 복습 ---------- */
  var R = null; // {queue:[ids], cur, shown, done}
  function startReview() {
    var due = dueList().map(function (p) { return p.id; });
    var news = newList().slice(0, newLeftToday()).map(function (p) { return p.id; });
    var q = due.concat(news);
    if (!q.length) q = ALL.slice().sort(function (a, b) { var ca = S.cards[a.id], cb = S.cards[b.id]; return (ca ? ca.box : 0) - (cb ? cb.box : 0) || a.pri - b.pri; }).slice(0, 10).map(function (p) { return p.id; });
    R = { queue: q, total: q.length, shown: false, done: 0, extra: !(due.length + news.length) };
  }
  function viewReview() {
    if (!R) startReview();
    if (!R.queue.length) {
      var r = R; R = null;
      return top("오늘 복습") + '<div class="flash"><p class="q">잘했어요!</p><p class="muted">' + r.done + "개 문장을 복습했어요.<br>내일 다시 보면 더 오래 기억나요.</p></div>" +
        '<div class="btns"><button class="btn" data-go="listen/due">방금 문장 틀어놓고 듣기</button><button class="btn gray" data-go="home">홈으로</button></div>';
    }
    var p = BY_ID[R.queue[0]];
    var c = S.cards[p.id];
    var label = !c ? "새 문장" : c.box === 0 ? "다시 보기" : "복습";
    var head = top((R.extra ? "추가 연습 " : "오늘 복습 ") + (R.done + 1) + " / " + R.total) + '<div class="bar" style="margin:0"><i style="width:' + Math.round(R.done / R.total * 100) + '%"></i></div>';
    if (!R.shown) {
      return head + '<div class="flash"><span class="tag">' + label + " · " + esc(p.catName) + '</span><p class="q">' + esc(p.ko) + '</p><p class="hint">영어로 어떻게 말할까요? 속으로 떠올려 보세요</p></div>' +
        '<div class="dock"><div><button class="btn" data-act="reveal">정답 보기</button></div></div>';
    }
    return head + '<div class="flash"><span class="tag">' + label + " · " + esc(p.catName) + '</span><p class="muted" style="margin:0">' + esc(p.ko) + '</p><p class="a">' + esc(p.en) + '</p><p class="pr">' + esc(p.pr) + "</p>" +
      (p.note ? '<p class="small" style="color:var(--accent);margin:0">' + esc(p.note) + "</p>" : "") +
      '<div class="chips" style="justify-content:center"><button class="chip" data-act="play" data-id="' + p.id + '">▶ 다시 듣기</button><button class="chip" data-act="slow" data-id="' + p.id + '">천천히</button></div></div>' +
      '<div class="dock"><div class="btns three"><button class="btn grade bad" data-act="grade" data-g="0">몰라요<small>곧 다시</small></button><button class="btn grade mid" data-act="grade" data-g="1">헷갈려요<small>내일</small></button><button class="btn grade ok" data-act="grade" data-g="2">알아요<small>' + nextLabel(p.id) + "</small></button></div></div>";
  }
  function nextLabel(id) { var c = S.cards[id]; var b = Math.min(5, (c ? c.box : 0) + 1); return INTERVAL[b] + "일 뒤"; }

  /* ---------- 화면: 듣기 ---------- */
  var L = { on: false, src: "must", idx: 0, list: [], sec: 0, count: 0, phase: "", shuffle: false, loop: true, startedAt: 0 };
  var SOURCES = [["must", "필수 ★★★"], ["due", "복습할 문장"], ["star", "즐겨찾기"], ["all", "전체"]];
  function srcList(src) {
    var list;
    if (src === "must") list = ALL.filter(function (p) { return p.pri === 1; });
    else if (src === "due") { list = ALL.filter(function (p) { var c = S.cards[p.id]; return c && c.box < 3; }); if (!list.length) list = ALL.filter(function (p) { return p.pri === 1; }); }
    else if (src === "star") list = ALL.filter(function (p) { return S.stars[p.id]; });
    else if (src === "all") list = ALL.slice();
    else list = ALL.filter(function (p) { return p.cat === src; });
    return list.map(function (p) { return p.id; });
  }
  function srcName(src) {
    var s = SOURCES.find(function (x) { return x[0] === src; });
    if (s) return s[1];
    var c = DATA.categories.find(function (x) { return x.id === src; });
    return c ? c.name : src;
  }
  function viewListen(src) {
    if (src && src !== L.src && !L.on) { L.src = src; L.idx = 0; }
    if (!L.list.length || !L.on) L.list = srcList(L.src);
    var p = BY_ID[L.list[L.idx]];
    var st = S.settings;
    var srcChips = SOURCES.concat(SOURCES.some(function (x) { return x[0] === L.src; }) ? [] : [[L.src, srcName(L.src)]]);
    return top("틀어놓고 듣기") + '<div class="split"><div class="col">' +
      '<div class="player">' + (p ? '<span class="step">' + (L.idx + 1) + " / " + L.list.length + (L.phase ? " · " + L.phase : "") + '</span><div class="en" id="pl-en">' + esc(p.en) + '</div><div class="ko">' + esc(p.ko) + "</div>"
        : '<div class="empty"><b>재생할 문장이 없어요</b>다른 목록을 골라 보세요.</div>') + "</div>" +
      '<div class="controls"><button class="round" data-act="lprev" aria-label="이전">⏮</button><button class="round big" data-act="ltoggle" aria-label="' + (L.on ? "일시정지" : "재생") + '">' + (L.on ? "❚❚" : "▶") + '</button><button class="round" data-act="lnext" aria-label="다음">⏭</button></div></div>' +
      '<div class="card opt"><label>무엇을 들을까요</label><div class="chips">' + srcChips.map(function (s) { return '<button class="chip' + (L.src === s[0] ? " on" : "") + '" data-act="lsrc" data-v="' + s[0] + '">' + esc(s[1]) + "</button>"; }).join("") + "</div>" +
      '<label style="margin-top:8px">듣는 방식</label><div class="seg">' +
      [["ekE", "영→한→영"], ["EE", "영어만 2번"], ["kE", "한→영 퀴즈"]].map(function (x) { return '<button class="' + (st.pattern === x[0] ? "on" : "") + '" data-act="lpat" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>" +
      '<label style="margin-top:8px">속도</label><div class="seg">' +
      [[0.7, "느리게"], [0.9, "보통"], [1.05, "실전"]].map(function (x) { return '<button class="' + (st.rate === x[0] ? "on" : "") + '" data-act="lrate" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>" +
      '<div class="chips" style="margin-top:8px"><button class="chip' + (L.shuffle ? " on" : "") + '" data-act="lshuf">섞기</button><button class="chip' + (L.loop ? " on" : "") + '" data-act="lloop">끝나면 처음부터</button></div>' +
      '<p class="small muted" style="margin:6px 0 0">재생 중에는 화면이 꺼지지 않게 해 둘게요. 휴대폰을 잠그면 소리가 멈출 수 있어요.</p></div></div>';
  }
  function listenUpdate() {
    if (route().name !== "listen") return;
    var p = BY_ID[L.list[L.idx]];
    var step = document.querySelector(".player .step");
    if (p && step) {
      step.textContent = (L.idx + 1) + " / " + L.list.length + (L.phase ? " · " + L.phase : "");
      document.getElementById("pl-en").textContent = p.en;
      document.querySelector(".player .ko").textContent = p.ko;
    }
  }
  function listenStart() {
    if (!L.list.length) L.list = srcList(L.src);
    if (!L.list.length) return toast("재생할 문장이 없어요");
    if (L.shuffle) shuffle(L.list);
    L.on = true; L.count = 0; L.startedAt = Date.now();
    keepAwake(true);
    var my = ++speakToken;
    render();
    (function loop() {
      if (!L.on || my !== speakToken) return;
      var p = BY_ID[L.list[L.idx]];
      var st = S.settings;
      var gap = st.gap * 1000;
      var steps = st.pattern === "EE" ? [["en", st.rate, "영어"], ["en", st.rate, "영어 한 번 더"]]
        : st.pattern === "kE" ? [["ko", 1, "한국어"], ["think", 0, "떠올려 보세요"], ["en", st.rate, "정답"], ["en", st.rate * 0.85, "천천히"]]
        : [["en", st.rate, "영어"], ["ko", 1, "뜻"], ["en", Math.max(0.6, st.rate * 0.85), "천천히 한 번 더"]];
      var chain = Promise.resolve();
      steps.forEach(function (s) {
        chain = chain.then(function () {
          if (!L.on || my !== speakToken) return;
          L.phase = s[2]; listenUpdate();
          if (s[0] === "think") return wait(3000);
          return speak(s[0] === "en" ? p.en : p.ko, s[0], s[1]).then(function () { return wait(gap * 0.6); });
        });
      });
      chain.then(function () { return wait(gap); }).then(function () {
        if (!L.on || my !== speakToken) return;
        L.count++;
        L.idx++;
        if (L.idx >= L.list.length) {
          if (!L.loop) { listenStop(); render(); return; }
          L.idx = 0; if (L.shuffle) shuffle(L.list);
        }
        loop();
      });
    })();
  }
  function listenStop() {
    if (!L.on) return;
    L.on = false; L.phase = "";
    stopSpeak(); keepAwake(false);
    var sec = Math.round((Date.now() - L.startedAt) / 1000);
    dToday().listenSec += sec; save();
    if (sec > 10) log("듣기", "", srcName(L.src), Math.round(sec / 60 * 10) / 10 + "분 / " + L.count + "문장");
  }
  function listenJump(d) {
    var was = L.on; if (was) listenStop();
    L.idx = (L.idx + d + L.list.length) % L.list.length;
    if (was) listenStart(); else { render(); playOne(L.list[L.idx]); }
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- 화면: 대화 ---------- */
  var T = { on: false, id: null, line: -1 };
  function viewTalks() {
    return top("상황 대화 듣기") + '<p class="muted" style="margin:0">두 사람의 목소리로 실제 상황처럼 들려줘요. B가 나예요.</p>' +
      '<div class="menu">' + DATA.dialogues.map(function (d) { return menuRow("talk/" + d.id, "💬", d.title, d.lines.length + "줄"); }).join("") + "</div>" +
      '<div class="dock"><div><button class="btn" data-act="talkall">▶ 모든 대화 이어서 듣기</button></div></div>';
  }
  function viewTalk(id) {
    var d = DATA.dialogues.find(function (x) { return x.id === id; });
    if (!d) return viewTalks();
    return top(d.title) + '<div class="convo">' + d.lines.map(function (l, i) {
      return '<button class="line ' + l[0] + (T.id === id && T.line === i ? " playing" : "") + '" data-act="talkline" data-i="' + i + '" style="text-align:left"><span class="who">' + (l[0] === "B" ? "나" : "상대방") + '</span><span class="en">' + esc(l[1]) + '</span><span class="ko">' + esc(l[2]) + "</span></button>";
    }).join("") + "</div>" +
      '<div class="dock"><div class="btns two"><button class="btn" data-act="talkplay" data-id="' + id + '">' + (T.on && T.id === id ? "❚❚ 멈추기" : "▶ 대화 듣기") + '</button><button class="btn soft" data-act="talkplay" data-id="' + id + '" data-slow="1">천천히 듣기</button></div></div>';
  }
  function talkPlay(ids, slow) {
    stopSpeak(); T.on = true; keepAwake(true);
    var my = speakToken; var start = Date.now();
    var vA = altVoice(pickVoice("en")), vB = pickVoice("en");
    var rate = slow ? 0.75 : S.settings.rate;
    var chain = Promise.resolve();
    ids.forEach(function (id) {
      var d = DATA.dialogues.find(function (x) { return x.id === id; });
      chain = chain.then(function () { if (my !== speakToken) return; T.id = id; T.line = -1; if (route().name === "talk" || ids.length > 1) go("talk/" + id); return wait(600); });
      d.lines.forEach(function (l, i) {
        chain = chain.then(function () {
          if (my !== speakToken) return;
          T.line = i; markLine();
          return speak(l[1], "en", rate, l[0] === "A" ? vA : vB).then(function () { return wait(700); });
        });
      });
      chain = chain.then(function () { return wait(1200); });
    });
    chain.then(function () {
      if (my !== speakToken) return;
      T.on = false; T.line = -1; keepAwake(false); render();
      var sec = Math.round((Date.now() - start) / 1000); dToday().listenSec += sec; save();
      log("대화 듣기", "", ids.length > 1 ? "전체 대화" : DATA.dialogues.find(function (x) { return x.id === ids[0]; }).title, sec + "초");
    });
    render();
  }
  function markLine() {
    document.querySelectorAll(".line").forEach(function (el, i) { el.classList.toggle("playing", i === T.line); });
    var el = document.querySelectorAll(".line")[T.line];
    if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  function talkStop() { if (T.on) { T.on = false; T.line = -1; stopSpeak(); keepAwake(false); } }

  /* ---------- 화면: 보여주기 ---------- */
  var SHOW_IDS = ["basic-1", "basic-2", "basic-4", "basic-5", "basic-0", "booth-3", "booth-13", "exec-8", "move-0", "move-5", "emergency-0", "emergency-8"];
  function viewShow() {
    var ps = SHOW_IDS.map(function (id) { return BY_ID[id]; }).filter(Boolean);
    return top("현장에서 보여주기") + '<p class="muted" style="margin:0">누르면 큰 글씨로 띄우고 소리도 같이 나와요. 상대에게 화면을 보여주세요.</p>' +
      '<div class="menu">' + ps.map(function (p) { return '<button class="row" data-act="showone" data-id="' + p.id + '"><span class="tx"><b>' + esc(p.en) + "</b><span>" + esc(p.ko) + '</span></span><span class="chev">›</span></button>'; }).join("") + "</div>";
  }
  function openShow(id) {
    var p = BY_ID[id]; if (!p) return;
    var el = document.createElement("div"); el.className = "show"; el.setAttribute("role", "dialog");
    el.innerHTML = '<button class="close" aria-label="닫기">×</button><div class="en">' + esc(p.en) + '</div><div class="ko">' + esc(p.ko) + '</div><div class="chips" style="justify-content:center"><button class="chip" data-x="play">▶ 소리 내기</button></div>';
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (b && b.dataset.x === "play") { playOne(id); return; }
      if (b && b.classList.contains("close")) { stopSpeak(); el.remove(); }
    });
    document.body.appendChild(el); keepAwake(true);
    playOne(id); log("보여주기", id);
  }

  /* ---------- 화면: 설정 ---------- */
  function viewSettings() {
    var st = S.settings;
    var en = voices.filter(function (v) { return /^en/i.test(v.lang); });
    var ko = voices.filter(function (v) { return /^ko/i.test(v.lang); });
    function opts(list, cur) { return '<option value="">자동 선택</option>' + list.map(function (v) { return '<option' + (v.name === cur ? " selected" : "") + ' value="' + esc(v.name) + '">' + esc(v.name + " (" + v.lang + ")") + "</option>"; }).join(""); }
    return top("설정") +
      '<div class="card btns"><div class="field"><label for="s-date">MWC 시작일</label><input id="s-date" type="date" value="' + esc(st.eventDate) + '"></div>' +
      '<div class="field"><label for="s-new">하루 새 문장 수</label><select id="s-new">' + [5, 10, 15, 20, 30].map(function (n) { return "<option" + (n === st.newPerDay ? " selected" : "") + ">" + n + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label for="s-gap">문장 사이 쉬는 시간</label><select id="s-gap">' + [[1, "짧게 (1초)"], [1.5, "보통 (1.5초)"], [2.5, "길게 (2.5초)"], [4, "따라 말하기용 (4초)"]].map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === st.gap ? " selected" : "") + ">" + x[1] + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="card btns"><h2>목소리</h2><div class="field"><label for="s-env">영어 목소리</label><select id="s-env">' + opts(en, st.enVoice) + '</select></div>' +
      '<div class="field"><label for="s-kov">한국어 목소리</label><select id="s-kov">' + opts(ko, st.koVoice) + "</select></div>" +
      '<button class="btn soft" data-act="testvoice">목소리 들어보기</button>' +
      (en.length ? "" : '<p class="small muted" style="margin:0">목소리 목록이 비어 있으면 잠시 뒤 다시 열어 주세요.</p>') + "</div>" +
      '<div class="card btns"><h2>구글 시트 기록</h2><p class="small muted" style="margin:0">복습·듣기 기록을 내 구글 시트에 쌓아요. 시트에 연결용 주소를 만든 뒤 아래에 붙여넣으세요.</p>' +
      '<div class="field"><label for="s-sheet">연결 주소 (https://script.google.com/...)</label><input id="s-sheet" type="url" inputmode="url" placeholder="https://script.google.com/macros/s/.../exec" value="' + esc(st.sheetUrl) + '"></div>' +
      '<button class="btn soft" data-act="testsheet">연결 테스트</button><p class="small muted" style="margin:0">보내지 못한 기록: ' + S.queue.length + "개</p></div>" +
      '<div class="card btns"><h2>비밀번호 바꾸기</h2><div class="field"><label for="s-pin">새 비밀번호 (숫자 4자리)</label><input id="s-pin" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" autocomplete="new-password"></div>' +
      '<button class="btn soft" data-act="setpin">비밀번호 저장</button><p class="small muted" style="margin:0">이 기기에서만 바뀌어요. 처음 비밀번호는 ' + esc(DEFAULT_PIN) + "예요.</p></div>" +
      '<div class="btns"><button class="btn" data-act="savesettings">저장</button><button class="btn gray" data-act="lock">잠그기</button><button class="btn gray" data-act="reset" id="reset-btn">학습 기록 초기화</button></div>';
  }

  /* ---------- 라우팅 ---------- */
  var unlocked = false;
  try { unlocked = localStorage.getItem("mwc-unlocked") === "1"; } catch (e) {}
  function route() {
    var h = (location.hash || "#home").slice(1).split("/");
    return { name: h[0] || "home", arg: h[1] };
  }
  function render() {
    var r = route();
    if (!unlocked) { $app.innerHTML = viewLock(); return; }
    if (r.name !== "listen") listenStop();
    if (r.name !== "talk" && r.name !== "talks") talkStop();
    var v = {
      home: viewHome, cats: viewCats, cat: function () { return viewCat(r.arg); }, starred: viewStarred, review: viewReview,
      listen: function () { return viewListen(r.arg); }, talks: viewTalks, talk: function () { return viewTalk(r.arg); },
      show: viewShow, settings: viewSettings
    }[r.name] || viewHome;
    $app.innerHTML = v();
  }
  var lastRoute = "";
  window.addEventListener("hashchange", function () {
    var r = route();
    if (r.name === "review" && lastRoute !== "review") R = null;
    lastRoute = r.name;
    render(); window.scrollTo(0, 0);
  });

  /* ---------- 이벤트 ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-go],[data-act]");
    if (!b || b.closest(".show")) return;
    if (b.dataset.go) { go(b.dataset.go); return; }
    var a = b.dataset.act, id = b.dataset.id;
    switch (a) {
      case "back": if (history.length > 1) history.back(); else go("home"); break;
      case "pin": pressPin(b.dataset.k); break;
      case "play": playOne(id); break;
      case "slow": playOne(id, 0.65); break;
      case "star":
        if (S.stars[id]) delete S.stars[id]; else S.stars[id] = true; save();
        b.classList.toggle("on", !!S.stars[id]); b.textContent = (S.stars[id] ? "★" : "☆") + " 즐겨찾기"; break;
      case "showone": openShow(id); break;
      case "reveal": R.shown = true; render(); playOne(R.queue[0]); break;
      case "grade":
        var g = +b.dataset.g, cur = R.queue.shift();
        grade(cur, g);
        if (g === 0) R.queue.splice(Math.min(3, R.queue.length), 0, cur); else R.done++;
        if (g === 0) R.total = Math.max(R.total, R.done + R.queue.length);
        R.shown = false; stopSpeak(); render(); break;
      case "ltoggle": if (L.on) { listenStop(); render(); } else listenStart(); break;
      case "lprev": listenJump(-1); break;
      case "lnext": listenJump(1); break;
      case "lsrc": listenStop(); L.src = b.dataset.v; L.idx = 0; L.list = srcList(L.src); render(); break;
      case "lpat": S.settings.pattern = b.dataset.v; save(); restartIfOn(); break;
      case "lrate": S.settings.rate = +b.dataset.v; save(); restartIfOn(); break;
      case "lshuf": L.shuffle = !L.shuffle; if (L.shuffle) shuffle(L.list); else L.list = srcList(L.src); L.idx = 0; restartIfOn(); break;
      case "lloop": L.loop = !L.loop; render(); break;
      case "talkplay":
        if (T.on && T.id === id && !b.dataset.slow) { talkStop(); render(); } else talkPlay([id], !!b.dataset.slow); break;
      case "talkall": talkPlay(DATA.dialogues.map(function (d) { return d.id; })); break;
      case "talkline":
        var d = DATA.dialogues.find(function (x) { return x.id === route().arg; });
        var l = d.lines[+b.dataset.i]; talkStop(); speak(l[1], "en", S.settings.rate, l[0] === "A" ? altVoice(pickVoice("en")) : pickVoice("en")); break;
      case "testvoice": readSettings(); stopSpeak(); speak("Hello, welcome to the LG U+ booth.", "en", S.settings.rate).then(function () { return speak("안녕하세요, 엘지유플러스 부스에 오신 것을 환영합니다.", "ko", 1); }); break;
      case "testsheet":
        readSettings();
        if (!S.settings.sheetUrl) { toast("연결 주소를 먼저 넣어 주세요"); break; }
        log("연결 테스트", "", "OK");
        flush().then(function (ok) { toast(ok ? "보냈어요. 시트에 한 줄이 생겼는지 확인해 보세요" : "보내지 못했어요. 주소와 인터넷 연결을 확인해 주세요"); render(); });
        break;
      case "setpin":
        var v = (document.getElementById("s-pin").value || "").trim();
        if (!/^\d{4}$/.test(v)) { toast("숫자 4자리를 입력해 주세요"); break; }
        S.settings.pinHash = hashPin(v); save(); toast("비밀번호를 바꿨어요"); render(); break;
      case "savesettings": readSettings(); toast("저장했어요"); go("home"); break;
      case "lock": try { localStorage.removeItem("mwc-unlocked"); } catch (e2) {} unlocked = false; render(); break;
      case "reset":
        if (b.dataset.armed) { S.cards = {}; S.daily = {}; save(); toast("학습 기록을 지웠어요"); go("home"); }
        else { b.dataset.armed = "1"; b.textContent = "한 번 더 누르면 지워져요"; b.style.background = "var(--bad-soft)"; b.style.color = "var(--bad)"; }
        break;
    }
  });
  function restartIfOn() { if (L.on) { listenStop(); listenStart(); } else render(); }
  function readSettings() {
    var st = S.settings;
    function val(id) { var el = document.getElementById(id); return el ? el.value : null; }
    if (val("s-date")) st.eventDate = val("s-date");
    if (val("s-new")) st.newPerDay = +val("s-new");
    if (val("s-gap")) st.gap = +val("s-gap");
    if (val("s-env") !== null) st.enVoice = val("s-env");
    if (val("s-kov") !== null) st.koVoice = val("s-kov");
    if (val("s-sheet") !== null) st.sheetUrl = val("s-sheet").trim();
    save();
  }

  /* ---------- 시작 ---------- */
  if (unlocked) log("접속", "", "앱 열기");
  render();
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
