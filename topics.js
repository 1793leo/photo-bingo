// 賓果題目：改題目和描述都改這個檔案，改完要用 build.html 重新產生 vectors.json。格子順序每次隨機。
// name  題目名稱
// info  點開格子時顯示的說明
// en    給辨識模型看的英文外觀描述（模型只懂英文）
// center: true  固定放在正中間
// ok    可以同時出現在照片裡、不算認錯的其他題目
const SEA = ['海邊夕陽', '瀨戶內海', '跨海大橋', '海上鳥居', '高屋神社', '日式小船'];

export const TOPICS = [
  { name: '桃子', info: '桃子造型的物品，或真的桃子。岡山是桃太郎和白桃的故鄉。',
    en: ['a photo of a peach', 'a photo of a peach-shaped object or souvenir', 'a pink peach shaped decoration', 'a statue or mailbox of Momotaro the peach boy'] },
  { name: '牛仔', info: '牛仔藍霜淇淋、牛仔布包，或牛仔街的裝飾。可以到倉敷兒島的牛仔街找。',
    en: ['a photo of blue denim fabric', 'a photo of a denim bag', 'a photo of blue soft serve ice cream', 'a photo of jeans hanging as street decoration', 'a photo of blue jeans'] },
  { name: '日式小船', info: '日式小船，或運河上的遊船。倉敷美觀地區有手划的川舟。', ok: ['海邊夕陽', '瀨戶內海'],
    en: ['a photo of a small wooden Japanese boat on a canal', 'a photo of tourists in a wooden rowboat on a canal with willow trees', 'a photo of a boatman with a straw hat on a river boat'] },
  { name: '日式城堡', info: '日式城堡的天守或城樓。岡山城、廣島城、松山城都算。',
    en: ['a photo of a Japanese castle', 'a photo of a Japanese castle keep with tiled roofs on a stone wall', 'a photo of a black Japanese castle tower'] },
  { name: '海上鳥居', info: '立在海裡的紅色大鳥居：宮島的嚴島神社。退潮時拍也算。', ok: ['海邊夕陽', '瀨戶內海'],
    en: ['a photo of the giant red floating torii gate in the sea at Itsukushima Shrine', 'a photo of a big red torii gate standing in water'] },
  { name: '鹿', info: '真的鹿。宮島街上就有。',
    en: ['a photo of a deer', 'a photo of a sika deer in a town', 'a photo of a deer near people'] },
  { name: '皮克敏', info: '皮克敏的造景、裝飾或商品。皮克敏露臺在廣島的宮島服務區（下行線），屬期間限定。',
    en: ['a photo of Pikmin characters from the Nintendo game', 'small red, blue and yellow plant-like Pikmin figures with leaves on their heads', 'a Pikmin statue in a park', 'Pikmin plush toys and merchandise'] },
  { name: '廣島燒', info: '有麵條和高麗菜、一層層疊起來的廣島風大阪燒。', ok: ['牡蠣'],
    en: ['a photo of Hiroshima style okonomiyaki with noodles and egg', 'a photo of okonomiyaki covered in brown sauce and green onion on an iron griddle', 'a photo of a savory Japanese cabbage pancake'] },
  { name: '牡蠣', info: '牡蠣料理，生的、烤的、炸的都算。', ok: ['廣島燒'],
    en: ['a photo of oysters', 'a photo of grilled oysters in the shell', 'a photo of raw oysters on a plate', 'a photo of Japanese deep fried oysters'] },
  { name: '路面電車', info: '在馬路上跑的電車。廣島、岡山、松山都有。',
    en: ['a photo of a tram on a city street', 'a photo of a Japanese streetcar', 'a photo of an old tram at a tram stop'] },
  { name: '楓葉饅頭', info: '楓葉形狀的小蛋糕，宮島名產。包裝盒也可以試試。',
    en: ['a photo of momiji manju, maple leaf shaped cakes', 'a small brown cake shaped like a maple leaf', 'a maple leaf shaped pastry with filling'] },
  { name: '橘子', info: '橘子、柑橘類，或橘子商品。愛媛最多。',
    en: ['a photo of mandarin oranges', 'a photo of oranges on a tree', 'a photo of a glass or bottle of orange juice', 'a photo of citrus oranges in a crate'] },
  { name: '木造溫泉', info: '木造的溫泉建築，例如松山的道後溫泉本館。',
    en: ['a photo of Dogo Onsen, a traditional wooden Japanese bathhouse building', 'a photo of an old multi-storey wooden Japanese hot spring inn', 'a photo of a traditional wooden Japanese bathhouse at night'] },
  { name: '海邊夕陽', info: '海邊的夕陽。香川的父母濱、愛媛的下灘車站都很適合。', ok: SEA,
    en: ['a photo of a sunset over the sea', 'a photo of an orange sky at sunset on the beach', 'a photo of a silhouette at sunset by the ocean'] },
  { name: '烏龍麵', info: '烏龍麵，湯的、乾的都算。香川就是讚岐烏龍麵的家鄉。',
    en: ['a photo of a bowl of udon noodles', 'a photo of thick white Japanese udon noodles', 'a photo of cold udon noodles with dipping sauce', 'a photo of udon with tempura'] },
  { name: '橄欖樹', info: '橄欖樹或橄欖果實。小豆島是日本橄欖的發源地。', ok: ['瀨戶內海'],
    en: ['a photo of an olive tree', 'a photo of olives on a branch', 'a photo of an olive grove'] },
  { name: '呆呆獸', info: '寶可夢呆呆獸的商品、裝飾或人孔蓋。牠是香川縣的宣傳大使。', ok: ['人孔蓋'],
    en: ['Slowpoke, the pink Pokemon', 'a photo of a pink Slowpoke Pokemon plush toy', 'a photo of a pink Slowpoke Pokemon statue or decoration', 'a manhole cover with a pink Slowpoke Pokemon'] },
  { name: '高屋神社', info: '香川觀音寺市高屋神社的「天空鳥居」，從山頂俯瞰街道和海。', ok: ['海邊夕陽', '瀨戶內海'],
    en: ['a photo of a stone torii gate on a mountain top overlooking a town and the sea', 'a photo of a torii gate in the sky at the top of stone stairs', 'a photo of a grey stone torii gate with a view from a mountain'] },
  { name: '貓咪', info: '真的貓。尾道的貓之細道最有機會。',
    en: ['a photo of a cat', 'a photo of a stray cat on a street', 'a photo of a cat sleeping'] },
  { name: '腳踏車', info: '腳踏車。尾道是島波海道自行車道的起點。', ok: SEA,
    en: ['a photo of a bicycle', 'a photo of a parked bicycle by the sea', 'a photo of a person riding a bicycle', 'a photo of rental bicycles'] },
  { name: '檸檬', info: '檸檬，或檸檬相關產品：檸檬汽水、檸檬蛋糕都行。',
    en: ['a photo of lemons', 'a photo of lemons on a tree', 'a photo of a lemon drink or lemonade', 'a photo of lemon cakes or lemon flavored products with yellow packaging'] },
  { name: '跨海大橋', info: '跨海大橋，或你們和大橋、海的合照。瀨戶大橋、島波海道的橋都算。', ok: ['海邊夕陽', '瀨戶內海'],
    en: ['a photo of a large suspension bridge over the sea', 'a photo of a long cable-stayed bridge between islands', 'a photo of people posing in front of a big bridge and the sea'] },
  { name: '瀨戶內海', info: '看得到海和小島的瀨戶內海海景。', ok: [...SEA, '橄欖樹', '腳踏車'],
    en: ['a photo of the sea with many small islands', 'a photo of a calm blue sea and islands on the horizon', 'a photo of a view of the Seto Inland Sea', 'a photo of a beach and the ocean'] },
  { name: '人孔蓋', info: '有特色圖案或彩繪的人孔蓋。', ok: ['呆呆獸'],
    en: ['a photo of a decorative Japanese manhole cover', 'a photo of a colorful painted manhole cover on the street', 'a photo of a round metal manhole cover with a design'] },
  { name: '布丁狗', info: '三麗鷗布丁狗的相關商品。', center: true,
    en: ['Pompompurin, the Sanrio yellow dog with a brown beret', 'a photo of a Pompompurin plush toy', 'Pompompurin character merchandise', 'a cute yellow cartoon dog wearing a brown hat'] }
];

