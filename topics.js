// 賓果題目：改題目和描述都改這個檔案，改完要用 build.html 重新產生 vectors.bin。格子順序每次隨機。
// name  題目名稱
// was   改名前的名稱，讓已上傳的照片跟著過來
// alias 打字輸入時也接受的別名，用空格分開
// en    給辨識模型看的英文外觀描述（模型只懂英文）
// center: true  固定放在正中間
// min   這一題自己的門檻，沒寫就用 worker.js 的 PASS
// ok    可以同時出現在照片裡、不算認錯的其他題目
const SEA = ['海邊夕陽', '瀨戶內海', '海上鳥居', '高屋神社', '漩渦'];

export const TOPICS = [
  { name: '桃子', alias: '桃太郎 白桃 水蜜桃',
    en: ['a photo of a peach', 'a photo of a peach-shaped object or souvenir', 'a pink peach shaped decoration', 'a statue or mailbox of Momotaro the peach boy'] },
  { name: '漩渦', alias: '旋渦 渦潮 鳴門',
    en: ['a photo of a whirlpool in the sea', 'a photo of the Naruto whirlpools', 'a photo of swirling white foam and turbulent currents in the ocean', 'a photo of a tidal whirlpool seen from a boat or a bridge', 'an aerial photo of a spiral vortex in blue sea water'] },
  { name: '倉敷遊船', min: .6, was: '日式小船', alias: '川舟 遊船 小船 倉敷川 倉敷',
    en: ['a photo of a canal boat ride in the Kurashiki Bikan historical quarter', 'a photo of tourists in a small wooden boat on a narrow canal lined with willow trees and stone walls', 'a photo of a boatman with a pole steering a wooden boat past white-walled Japanese storehouses', 'a photo of people wearing straw hats in a wooden boat on a canal', 'a photo of a traditional wooden river boat on a calm canal in an old Japanese town'] },
  { name: '日式城堡', alias: '城樓 天守閣 岡山城 廣島城 松山城 高松城',
    en: ['a photo of a Japanese castle', 'a photo of a Japanese castle keep with tiled roofs on a stone wall', 'a photo of a black Japanese castle tower'] },
  { name: '海上鳥居', alias: '嚴島神社 宮島鳥居 大鳥居 紅色鳥居', ok: ['海邊夕陽', '瀨戶內海'],
    en: ['a photo of the giant red floating torii gate in the sea at Itsukushima Shrine', 'a photo of a big red torii gate standing in water'] },
  { name: '鹿', alias: '小鹿 梅花鹿',
    en: ['a photo of a deer', 'a photo of a sika deer in a town', 'a photo of a deer near people'] },
  { name: '皮克敏', alias: 'pikmin',
    en: ['a photo of Pikmin characters from the Nintendo game', 'small red, blue and yellow plant-like Pikmin figures with leaves on their heads', 'a Pikmin statue in a park', 'Pikmin plush toys and merchandise'] },
  { name: '廣島燒', alias: '大阪燒 御好燒 什錦燒', ok: ['牡蠣'],
    en: ['a photo of Hiroshima style okonomiyaki with noodles and egg', 'a photo of okonomiyaki covered in brown sauce and green onion on an iron griddle', 'a photo of a savory Japanese cabbage pancake'] },
  { name: '牡蠣', alias: '生蠔 蚵仔 蠔', ok: ['廣島燒'],
    en: ['a photo of oysters', 'a photo of grilled oysters in the shell', 'a photo of raw oysters on a plate', 'a photo of Japanese deep fried oysters'] },
  { name: '路面電車', alias: '電車 輕軌',
    en: ['a photo of a tram on a city street', 'a photo of a Japanese streetcar', 'a photo of an old tram at a tram stop'] },
  { name: '楓葉饅頭', alias: '紅葉饅頭',
    en: ['a photo of momiji manju, maple leaf shaped cakes', 'a small brown cake shaped like a maple leaf', 'a maple leaf shaped pastry with filling'] },
  { name: '橘子', alias: '柑橘 蜜柑 柳橙',
    en: ['a photo of mandarin oranges', 'a photo of oranges on a tree', 'a photo of a glass or bottle of orange juice', 'a photo of citrus oranges in a crate'] },
  { name: '木造溫泉', alias: '道後溫泉 溫泉本館 湯屋',
    en: ['a photo of Dogo Onsen, a traditional wooden Japanese bathhouse building', 'a photo of an old multi-storey wooden Japanese hot spring inn', 'a photo of a traditional wooden Japanese bathhouse at night', 'a photo of a Japanese bathhouse with many layered tiled roofs in a town street'] },
  { name: '海邊夕陽', alias: '日落 黃昏 晚霞', ok: [...SEA, '大橋', '其他船隻', '大船'],
    en: ['a photo of a sunset over the sea', 'a photo of an orange sky at sunset on the beach', 'a photo of a silhouette at sunset by the ocean'] },
  { name: '烏龍麵', alias: '烏冬 讚岐',
    en: ['a photo of a bowl of udon noodles', 'a photo of thick white Japanese udon noodles', 'a photo of cold udon noodles with dipping sauce', 'a photo of udon with tempura'] },
  { name: '橄欖樹', alias: '橄欖', ok: ['瀨戶內海'],
    en: ['a photo of an olive tree', 'a photo of olives on a branch', 'a photo of an olive grove'] },
  { name: '呆呆獸', alias: 'slowpoke 寶可夢', ok: ['人孔蓋'],
    en: ['Slowpoke, the pink Pokemon', 'a photo of a pink Slowpoke Pokemon plush toy', 'a photo of a pink Slowpoke Pokemon statue or decoration', 'a manhole cover with a pink Slowpoke Pokemon'] },
  { name: '高屋神社', alias: '天空鳥居', ok: ['海邊夕陽', '瀨戶內海'],
    en: ['a photo of a stone torii gate on a mountain top overlooking a town and the sea', 'a photo of a torii gate in the sky at the top of stone stairs', 'a photo of a grey stone torii gate with a view from a mountain', 'a photo of a white stone torii gate against a blue sky', 'a photo of a stone torii gate standing alone on a hilltop'] },
  { name: '貓咪', alias: '小貓 貓',
    en: ['a photo of a cat', 'a photo of a stray cat on a street', 'a photo of a cat sleeping'] },
  { name: '腳踏車', alias: '自行車 單車', ok: [...SEA, '大橋'],
    en: ['a photo of a bicycle', 'a photo of a parked bicycle by the sea', 'a photo of a person riding a bicycle', 'a photo of rental bicycles'] },
  { name: '檸檬', alias: '檸檬汽水 檸檬蛋糕',
    en: ['a photo of lemons', 'a photo of lemons on a tree', 'a photo of a lemon drink or lemonade', 'a photo of lemon cakes or lemon flavored products with yellow packaging'] },
  { name: '金刀比羅宮', alias: '金比羅 琴平宮', ok: ['一般日式房屋', '一般鳥居或神社'],
    en: ['a photo of Kotohira-gu, Konpira shrine in Kagawa', 'a photo of a long stone stairway leading up to a Japanese shrine', 'a photo of a Japanese shrine main hall with a cypress bark roof surrounded by forest', 'a photo of stone steps lined with souvenir shops and stone lanterns', 'a photo of the Konpira dog statue or yellow shrine amulets'] },
  { name: '瀨戶內海', alias: '海景 大海 小島', ok: [...SEA, '橄欖樹', '腳踏車', '大橋', '其他船隻', '大船'],
    en: ['a photo of the sea with many small islands', 'a photo of a calm blue sea and islands on the horizon', 'a photo of a view of the Seto Inland Sea', 'a photo of a beach and the ocean'] },
  { name: '人孔蓋', alias: '下水道蓋 水溝蓋', ok: ['呆呆獸'],
    en: ['a photo of a decorative Japanese manhole cover', 'a photo of a colorful painted manhole cover on the street', 'a photo of a round metal manhole cover with a design'] },
  { name: '布丁狗', alias: 'pompompurin', center: true,
    en: ['Pompompurin, the Sanrio yellow dog with a brown beret', 'a photo of a Pompompurin plush toy', 'Pompompurin character merchandise', 'a cute yellow cartoon dog wearing a brown hat'] }
];

