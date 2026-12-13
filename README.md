# AI Agent 學習資源｜免費教學 + Starter Kit 設定包

> 精選 Claude Code／Codex 中文學習資源，非工程師也能上手。  
> 免費教學文章 + 可直接丟給 AI 執行的設定包 + Mac 一鍵環境安裝包。

🌐 **網站**：[cc.lifehacker.tw](https://cc.lifehacker.tw)  
📬 **教學文 & 電子報**：[raymondhouch.com](https://raymondhouch.com/)  
📦 **最新 Release**：[v1.3.3 — Mac 安裝包 1.2.2](https://github.com/Raymondhou0917/claude-code-resources/releases/tag/v1.3.3)

---

## 這個 Repo 有什麼？

### 📖 學習資源網站

AI Agent 自學入口（[cc.lifehacker.tw](https://cc.lifehacker.tw)），包含：

- **四步自學路徑** — 認識 AI Agent → 安裝工具 → 第一個任務 → Starter Kit，每一步附教材與完成目標
- **獨立免費導讀** — [AI Agent 入門](https://cc.lifehacker.tw/learn/ai-agent-basics/)與 [Mac 安裝圖解](https://cc.lifehacker.tw/learn/mac-setup/)，無 JavaScript 也能閱讀；舊 `#lesson-1`、`#lesson-2` 連結自動轉到新頁

- **精選免費資源** — 安裝教學、應用案例、技術文件，依場景分類
- **免費導讀** —〈AI Agent 是什麼？〉、〈Mac 一鍵環境安裝包〉圖解（[直接開安裝包教學](https://cc.lifehacker.tw/#lesson-2)）
- **Starter Kit 設定包** — 6 份可直接丟給 AI 執行的設定文件
- **迷你課程導覽** — 由淺入深的系列教學，每篇獨立閱讀
- **應用案例展示** — 非工程師用 Claude Code 實際打造的工具

### 🗺 AI Agent 雙棲知識地圖

如果你正在比較 Claude Code 和 Codex，可以先看這張圖：它把學習路線分成「入門、活用、高手」三層，整理兩者各自優勢，以及 Context、Compact、Skills、SSOT 這些共用底層心法。

![Claude Code × Codex 雙棲進化地圖](images/claude-code-codex-dual-agent-map.png)

### 🧰 環境安裝包（開源・步驟 0）

Mac 一鍵把 git／Homebrew／GitHub 裝好；開場用 checkbox 勾選要裝的 Claude／Codex（桌面版或終端機版，可複選）。不綁課程、已裝好的會自動跳過，可重跑。

- 圖解教學（含 16 張截圖）：[cc.lifehacker.tw/#lesson-2](https://cc.lifehacker.tw/#lesson-2)
- 使用說明：[`env-installer/README.md`](env-installer/README.md)
- 腳本：[`install-mac.sh`](env-installer/install-mac.sh)
- 下載簽名＋公證版 App：[安裝包 1.2.2 的 ZIP](https://github.com/Raymondhou0917/claude-code-resources/releases/download/v1.3.3/raymond-ai-env-installer-mac.zip)

### 🛠 Starter Kit（開源設定包）

每份設定包上半給人看（為什麼需要、裝完會怎樣），下半給 AI 執行（完整指令 + 驗證）。  
丟給 Claude Code 或 Codex 說「照這份文件幫我設定」就能用。支援 **macOS / Linux / Windows**。

AI 執行時會自動：詢問你的個人化偏好 → 偵測既有配置並確認 → 安裝完用白話文條列總結做了什麼。

| # | 設定包 | 解決什麼問題 |
|:--|:--|:--|
| 01 | [終端機優化](starter-kit/01-terminal-setup.md) | 滑鼠支援、減少閃爍、`cc` 快捷啟動（含 Windows + WMUX） |
| 02 | [外部編輯器](starter-kit/02-external-editor.md) | 長指令不再痛苦，用編輯器寫 Prompt |
| 03 | [跨 Agent 安全三件套](starter-kit/03-safe-delete.md) | Claude Code／Codex：垃圾桶 + 危險指令黑名單 + 權限護欄 |
| 04 | [跨 Agent MCP 推薦清單](starter-kit/04-mcp-essentials.md) | Claude Code／Codex 都能讀網頁、操作瀏覽器與串接 Google Workspace |
| 05 | [線上部署](starter-kit/05-deploy-online.md) | 一句話把作品部署上線 |
| 06 | [狀態列設定](starter-kit/06-statusline.md) | 一眼看到模型、額度、Git、時鐘／Session |

### 🎓 迷你課程

想要更系統性地學？24 小時入門迷你課，從安裝到實戰一次搞定：

→ [**Claude Code 24 小時入門迷你課**](https://lifehacker.tw/courses/24hr-claude-code-tutorial?affcode=git)

想把 AI 練成自己的分身、用中文指揮它處理工作：

→ [**超級 AI 個體｜體驗課**](https://shifu.tw/course/trial/ai-agent-bootcamp)

## 怎麼用？

**方法 1：直接看網站**  
→ [cc.lifehacker.tw](https://cc.lifehacker.tw)

**方法 2：先裝環境（Mac）**  
→ 下載 [環境安裝包 ZIP](https://github.com/Raymondhou0917/claude-code-resources/releases/download/v1.3.3/raymond-ai-env-installer-mac.zip)，或看圖解 [cc.lifehacker.tw/#lesson-2](https://cc.lifehacker.tw/#lesson-2)

**方法 3：複製 Starter Kit 的 raw 連結，貼給 Claude Code 或 Codex**  
→ 點進任一設定包，複製 raw URL，貼到對話框

**方法 4：看完整 70 分鐘 Claude Code 超詳細入門教學影片**  
→ [https://youtu.be/xo7dE80ktu4](https://youtu.be/xo7dE80ktu4)

## 網站維護

- 首頁：`index.html`；共用樣式：`styles.css`。
- 免費導讀正本：`learn/ai-agent-basics/index.html`、`learn/mac-setup/index.html`；閱讀樣式：`learn/learn.css`。直接編輯 HTML，不再維護原 `course-articles.js` 彈窗內容。
- `python3 scripts/build-public.py` 產生 `dist/`，只發布 allowlist 中的內容；`dist/` 已有檔案時，先移到 repo 外暫存，再重新建置。
- Sitemap 包含首頁與兩篇導讀，各頁 `lastmod` 依自己的 Git 內容日期產生；尚未 commit 的新預覽頁不填入日期。
- 標題字型保留 Glow Sans TC Wide。建置會核對全站中文字與 `fonts/coverage.json`，缺字就停止；新增文案後若提示缺字，從 [Glow Sans v0.93](https://github.com/welai/glow-sans/releases/tag/v0.93) 取得 TC Wide 的 Bold／ExtraBold OTF，用安裝了 `fonttools[woff]` 的 Python 執行 `python3 scripts/subset-fonts.py /path/to/otfs`，再遞增 `styles.css` 兩個字型 URL 的版本號。完整原檔放 repo 外，`_originals-backup` 不發布。
- 字型腳本依 [上游 issue #22](https://github.com/welai/glow-sans/issues/22) 補回「值、告、教、清、真」的 Unicode 字形對應，保留網站原文字碼；授權見 `fonts/OFL.txt`。

## 版本更新

完整紀錄見 [`CHANGELOG.md`](CHANGELOG.md)。

| 版本 | 重點 |
|:--|:--|
| [v1.3.3](https://github.com/Raymondhou0917/claude-code-resources/releases/tag/v1.3.3) | Mac 安裝包 1.2.2，修復 GitHub CLI 安裝中斷 |
| [v1.3](https://github.com/Raymondhou0917/claude-code-resources/releases/tag/v1.3) | Mac 一鍵 AI 環境安裝包（簽名公證 ZIP + 圖解） |
| [v1.2](https://github.com/Raymondhou0917/claude-code-resources/releases/tag/v1.2) | Starter Kit #06 狀態列大升級（Fable 5 額度等） |

## 作者

**[雷蒙三十](https://raymondhouch.com)** — 超級個體、一人公司實踐者。  
經營數位工作術和 AI 應用的線上課程與電子報，用 Claude Code 打造了 20+ 個工具和自動化系統。

- 🌐 [雷蒙公開教學文 & 免費訂閱電子報](https://raymondhouch.com/)
- 📺 [YouTube — 柚智夫妻](https://www.youtube.com/c/yuiraymond)
- 💬 [Threads @raymond0917](https://www.threads.com/@raymond0917)
- 📘 [Facebook](https://www.facebook.com/raymondhou0917)

## 授權

- **Starter Kit 設定包**：[CC BY-NC-SA 4.0](LICENSE) — 歡迎個人使用、學習、分享，禁止商業用途。修改後需以相同授權釋出並標註出處。
- **環境安裝包（env-installer）**：開源、不綁課程；歡迎個人使用與分享。
- **網站內容（文章、課程）**：© 2026 雷蒙三十。歡迎個人學習、筆記引用、社群分享心得，請標註出處。禁止未授權的商業用途或整篇搬運。
