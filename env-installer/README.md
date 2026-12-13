# ⚡ AI 基礎環境安裝包（開源版）：一鍵把電腦備好「AI 辦公室」

> **文件 ver. 3.4** ｜ **腳本 v1.2.2** ｜ **Last edited: 2026-12-14**
> ⭐ 初學者友善｜10～15 分鐘｜零程式基礎適用
> 這是專為想開始使用 AI Agent（如 Claude Code、Codex）的新手設計的**開源自動安裝工具**。
> **這不是程式碼，不用你寫任何指令！** 在 Mac 上下載解壓縮後「點兩下打開」，就能一口氣幫電腦裝好 AI 所需的基本文具與軟體。本課學員把它當**步驟 0**，跑完再進 Pro-Kit 01。

> **Intel 和 M 系列用同一包** 。如果你的電腦出現過「GitHub CLI 沒裝成功」和 `no signature`，請下載 1.2.2，從新解壓的資料夾打開。本版由 LifeNomad LLC 簽署，Mac 可能會再次請你確認。新版會自己選對檔案、檢查簽章，再把缺的工具補上。已經能用的會留著，重跑不會把所有工具升級。詳見[驗證紀錄](./VERIFICATION.md)。

> **這裡就是開源正本**（`env-installer/`）。課程 Pro-Kit 00（`content/pro-kit/00-env-setup.md`）直接連到這裡下載，不另存副本。

---

## 💡 為什麼需要這套安裝包？（零基礎 30 秒白話）

過去用網頁版 ChatGPT，就像在「打客服電話」：電話掛斷它就忘了，它也完全碰不到你的電腦檔案。  
而現在的 **AI Agent 是「住進你電腦裡的萬能秘書」**，能直接幫你閱讀教材、整理專案、自動化工作。

為了讓秘書能順利上工，這個小工具會自動幫你準備好 4 樣「辦公用品」：

| # | 必備項目 | 白話功能說明 |
| :-- | :-- | :-- |
| 1 | **Git** | 講義檔案櫃與安全備忘錄（讓 AI 隨時能存檔、反悔） |
| 2 | **軟體安裝工具** | 依電腦自動使用 Homebrew 或官方下載，不用自己選 |
| 3 | **GitHub CLI (`gh`)** | 雲端檔案庫連線工具 |
| 4 | **GitHub 登入** | 秘書的專屬識別證（讓 AI 能存取你的私人教材與專案） |

接著，你只需要用鍵盤勾選想使用的 **AI 秘書辦公桌（Claude 或 Codex 的桌面版 / 終端機版）**，按下 Enter，剩下的雜事通通自動搞定！

```text
挑你要裝的 AI 工具（用 ↑↓ 移動、空白鍵勾選、可複選；都不勾＝只裝基礎）：

  [x] Claude 桌面版      Claude 官方桌面 App
  [x] Claude 終端機版    Claude Code，終端機裡的 AI Agent
  [x] ChatGPT 桌面版     ChatGPT 官方桌面 App
  [x] Codex 終端機版     Codex CLI，終端機裡的 AI Agent
```

四個選項各自獨立，想裝哪個就勾哪個（**建議全選**，之後換路線最方便）。  
已經裝好的項目會自動跳過，所以**重跑幾次都沒關係**——中途被打斷、或之後想換路線，再雙擊一次就好。完成畫面會依**實際結果**打勾，跑完按一下 Enter 視窗就會自動關掉。

---

## 🍎 怎麼用（Mac 用戶：雙擊 App）

> 📸 每一步都有手把手圖文對照：👉 **[點我查看圖解操作步驟（操作.md）](./操作.md)**

1. 下載本資料夾的 [`雷蒙的 AI 基礎環境安裝包(MAC).zip`](<./雷蒙的 AI 基礎環境安裝包(MAC).zip>)（已通過 Apple 官方簽名與安全公證，雙擊即可）。
2. 瀏覽器通常會自動解壓成 App，**雙擊它打開**。
3. 開場用 ↑↓ 方向鍵與空白鍵勾選你要的 AI 工具（**建議全選**）、按 Enter，跟著終端機畫面走。
4. 中途可能請你輸入 Mac 開機密碼、或彈出瀏覽器登入 GitHub——這都是正常的安全流程。
5. 如果中途裝了系統的「命令列開發者工具」：裝完後會**自動接續**，請先保持視窗開啟；若中途關閉，再雙擊 App 即可重跑。

> [!TIP]
> ### 🛡️ 新手安心指南：三個「看起來壞了，其實一切正常」的狀況
>
> - **輸入密碼時看不到游標在動？**  
>   這是 Mac 終端機保護密碼隱私的正常行為（防止身旁的人偷看位數）。不要懷疑，直接打完你的開機密碼並按 Enter 即可！
> - **畫面卡住好幾分鐘不動？**  
>   那是在背後下載 Homebrew 大檔案（通常需要 3～5 分鐘），電腦沒有當機，請喝口水耐心稍等一下。
> - **跳出未識別開發者提示？**  
>   正式公證版通常可直接開啟；若系統彈出提示，對著 App 按 **右鍵 → 打開** 即可。

