// 在瀏覽器內用 CLIP 模型比對圖片與題目，圖片不會上傳到任何伺服器。
import { pipeline, RawImage, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
env.allowLocalModels = false;

const MODEL = 'Xenova/clip-vit-base-patch32';

// 每個題目可以有多句英文描述（這個模型只懂英文）。改題目時，這裡和 index.html 的 TOPICS 要一起改。
const TOPICS = {
  '鳳梨酥': ['a photo of Taiwanese pineapple cakes, small rectangular shortbread pastries with pineapple filling', 'a photo of a pineapple cake pastry'],
  '珍珠奶茶': ['a photo of bubble milk tea with black tapioca pearls in a cup', 'a photo of boba tea'],
  '蚵仔煎': ['a photo of a Taiwanese oyster omelette covered in red sauce', 'a photo of an oyster omelet with egg and greens', 'a photo of a gooey starchy egg omelette with small oysters and sweet red sauce on a plate', 'a photo of oysters and eggs frying on a night market griddle'],
  '魯肉飯': ['a photo of braised minced pork over rice in a bowl', 'a photo of lu rou fan, Taiwanese braised pork rice'],
  '小籠包': ['a photo of xiaolongbao soup dumplings in a bamboo steamer', 'a photo of round steamed soup dumplings with pleated tops', 'a photo of steamed buns with swirled pleats in a bamboo basket'],
  '牛肉麵': ['a photo of Taiwanese beef noodle soup with chunks of beef', 'a photo of a bowl of beef noodles in brown broth'],
  '蔥油餅': ['a photo of a flaky Chinese scallion pancake', 'a photo of a flat pan-fried green onion pancake'],
  '臭豆腐': ['a photo of deep fried stinky tofu with pickled cabbage', 'a photo of fried tofu cubes, Taiwanese street food'],
  '肉圓': ['a photo of ba-wan, a Taiwanese meatball in translucent gelatinous dough with sauce', 'a photo of a translucent round dumpling covered in sweet sauce', 'a photo of a glossy gelatinous blob in thick brown sauce in a small bowl', 'a photo of a sticky chewy glutinous dumpling smothered in brown gravy']
};

// 不是題目的東西。沒有這些選項，模型會硬把任何圖片歸到九個題目之一。
const OTHERS = {
  '水餃': ['a photo of boiled crescent-shaped dumplings', 'a photo of pan-fried gyoza potstickers'],
  '包子': ['a photo of a large fluffy white steamed bun'],
  '拉麵': ['a photo of Japanese ramen with a soft boiled egg'],
  '炒飯或白飯': ['a photo of fried rice', 'a photo of plain white rice'],
  '其他飲料': ['a photo of coffee', 'a photo of a glass of juice or tea without pearls'],
  '披薩': ['a photo of a pizza'],
  '蛋糕或餅乾': ['a photo of a slice of cake', 'a photo of cookies'],
  '麵包': ['a photo of bread'],
  '炸雞': ['a photo of fried chicken'],
  '水果': ['a photo of fresh fruit', 'a photo of a pineapple'],
  '其他料理': ['a photo of a salad', 'a photo of a plate of meat and vegetables', 'a photo of a hamburger'],
  '人物': ['a photo of a person', 'a selfie of a face'],
  '動物': ['a photo of a cat', 'a photo of a dog'],
  '風景或建築': ['a photo of a landscape', 'a photo of a building or street'],
  '文字或畫面截圖': ['a screenshot of text', 'a photo of a menu or sign with text'],
  '日常物品': ['a photo of an everyday object', 'a photo of a room']
};
const GROUPS = { ...TOPICS, ...OTHERS };
const LABELS = Object.values(GROUPS).flat();

// 判定標準：該題目排第一名，或機率達到這個值。調高較嚴格，調低較寬鬆。
const PASS = 0.3;

let model;
const files = {};
function getModel() {
  model ??= pipeline('zero-shot-image-classification', MODEL, {
    dtype: 'q8',
    device: 'wasm',
    progress_callback: p => {
      if (p.status !== 'progress') return;
      files[p.file] = p.loaded || 0;
      postMessage({ progress: Object.values(files).reduce((a, b) => a + b, 0) });
    }
  }).catch(e => { model = undefined; throw Object.assign(e, { code: 'model' }); });
  return model;
}

let queue = Promise.resolve();
onmessage = ({ data }) => { queue = queue.then(() => run(data)); };

async function run({ id, topic, pixels, width, height }) {
  try {
    const classify = await getModel();
    postMessage({ ready: true });
    const image = new RawImage(new Uint8ClampedArray(pixels), width, height, 4).rgb();
    const scores = Object.fromEntries(
      (await classify(image, LABELS, { hypothesis_template: '{}' })).map(r => [r.label, r.score])
    );
    const rank = Object.entries(GROUPS)
      .map(([name, labels]) => [name, labels.reduce((s, l) => s + scores[l], 0)])
      .sort((a, b) => b[1] - a[1]);
    const mine = rank.find(r => r[0] === topic)[1];
    postMessage({ id, match: rank[0][0] === topic || mine >= PASS, seen: rank[0][0], mine, rank });
  } catch (e) {
    console.error(e);
    postMessage({ id, error: e.code === 'model' ? 'model' : 'failed' });
  }
}
