# みんなの出会い（Web βスターター・フル）
Next.js 14 + TypeScript + Tailwind + Firebase のスターター。

## ページ
- `/` トップ
- `/onboarding` 目的選択
- `/profile` プロフィール（簡易）
- `/quiz` 12問診断（結果は暫定表示）
- `/proposals` 今日の「お見合い提案」表示（ダミー）
- `/matches` マッチ一覧（ダミー）
- `/api/generateDailyProposals` 提案生成API（ダミー応答）

## ローカル実行
npm i
cp .env.example .env.local  # Firebase値を設定
npm run dev  # http://localhost:3000