// 不是題目的東西。沒有這些選項，模型會硬把任何圖片歸到某個題目。
export const OTHERS = {
  '人物': ['a selfie of a person', 'a photo of a group of people'],
  '街景': ['a photo of a city street', 'a photo of a city skyline at night', 'a photo of a crowded shopping street with neon signs', 'a photo of an empty country road', 'a photo of a modern building', 'a photo of a shop front'],
  '一般日式房屋': ['a photo of an ordinary Japanese house', 'a photo of a Japanese temple'],
  '老街': ['a photo of an old Japanese street with white-walled storehouses', 'a photo of traditional Japanese merchant houses along a street', 'a photo of a woman in a kimono in an old town', 'a photo of a canal in an old Japanese town without boats'],
  '一般鳥居或神社': ['a photo of a small shrine in a forest'],
  '山或樹林': ['a photo of a mountain forest', 'a photo of a tree in a park'],
  '河流或湖泊': ['a photo of a river in a city', 'a photo of a lake'],
  '花': ['a photo of flowers'],
  '狗': ['a photo of a real dog', 'a photo of a puppy', 'a photo of a dog with a collar'],
  '鳥': ['a photo of a bird'],
  '汽車或火車': ['a photo of a car', 'a photo of a train at a railway station', 'a photo of a bus', 'a photo of a motorcycle'],
  '大橋': ['a photo of a large suspension bridge over the sea', 'a photo of a long cable-stayed bridge between islands', 'a photo of people posing in front of a big bridge and the sea'],
  '大船': ['a photo of a ferry ship'],
  '其他船隻': ['a photo of a fishing boat', 'a photo of a sailboat on the sea', 'a photo of boats in a harbor'],
  '一般海浪或瀑布': ['a photo of waves breaking on rocks', 'a photo of a waterfall', 'a photo of the wake behind a boat'],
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