// 不是題目的東西。沒有這些選項，模型會硬把任何圖片歸到某個題目。
export const OTHERS = {
  '人物': ['a selfie of a person', 'a photo of a group of people'],
  '街景': ['a photo of a city street', 'a photo of a city skyline at night', 'a photo of a crowded shopping street with neon signs', 'a photo of an empty country road', 'a photo of a modern building', 'a photo of a shop front'],
  '一般日式房屋': ['a photo of an ordinary Japanese house', 'a photo of a Japanese temple'],
  '一般鳥居或神社': ['a photo of a small shrine in a forest'],
  '山或樹林': ['a photo of a mountain forest', 'a photo of a tree in a park'],
  '河流或湖泊': ['a photo of a river in a city', 'a photo of a lake'],
  '花': ['a photo of flowers'],
  '狗': ['a photo of a real dog', 'a photo of a puppy', 'a photo of a dog with a collar'],
  '鳥': ['a photo of a bird'],
  '汽車或火車': ['a photo of a car', 'a photo of a train at a railway station', 'a photo of a bus', 'a photo of a motorcycle'],
  '大船': ['a photo of a ferry ship'],
  '拉麵或其他麵': ['a photo of ramen', 'a photo of ramen with a boiled egg and pork slices', 'a photo of soba noodles', 'a photo of pasta'],
  '飯類': ['a photo of a rice bowl', 'a photo of curry rice', 'a photo of sushi'],
  '其他料理': ['a photo of a plate of food', 'a photo of fried chicken', 'a photo of a pizza'],
  '甜點': ['a photo of bread','a photo of a cake', 'a photo of vanilla ice cream', 'a photo of cookies', 'a photo of a round bun'],
  '飲料': ['a photo of a cup of coffee', 'a photo of a glass of beer'],
  '其他水果': ['a photo of apples', 'a photo of grapes', 'a photo of strawberries'],
  '其他玩偶': ['a photo of a teddy bear', 'a photo of a cartoon character toy', 'a photo of Pikachu', 'a photo of Hello Kitty'],
  '文字或截圖': ['a screenshot of text', 'a photo of a sign with text'],
  '日常物品': ['a photo of an everyday object', 'a photo of a room', 'a photo of clothes']
};
