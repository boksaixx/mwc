// data.js + config.js → 음성으로 만들 문장 목록(tools/clips.json)과 앱용 목록(audio/manifest.json)
import fs from "fs";
import vm from "vm";
import crypto from "crypto";

const ctx = { window: {} };
ctx.globalThis = ctx.window;
vm.createContext(ctx);
for (const f of ["config.js", "common.js", "data.js"]) vm.runInContext(fs.readFileSync(f, "utf8"), ctx);
const cfg = ctx.window.MWC_CONFIG, D = ctx.window.MWC_DATA, C = ctx.window.MWC_COMMON;

const V = {
  en: "en-US-JennyNeural",
  me: "en-US-AndrewNeural",
  ko: "ko-KR-SunHiNeural",
  accents: ["en-GB-RyanNeural", "en-IN-NeerjaNeural", "en-AU-NatashaNeural", "en-IE-ConnorNeural", "en-GB-SoniaNeural", "en-US-GuyNeural"]
};
const clips = new Map();
function clip(text, voice, rate = "+0%") {
  const h = crypto.createHash("sha1").update(voice + "|" + rate + "|" + text).digest("hex").slice(0, 14);
  const file = "x/" + h + ".mp3";
  clips.set(file, { file, text, voice, rate });
  return file;
}

const manifest = { phr: {}, dlg: {} };
let n = 0;
D.categories.forEach((c) => {
  c.phrases.forEach((p, i) => {
    const id = c.id + "-" + i;
    const en = C.spoken(C.fill(p[0], cfg));
    const ko = C.fill(p[1], cfg);
    manifest.phr[id] = {
      en: clip(en, V.en),
      sl: clip(en, V.en, "-30%"),
      ac: clip(en, V.accents[n++ % V.accents.length]),
      ko: clip(ko, V.ko, "+5%")
    };
  });
});
D.dialogues.forEach((d, di) => {
  const other = V.accents[di % V.accents.length];
  manifest.dlg[d.id] = d.lines.map((l) => ({
    en: clip(C.spoken(C.fill(l[1], cfg)), l[0] === "B" ? V.me : other),
    sl: clip(C.spoken(C.fill(l[1], cfg)), l[0] === "B" ? V.me : other, "-25%"),
    ko: clip(C.fill(l[2], cfg), V.ko, "+5%")
  }));
});
fs.mkdirSync("audio", { recursive: true });
fs.writeFileSync("audio/manifest.json", JSON.stringify(manifest));
fs.writeFileSync("tools/clips.json", JSON.stringify([...clips.values()], null, 0));
console.log("clips:", clips.size);
