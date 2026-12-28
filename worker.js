// 在瀏覽器內用 CLIP 模型比對圖片與題目，圖片不會上傳到任何伺服器。
import { AutoTokenizer, AutoProcessor, CLIPTextModelWithProjection, CLIPVisionModelWithProjection, RawImage, env }
  from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
import { TOPICS, OTHERS } from './topics.js?v=10';
env.allowLocalModels = false;

const MODEL = 'Xenova/clip-vit-base-patch32';
// 判定標準：該題目排第一名，或比重達到這個值。調高較嚴格，調低較寬鬆。
const PASS = 0.25;

const GROUPS = { ...Object.fromEntries(TOPICS.map(t => [t.name, t.en])), ...OTHERS };
const LABELS = Object.values(GROUPS).flat();

const files = {};
const options = {
  dtype: 'q8', device: 'wasm',
  progress_callback: p => {
    if (p.status !== 'progress') return;
    files[p.file] = p.loaded || 0;
    postMessage({ progress: Object.values(files).reduce((a, b) => a + b, 0) });
  }
};

// 題目描述的向量只需要算一次，存起來下次直接用
async function textVectors() {
  const key = JSON.stringify([MODEL, LABELS]);
  let store;
  try {
    store = await caches.open('bingo-text');
    const hit = await store.match('vectors.json');
    const saved = hit && await hit.json();
    if (saved?.key === key) return saved.vectors;
  } catch { /* 沒有快取就重新計算 */ }
  const [tokenizer, model] = await Promise.all([
    AutoTokenizer.from_pretrained(MODEL, options), CLIPTextModelWithProjection.from_pretrained(MODEL, options)]);
  const vectors = [];
  for (let i = 0; i < LABELS.length; i += 16) {
    const { text_embeds } = await model(tokenizer(LABELS.slice(i, i + 16), { padding: true, truncation: true }));
    vectors.push(...text_embeds.normalize().tolist());
  }
  await model.dispose();
  try { await store?.put('vectors.json', new Response(JSON.stringify({ key, vectors }))); } catch { /* 空間不足也不影響使用 */ }
  return vectors;
}

let ready;
function load() {
  ready ??= Promise.all([
    AutoProcessor.from_pretrained(MODEL, options),
    CLIPVisionModelWithProjection.from_pretrained(MODEL, options),
    textVectors()
  ]).catch(e => { ready = undefined; throw Object.assign(e, { code: 'model' }); });
  return ready;
}

let queue = Promise.resolve();
onmessage = ({ data }) => { queue = queue.then(() => run(data)); };

async function run({ id, topic, pixels, width, height }) {
  try {
    const [processor, vision, vectors] = await load();
    if (!pixels) return postMessage({ id, loaded: true });
    postMessage({ ready: true });
    const image = new RawImage(new Uint8ClampedArray(pixels), width, height, 4).rgb();
    const { image_embeds } = await vision(await processor(image));
    const v = image_embeds.normalize().tolist()[0];
    const weight = {};
    let k = 0;
    for (const [name, labels] of Object.entries(GROUPS)) {
      weight[name] = 0;
      for (const _ of labels) weight[name] += Math.exp(100 * vectors[k++].reduce((s, x, i) => s + x * v[i], 0) - 25);
    }
    // 每一題只跟「不能同時成立」的東西比，例如夕陽下的大橋可以算夕陽，也可以算大橋
    const judge = t => {
      const rank = Object.entries(weight).filter(([n]) => n === t.name || !t.ok?.includes(n)).sort((a, b) => b[1] - a[1]);
      const share = weight[t.name] / rank.reduce((s, r) => s + r[1], 0);
      return { match: rank[0][0] === t.name || share >= PASS, seen: rank[0][0], share };
    };
    if (topic) return postMessage({ id, ...judge(TOPICS.find(t => t.name === topic)) });
    // 沒指定題目：從全部題目裡找，最像的排前面。範圍大，所以一定要達到比重門檻
    const byWeight = [...TOPICS].sort((a, b) => weight[b.name] - weight[a.name]);
    postMessage({
      id,
      found: byWeight.filter(t => judge(t).share >= PASS).map(t => t.name),
      near: byWeight.map(t => t.name)
    });
  } catch (e) {
    console.error(e);
    postMessage({ id, error: e.code === 'model' ? 'model' : 'failed' });
  }
}
