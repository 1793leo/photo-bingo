# 圖片賓果

瀨戶內旅行用的 5x5 圖片賓果。直接拍照或上傳，會自動填進符合的格子；也可以點格子指定題目。

- `index.html`：畫面與遊戲邏輯
- `topics.js`：題目、說明與辨識描述（改題目只改這裡）
- `worker.js`：圖片辨識（Transformers.js + CLIP）與判定標準

辨識在瀏覽器內執行，照片不會上傳。第一次使用會從 Hugging Face 下載約 150 MB 的模型。

啟用網頁：Settings → Pages → Deploy from a branch → `main` / `(root)`。
