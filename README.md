# Word 小作家（word-quest）

國小三年級下學期 Word 課的學習平臺。學生在仿 Word 2021 的編輯器裡做作品，按「另存新檔」時會跳出仿 Windows 11 的存檔視窗，要自己點到「本機 > 本機磁碟 (D:) > 班級 > 座號姓名」的資料夾再存。存下去的是真的 .docx，老師後台可以預覽、下載單一檔案，或整班打包成 zip。

- `public/index.html`：學生端（仿 Windows 11 登入 → Word 2021 模擬器）
- `public/teacher.html`：老師後台（學生作品、班級名單、老師帳號、我的密碼）
- `public/word/`：Word 模擬器（`core.js` 文件引擎、`ui.js` 功能區、`app.js` 檔案後台、`win.js` Windows 11 檔案視窗與 D 槽、`docx.js` 產生 .docx、`platform.js` 登入與伺服器）
- `api/s.js` 學生 API、`api/t.js` 老師 API，資料存在 Vercel Blob（私有）

學生登入：選班級、選名字，密碼 thes＋學號。名單由老師在後台匯入學校班級名單 PDF。
C 槽（桌面、文件…）模擬電腦還原保護，存在那裡會被提醒改存 D 槽。

## 本機開發

```bash
node scripts/dev.mjs 8620   # 資料存在 /tmp/word-quest-store，管理員帳號 admin／密碼 admin1234
```

## 部署（Vercel）

推到 `main` 即自動部署。環境變數：`BLOB_READ_WRITE_TOKEN`（連接 Vercel Blob 自動產生）、`SESSION_SECRET`、`ADMIN_PASSWORD`（管理員初始密碼，登入後台可改）。
