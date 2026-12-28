# 圖片賓果

3x3 台灣小吃賓果。點格子上傳照片，辨識符合題目就把照片填進該格。

- `index.html`：畫面與遊戲邏輯
- `worker.js`：圖片辨識（Transformers.js + CLIP），題目描述與判定標準都在這裡

辨識在瀏覽器內執行，照片不會上傳。第一次使用會從 Hugging Face 下載約 150 MB 的模型。

啟用網頁：Settings → Pages → Deploy from a branch → `main` / `(root)`。
