# 🐹 Whack‑a‑Mole (Vibe Coding Edition)

一款純 **HTML/CSS/JavaScript** 的打地鼠小遊戲。按「開始」後，在 30 秒倒數內打到最多的地鼠就贏！

- 無框架、零相依：直接開啟 `index.html` 就能玩
- 可選難度（簡單 / 普通 / 困難）
- 支援鍵盤操作（地鼠出現時按 `Space` 或 `Enter` 打地鼠）
- 具備易讀的「vibe coding」註解，讓新手容易上手

---

## 🎮 遊戲說明
- 點擊「開始」：倒數從 30s 起算
- 地鼠會在 9 個洞中隨機出現，停留時間依難度而異
- 點擊地鼠（或按空白鍵/Enter）加 1 分
- 時間到會跳出結算視窗

---

## 🧱 專案結構
```
project-root/
├─ index.html     # 頁面骨架
├─ style.css      # 遊戲外觀
├─ game.js        # 遊戲邏輯（含 vibe coding 註解）
├─ README.md      # 你正在看的文件
└─ PROMPT.md      # 作業要求：繳交我使用的 prompt
```

---

## 🚀 本機執行
1. 下載或複製本專案
2. 直接 **雙擊開啟 `index.html`**（或右鍵以瀏覽器開啟）
3. 按「開始」開始遊戲

> 如果用 VS Code，建議安裝 Live Server 外掛，一鍵啟動本機伺服器更方便。

---

## 🌐 交作業：GitHub + GitHub Pages
### A) 用網頁上傳（最簡單）
1. 前往 GitHub 建立新 Repository（例如：`whack-a-mole-vibe`）
2. 在該 Repo 點 **Add file → Upload files**，把本專案的 5 個檔案一起上傳：
   - `index.html`、`style.css`、`game.js`、`README.md`、`PROMPT.md`
3. 完成上傳後，進入 **Settings → Pages**：
   - **Source** 選 `Deploy from a branch`
   - **Branch** 選 `main`（或 `master`）與 `/ (root)`
   - 儲存後等幾十秒，會得到一個可瀏覽的網址（例如：`https://你的帳號.github.io/whack-a-mole-vibe/`）

### B) 用 Git 指令（稍進階）
```bash
# 1) 初始化與首次提交
git init
git add .
git commit -m "feat: whack-a-mole (vibe coding edition)"

# 2) 連到 GitHub 遠端（把 YOUR_NAME 與 REPO_NAME 換成你的）
git branch -M main
git remote add origin https://github.com/YOUR_NAME/REPO_NAME.git
git push -u origin main
```

然後到 **Settings → Pages** 開啟 GitHub Pages 即可。

---

## 🧑‍💻 自訂/延伸（Optional）
- 改 30 秒為 45 或 60 秒
- 加入音效（打到地鼠 / 倒數提醒）
- 新增「Combo」與「Miss」判定
- 增加「排行榜」：用 localStorage 存最高分
- 美化地鼠（改用圖片或 SVG）

---

## 📄 授權
本專案使用 MIT License。可自由用於學習/教學/改作。祝寫作業順利！