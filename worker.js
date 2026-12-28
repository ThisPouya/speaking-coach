// tinyasr (WebAssembly, single thread): audio in, timed words out
let x, models;
const mem = () => new Uint8Array(x.memory.buffer);
const put = b => { const p = x.tinyasr_alloc(b.length); mem().set(b, p); return [p, b.length]; };
const free = ([p, n]) => x.tinyasr_dealloc(p, n);
const str = p => { if (!p) return ""; const m = mem(); let e = p; while (m[e]) e++; return new TextDecoder().decode(m.slice(p, e)); };

async function file(url, optional) {
  const r = await fetch(url);
  if (!r.ok) { if (optional) return null; throw new Error("Missing file: " + url); }
  const chunks = [], total = +r.headers.get("Content-Length");
  let got = 0, shown = -1;
  for (const reader = r.body.getReader();;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value); got += value.length;
    const step = Math.floor(got / 1048576);
    if (url.includes(".tzf") && step > shown) {
      shown = step;
      postMessage({ status: `Downloading the speech model: ${step} MB` + (total ? ` of ${Math.round(total / 1048576)} MB` : "") });
    }
  }
  let b = await new Blob(chunks).arrayBuffer();
  const h = new Uint8Array(b, 0, 2);
  if (h[0] === 0x1f && h[1] === 0x8b)
    b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  return new Uint8Array(b);
}
async function load() {
  if (models) return;
  const [wasm, asr, vad, para] = await Promise.all([file("asr/tinyasr.wasm"), file("asr/en-ru-uk.tzf.gz"),
    file("asr/silero_vad.onnx.gz"), file("asr/tinypar.tpar.gz", true)]);
  x = (await WebAssembly.instantiate(wasm, { env: { now: () => performance.now() / 1000 } })).instance.exports;
  const a = put(asr), v = put(vad), err = put(new Uint8Array(512));
  models = x.tinyasr_load(a[0], a[1], v[0], v[1], err[0], 512);
  free(a); free(v);
  if (!models) throw new Error(str(err[0]) || "Could not load the model");
  if (para) { const p = put(para); x.tinyasr_set_para(models, p[0], p[1], err[0], 512); free(p); }
  free(err);
}
let session = 0, queue = Promise.resolve();
function push(pcm) {
  const p = x.tinyasr_alloc(pcm.length * 4);
  new Float32Array(x.memory.buffer, p, pcm.length).set(pcm);
  const events = JSON.parse(str(x.tinyasr_session_push(session, p, pcm.length)));
  x.tinyasr_dealloc(p, pcm.length * 4);
  if (events.length) postMessage({ events });
}
async function handle({ type, pcm }) {
  if (type === "start") {
    await load();
    const lang = put(new TextEncoder().encode("en\0")), err = put(new Uint8Array(512));
    session = x.tinyasr_session_new(models, lang[0], x.tinyasr_clock(), 1, 0, err[0], 512);
    if (!session) throw new Error(str(err[0]));
    free(lang); free(err);
    postMessage({ ready: true });
  } else if (session && type === "chunk") push(pcm);
  else if (session) {
    const events = JSON.parse(str(x.tinyasr_session_finish(session)));
    x.tinyasr_session_free(session); session = 0;
    postMessage({ events, done: true });
  }
}
// one message at a time, so audio that arrives while the model loads is kept in order
onmessage = ({ data }) => { queue = queue.then(() => handle(data)).catch(e => postMessage({ error: e.message })); };
