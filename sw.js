/* 전시장 와이파이가 약할 때를 대비한 오프라인 캐시. 인터넷이 되면 항상 최신 파일을 먼저 받아요. */
var CACHE = "mwc-en-v9";
var AUDIO = "mwc-audio"; // 음성 파일 전용. 앱을 업데이트해도 지우지 않아요
var FILES = ["./", "index.html", "style.css", "app.js", "common.js", "data.js", "glossary.js", "breakdown.js", "config.js", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png", "icon-maskable-192.png", "icon-maskable-512.png", "audio/manifest.json",
  "audio/silence-0.5.mp3", "audio/silence-1.mp3", "audio/silence-2.mp3", "audio/silence-3.mp3", "audio/silence-5.mp3", "audio/silence-8.mp3"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); })); }));
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE && k !== AUDIO; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  var url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  // 음성 파일은 내용이 바뀌지 않으니 저장된 것을 먼저 써요
  if (url.pathname.indexOf("/audio/x/") >= 0) {
    e.respondWith(caches.match(url.pathname).then(function (hit) {
      return hit || fetch(url.pathname).then(function (res) {
        if (res.status === 200) { var copy = res.clone(); caches.open(AUDIO).then(function (c) { c.put(url.pathname, copy); }); }
        return res;
      });
    }));
    return;
  }
  e.respondWith(
    fetch(req).then(function (res) {
      if (res.status === 200) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () { return caches.match(req).then(function (r) { return r || caches.match("index.html"); }); })
  );
});
