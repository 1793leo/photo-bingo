// 在手機瀏覽器內辨識圖片（MobileCLIP S0 + ONNX Runtime），照片不會上傳。
// 題目描述的向量已事先算好放在 vectors.bin，手機只需要下載影像模型。
importScripts('ort/ort.wasm.min.js');
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = new URL('ort/', self.location.href).href;

const MODEL = 'https://huggingface.co/Xenova/mobileclip_s0/resolve/main/onnx/vision_model.onnx';
const SIZE = 256, DIM = 512, STORE = 'bingo-model-s0';
// 判定標準：該題目的比重要達到這個值。調高較嚴格，調低較寬鬆。
const PASS = 0.25;

let topics, groups, ready;

// 模型只下載一次，存在瀏覽器裡
async function modelFile() {
  let store;
  try {
    store = await caches.open(STORE);
    const hit = await store.match(MODEL);
    if (hit) { postMessage({ stage: 'load' }); return await hit.arrayBuffer(); }
  } catch { /* 無痕模式等情況沒有快取，照樣下載 */ }
  const res = await fetch(MODEL);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const parts = [], reader = res.body.getReader();
  let got = 0, told = -1;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length;
    const mb = Math.floor(got / 1e6);
    if (mb !== told) postMessage({ stage: 'download', mb: told = mb });
  }
  const blob = new Blob(parts);
  const total = Number(res.headers.get('content-length'));
  if (total && !res.headers.get('content-encoding') && blob.size < total) throw new Error('incomplete');
  try { await store?.put(MODEL, new Response(blob)); } catch { /* 空間不足時下次再下載 */ }
  postMessage({ stage: 'load' });
  return blob.arrayBuffer();
}

async function vectors(count) {
  const res = await fetch('vectors.bin?v=18');
  if (!res.ok) throw new Error('vectors ' + res.status);
  const raw = new Uint8Array(await res.arrayBuffer());
  if (raw.length !== count * DIM) throw new Error('vectors.bin 與 topics.js 不一致');
  return Array.from({ length: count }, (_, i) => {
    const v = Float32Array.from(raw.subarray(i * DIM, (i + 1) * DIM), x => x - 128), n = Math.hypot(...v);
    return v.map(x => x / n);
  });
}

function load() {
  ready ??= (async () => {
    const text = await vectors(Object.values(groups).flat().length);
    let file = await modelFile(), session;
    try { session = await ort.InferenceSession.create(file, { executionProviders: ['wasm'] }); }
    catch (e) { try { await caches.delete(STORE); } catch { } throw e; }   // 檔案損壞時下次重新下載
    file = null;
    return { text, session };
  })().catch(e => { ready = undefined; throw Object.assign(new Error(e?.message || String(e)), { code: 'model' }); });
  return ready;
}

async function run({ id, topic, pixels }) {
  try {
    const { text, session } = await load();
    if (!pixels) return postMessage({ id });
    postMessage({ stage: 'run' });
    const d = new Uint8ClampedArray(pixels), n = SIZE * SIZE, input = new Float32Array(3 * n);
    for (let i = 0; i < n; i++) for (let ch = 0; ch < 3; ch++) input[ch * n + i] = d[i * 4 + ch] / 255;
    const out = await session.run({ [session.inputNames[0]]: new ort.Tensor('float32', input, [1, 3, SIZE, SIZE]) });
    const v = (out.image_embeds ?? out[session.outputNames[0]]).data, len = Math.hypot(...v);

    const weight = {};
    let k = 0;
    for (const [name, labels] of Object.entries(groups)) {
      weight[name] = 0;
      for (const _ of labels) {
        const t = text[k++];
        let dot = 0;
        for (let i = 0; i < DIM; i++) dot += t[i] * v[i];
        weight[name] += Math.exp(100 * dot / len - 25);
      }
    }
    // 每一題只跟「不能同時成立」的東西比，例如夕陽下的大橋可以算夕陽，也可以算大橋
    const judge = t => {
      const rank = Object.entries(weight).filter(([n]) => n === t.name || !t.ok?.includes(n)).sort((a, b) => b[1] - a[1]);
      return { share: weight[t.name] / rank.reduce((s, r) => s + r[1], 0), seen: rank[0][0] };
    };
    if (topic) {
      const t = topics.find(t => t.name === topic), r = judge(t);
      return postMessage({ id, match: r.share >= (t.min ?? PASS) || (!t.min && r.seen === topic), seen: r.seen });
    }
    const byWeight = [...topics].sort((a, b) => weight[b.name] - weight[a.name]);
    const found = byWeight.filter(t => judge(t).share >= (t.min ?? PASS));
    // 兩個不可能同時成立的題目都過關，表示分不清楚，交給玩家決定
    const best = found[0], rivals = found.slice(1).filter(t => !best.ok?.includes(t.name) && !t.ok?.includes(best.name));
    postMessage({ id, found: found.map(t => t.name), rivals: rivals.map(t => t.name), near: byWeight.map(t => t.name) });
  } catch (e) {
    console.error(e);
    postMessage({ id, error: e.code === 'model' ? 'model' : 'failed', detail: String(e?.message || e).slice(0, 120) });
  }
}

let queue = Promise.resolve();
onmessage = ({ data }) => {
  if (data.topics) {
    topics = data.topics;
    groups = { ...Object.fromEntries(topics.map(t => [t.name, t.en])), ...data.others };
  } else queue = queue.then(() => run(data));
};
