# 安裝包驗證紀錄

## 1.2.2（2026-12-14）

1. 版本與腳本同步為 1.2.2。沿用雙架構 launcher 和原 App 識別碼，由 LifeNomad LLC 簽署。Apple 公證 Accepted，已裝訂票證。提交 ID `8028157c-8d69-4685-a4e4-d6618c9ef5bd`。
2. ZIP SHA-256 `f1947b8a9e158d858be1dc9db5dd2a351fcec27c7274d55c0a7f8f63e9d19650`，腳本 SHA-256 `a192a1546ba614fd68cc2d5e341a22ad8191a81b4ee58251496e2a1904cb5c6c`。
3. 測試涵蓋安裝腳本、兩種解壓方式和 Gatekeeper。實體 Intel、舊 macOS 和全新帳號的互動登入尚未完整驗證。

## 2026-12-13 封裝前測試（候選檔）

1. 原有 Bundle ID 與雙架構 launcher 不變，原簽署者為 ShiFu 的開發者，候選版改由 LifeNomad LLC 簽署。macOS 可能重新要求確認開啟或授權。未更動發布版號，以 ZIP 雜湊辨識這次候選檔。
2. 測試通過 16 項。隔離 HOME 用官方實際下載物跑備援安裝函式，arm64 與 Rosetta x86_64 都取得已核對 SHA-256、GitHub 簽章的 gh 2.102.0 及完整 Codex CLI 0.177.4。臨時目錄會觸發 Codex 輔助程式路徑警告，另用隔離的使用者快取目錄確認兩版啟動正常。未改日常工具、未登入測試帳號。
3. Apple 公證 Accepted，已 staple。用 ditto、unzip 及帶隔離屬性的副本檢查，三者的 codesign、stapler validate、Gatekeeper 均通過，解壓腳本與正本一致。未在實體 Intel、macOS 13 或全新帳號完成互動安裝。
4. 公證提交 ID `a7d8ef75-5b1e-4cb5-8937-abb99a7f3dd5`。ZIP SHA-256 `7ab380407dc8a88d96ef8615dc6d658df3ae12cef11ba9c816cfca8f65d980ca`。腳本 SHA-256 `75e7d8ef5cf2b5df43c867e111d7b0dea4c3ff93768bc1c88b77e5d0c8cb3aaa`。

## 1.2.1（2026-11-02）

只改版號與 ZIP 封裝方式，安裝邏輯與 1.2.0 相同；launcher 沿用 1.2.0 已驗證的 universal binary。

- App 版本 1.2.1；ZIP 內安裝腳本與本分支來源逐位元一致。
- ZIP 不含 `._` 隱藏檔（12 個項目）。
- Developer ID 簽名、Apple 公證（Accepted）、staple。
- 最終 ZIP 分別用 `unzip`、`ditto -x -k`、帶 quarantine 的 `ditto -x -k` 三種方式解壓：`codesign --verify --deep --strict`、`stapler validate` 均通過，Gatekeeper 回覆 `accepted / Notarized Developer ID`。舊 1.2.0 ZIP 用 `unzip` 解壓會回 `a sealed resource is missing or invalid`。
- Bash 語法與 13 項隔離回歸測試通過。
- 實機安裝尚待驗證的項目同 1.2.0（見下方「尚待驗證」），這一版沒有另外做實機測試。

公證提交 ID：`e4e67ebb-dc49-4f85-81bf-638fd923a92e`

ZIP SHA-256：`6f8baf748a591a233f79ab4c57b4d09410c22cfa472f36dbebf01e9e14cf3e86`

安裝腳本 SHA-256：`4b82b7d261b11971599bd5933ffeb0f16d545836100e02144020bb6f6013cae8`

## 1.2.0（2026-10-01）

### 已通過

- App 版本 1.2.0；ZIP 內安裝腳本與本分支來源逐位元一致。
- Launcher：x86_64、arm64；最低 macOS 11，安裝腳本要求 macOS 13 以上。
- Developer ID 簽名、Apple 公證（Accepted）、staple。
- 最終 ZIP 重新解壓：`codesign --verify --deep --strict`、`stapler validate` 均通過，Gatekeeper 回覆 `accepted / Notarized Developer ID`。
- Bash 語法、diff 格式與 13 項隔離回歸測試通過。
- Claude、ChatGPT arm64／x86_64 官方下載 ZIP：完整下載、SHA-256、解壓、架構、簽名檢查通過；未啟動 App。

公證提交 ID：`982dd02e-6192-464c-a962-78ea91ea654e`

ZIP SHA-256：`6e9f36365fb914f765e9a05aa97b456dc7e91f65acf1d14c4ebcd1eeefb475ea`

安裝腳本 SHA-256：`c924edeee41722e1bbabe39b4ffdd27eafb4060b74460618d43498fc8cea74b4`

### 尚待驗證

- Intel、Apple Silicon 乾淨環境全選安裝及桌面 App 實際開啟。
- Rosetta 啟動、macOS 13、Homebrew 失敗備援與實機中斷重跑。
- GitHub CLI／Codex 完整發行包下載：本次連線中斷／逾時，未完成完整檔案驗證。來源 URL／預期 SHA 已核對，執行時仍會檢查 SHA；模擬測試不代表真實安裝成功。
- 補 Intel 分流及部分失敗、補裝完成畫面的真實截圖。

## 回驗方式

使用 `ditto -x -k` 或 `unzip` 解壓 ZIP（1.2.1 起兩者都應通過），再對其中 App 執行：

```sh
codesign --verify --deep --strict "雷蒙的 AI 基礎環境安裝包(MAC).app"
spctl -a -vvv -t exec "雷蒙的 AI 基礎環境安裝包(MAC).app"
xcrun stapler validate "雷蒙的 AI 基礎環境安裝包(MAC).app"
```

公證證明封裝通過 Apple 檢查，不代表所有硬體上的工具安裝均已實測。
