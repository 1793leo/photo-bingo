# 圖片賓果

瀨戶內旅行用的 5x5 圖片賓果。點任何一個問號拍照或上傳，會自動填進符合的格子。

- `index.html`：畫面與遊戲邏輯
- `topics.js`：題目、說明與辨識描述
- `vectors.bin`：題目描述的向量。改了 `topics.js` 就要用 `build.html` 重新產生
- `worker.js`：圖片辨識（MobileCLIP S0 + `ort/` 的 ONNX Runtime）與判定標準

辨識在瀏覽器內執行，照片不會上傳。第一次使用會從 Hugging Face 下載約 46 MB 的模型。

啟用網頁：Settings → Pages → Deploy from a branch → `main` / `(root)`。

`scene.js` 畫像素風背景。字型為 [Cubic 11（俐方體11號）](https://github.com/ACh-K/Cubic-11)，授權見 `Cubic_11-LICENSE.txt`。
