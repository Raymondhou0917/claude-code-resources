# 安裝包更新紀錄

## 1.2.2 — 2026-12-14

- 維持相同 App 識別碼與雙架構啟動器，改由 LifeNomad LLC 簽署並完成 Apple 公證。已能使用講義的同學不用重裝。

- 備援的 Codex CLI 更新到官方 0.177.4，分別核對兩種處理器的 SHA-256。已有可用的 CLI 會保留現有安裝並說明更新方式。

- 修正：備用路線（Intel、macOS 13–14、Homebrew 失敗退回）安裝 GitHub CLI 必失敗，畫面顯示 `Status: no signature`。GitHub 官方 `.pkg` 外殼本來就沒有 Installer 簽章，舊版用 `pkgutil --check-signature` 驗它一定不過。改下載同版本（2.102.0）官方 `macOS_arm64`／`macOS_amd64` zip：先比對 SHA-256，再用 `codesign` 確認 `bin/gh` 是 GitHub（Team ID `VEKTX9H2N7`）簽的 Developer ID，通過後裝到 `~/.local/bin/gh`，不再需要 `sudo`；不覆蓋既有檔案。（lifehacker-tw/ai-agent-bootcamp#173）
- 已在 Apple Silicon 上用隔離 HOME 實際下載、驗證並安裝 arm64 與 x86_64（Rosetta）兩版，`gh --version` 正常；Intel 與 macOS 13 實機仍待驗證。

## 1.2.1 — 2026-11-02（已完成簽名、公證與 ZIP 封裝）

- 修正：用第三方解壓縮工具（The Unarchiver、Keka、BetterZip 等）或 `unzip` 解開 ZIP 後，Mac 顯示「已損毀，無法打開」。原因是舊 ZIP 夾帶 `._` 開頭的 macOS 隱藏檔，被寫進 App 後簽名驗證失敗；改用 `ditto --norsrc --noextattr` 封裝，ZIP 不再含隱藏檔。
- 安裝流程、勾選項目與工具版本與 1.2.0 相同。

## 1.2.0 — 2026-10-01（已完成簽名、公證與 ZIP 封裝）

- 保留四個勾選項目、原安裝順序與完成畫面。
- Intel 與 macOS 13–14 改用官方下載，不強制安裝 Homebrew；Rosetta 啟動時切回 Apple Silicon 原生程序。
- 補齊 GitHub CLI、Codex CLI、Claude 與 ChatGPT 桌面版的直接下載路線；不再因備用模式直接取消已勾選工具。
- Homebrew 或個別工具失敗後接續其他工具；完成畫面與 exit code 反映失敗及 AI PATH 驗證結果。
- 固定官方二進位版本與 SHA-256，App 複製前檢查架構、最低系統版本、簽名與 Gatekeeper；不覆蓋無法驗證的既有 App。
- ChatGPT 桌面版採官方 macOS 14 下限；無法安裝時保留失敗狀態。

## 維護與驗證

版本號以 `install-mac.sh` 的 `VERSION` 為單一來源。固定官方二進位的 URL／SHA-256 亦在該檔；升版需重新核對官方發行來源。Claude Code 使用 Anthropic 官方安裝器。

```sh
bash -n env-installer/install-mac.sh
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s env-installer/tests -v
```

本版固定檔名 ZIP 已更新為 1.2.0，完成簽名、公證、staple 與解壓後驗證；詳細證據及尚待實機測試項目見 [VERIFICATION.md](./VERIFICATION.md)。

上游依據：[Homebrew Intel 安裝限制](https://github.com/Homebrew/install/pull/1140)、[GitHub CLI 發行包](https://github.com/cli/cli/releases)、[Codex 發行包](https://github.com/openai/codex/releases)、[ChatGPT 系統需求](https://help.openai.com/en/articles/9275200-downloading-the-chatgpt-macos-app)。
