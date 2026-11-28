"""tools/clips.json 의 문장을 음성 파일(audio/x/*.mp3)로 만들어요. 이미 있는 파일은 건너뛰고, 안 쓰는 파일은 지워요."""
import asyncio, json, os, sys
import edge_tts

ROOT = "audio"
clips = json.load(open("tools/clips.json", encoding="utf-8"))
want = {c["file"] for c in clips}
os.makedirs(os.path.join(ROOT, "x"), exist_ok=True)

for f in os.listdir(os.path.join(ROOT, "x")):
    if "x/" + f not in want:
        os.remove(os.path.join(ROOT, "x", f))

todo = [c for c in clips if not os.path.exists(os.path.join(ROOT, c["file"]))]
print(f"{len(clips)} clips, {len(todo)} to generate", flush=True)
sem = asyncio.Semaphore(6)
failed = []

async def one(c):
    path = os.path.join(ROOT, c["file"])
    async with sem:
        for attempt in range(5):
            try:
                await edge_tts.Communicate(c["text"], c["voice"], rate=c["rate"]).save(path + ".tmp")
                if os.path.getsize(path + ".tmp") < 500:
                    raise RuntimeError("empty audio")
                os.replace(path + ".tmp", path)
                return
            except Exception as e:  # noqa
                await asyncio.sleep(2 * (attempt + 1))
                err = e
        failed.append((c["file"], c["text"], str(err)))

async def main():
    await asyncio.gather(*(one(c) for c in todo))

asyncio.run(main())
for f in failed:
    print("FAILED", f)
sys.exit(1 if failed else 0)