---

## 🪟 Windows 同學怎麼辦？（極簡 3 步走）

Windows 用戶不用看 Mac 的設定，也不需要安裝複雜的 WSL，照著以下 **3 個極簡步驟** 即可完成配置：

1. **安裝 Git（檔案櫃）**：
   - 前往 [Git 官方下載頁面](https://git-scm.com/download/win)，下載 **64-bit Windows Setup**。
   - 下載後打開安裝檔，**一路按「Next」到底直到完成**即可（選項保持預設）。
2. **取得 GitHub 識別證（授權登入）**：
   - 在開始選單搜尋並打開 **「終端機」（Terminal）** 或 **「PowerShell」**。
   - 輸入指令安裝工具：`winget install --id GitHub.cli`（按 Enter 執行）。
   - 輸入登入指令：`gh auth login`。
   - 依提示按 Enter 選擇：`GitHub.com` → `HTTPS` → `Yes` → `Login with a web browser`。
   - 畫面上會出現一組 8 碼英文驗證碼，瀏覽器會自動開啟登入頁面，貼上確認即完成！
3. **下載 AI 秘書桌面版（辦公桌）**：
   - 👉 **[下載 ChatGPT / Codex 桌面版官方安裝檔](https://openai.com/codex/)**（或 [ChatGPT 官方下載頁](https://openai.com/chatgpt/download/)）
   - 👉 **[下載 Claude Code 桌面版官方安裝檔](https://claude.ai/download)**

---

## 我的 Mac 舊舊的，能跑嗎？

安裝程式會自動檢查處理器與 macOS；勾選工具、安裝順序與操作方式不變。

| 你的電腦 | 安裝方式 |
| :-- | :-- |
| **Apple Silicon、macOS 15 以上** | 使用 Homebrew；安裝失敗的工具會改用官方下載重試。 |
| **Intel、macOS 13 以上** | 不依賴 Homebrew，使用各工具官方下載。 |
| **Apple Silicon、macOS 13–14** | 使用官方下載，不強制安裝 Homebrew。 |
| **macOS 12 以下** | 停止安裝，請先確認可升級版本或使用 AI 網頁版。 |

Claude 桌面版、Claude Code、GitHub CLI 與 Codex CLI 都有獨立安裝路線。
ChatGPT 桌面版依官方需求限 macOS 14 以上；不相容或未裝成功會明確列出，不算完成。
已可正常使用的工具會跳過；某個工具失敗時，其餘獨立工具仍繼續安裝。

> [!TIP]
> 不確定自己的版本？點螢幕左上角蘋果選單  → 「關於這台 Mac」就看得到。

---

## 裝完之後：開始你的 AI 之旅

- **一般朋友**：打開你剛裝好的 Claude 或 Codex 桌面版，就能體驗直接在電腦裡指揮 AI 的強大能力！想系統化學習如何把 AI 調教成個人專屬分身？歡迎參考 👉 [超級 AI 個體免費體驗課](https://shifu.tw/course/trial/ai-agent-bootcamp)。
- **課程學員**：恭喜完成「步驟 0」！現在可以回到課程單元 1-2，打開 Pro-Kit 01 開始長出你的 AI 數位分身了。

---

<details>
<summary>給技術協作者的維護說明（學員可略過）</summary>

- **開源 SSOT**：[`claude-code-resources/env-installer/`](https://github.com/Raymondhou0917/claude-code-resources/tree/master/env-installer)。課程 repo 不另存副本，Pro-Kit 00 直接連到這裡。
- `install-mac.sh` 是安裝邏輯與終端機文案的腳本正本；`.app` 沿用原有雙架構啟動器。封裝時同步腳本，使用 Developer ID 簽署、公證、裝訂票證，再從交付的 ZIP 解壓驗證。
- 定位是**開源版**（不綁課程內容、不連課程 repo）：只在**開場品牌**與**完成畫面 CTA** 導流到課程；`AD_URL` 一處改全部。
- 簽名＋公證過的 ZIP 直接發佈在本資料夾（`env-installer/`），下載連結固定指向 master 上的同名檔，改版時覆蓋 ZIP 即可，不用改課程連結。

</details>

---

## 相關資源

- 網站入口：[cc.lifehacker.tw](https://cc.lifehacker.tw)
- 體驗課／課程：[超級 AI 個體](https://shifu.tw/course/trial/ai-agent-bootcamp)
- 本 repo Starter Kit：[starter-kit/](../starter-kit/)
