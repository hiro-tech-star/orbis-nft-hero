# Video Scrub LP Template

動画を1本入れて、タイトル・キャッチコピー・CTAを答えるだけで、同じ構成のランディングページを作れるVite + React + TypeScriptテンプレートです。

## できること

- MP4を `public/video/hero.mp4` に自動配置
- タイトル、キャッチコピー、CTAボタン文言を質問形式で設定
- フルスクリーン動画背景のLPを生成
- マウス左右移動で動画をスクラブ
- 動画がない場合は代替背景を表示
- GitHubへpushしやすい構成
- Vercelへそのままデプロイ可能

## 必要なもの

- Node.js
- npm
- MP4動画ファイル1本
- GitHubアカウント
- Vercelアカウント

## 最短手順

### 1. 依存関係を入れる

```powershell
npm install
```

### 2. MP4を指定してLPをセットアップする

```powershell
npm run setup:lp -- "C:\path\to\your-video.mp4"
```

実行すると、次の質問が出ます。

| 質問 | 入力する内容 |
|---|---|
| Site title | サイト名、ブラウザタイトル |
| Hero title | ヒーロー見出し。改行したい場所は `/` を入れる |
| Catchcopy | 見出しの下に出す短い説明文 |
| CTA button text | ボタン文言 |
| Accent label | 筆記体のアクセント文言 |

例:

```text
Site title: TeacherKinako AI Learning
Hero title: Learn with AI / Think with visuals / Build your future
Catchcopy: 見えない学びを、動画とアプリで見える化する。
CTA button text: 相談する
Accent label: Visual Learning
```

この操作で、指定した動画が以下にコピーされます。

```text
public/video/hero.mp4
```

文言は以下に保存されます。

```text
src/siteConfig.ts
```

### 3. ローカルで確認する

```powershell
npm run dev
```

ブラウザで表示されたURLを開きます。

通常は以下です。

```text
http://127.0.0.1:5173/
```

### 4. 本番用にビルドする

```powershell
npm run build
```

成功すれば、Vercelでも同じ設定でデプロイできます。

## GitHubへpushする

初回だけ以下を実行します。

```powershell
git init -b main
git add .
git commit -m "Initial video LP"
git remote add origin https://github.com/USER/REPOSITORY.git
git push -u origin main
```

2回目以降は以下で更新できます。

```powershell
git add .
git commit -m "Update LP"
git push
```

## Vercel設定

VercelでGitHubリポジトリをImportし、以下になっているか確認します。

| 項目 | 設定 |
|---|---|
| Framework Preset | Vite |
| Install Command | npm install |
| Build Command | npm run build |
| Output Directory | dist |

環境変数は、このテンプレートだけなら不要です。

## ファイル構成

```text
orbis-nft-hero/
  public/
    video/
      hero.mp4
  scripts/
    setup-lp.mjs
  src/
    App.tsx
    index.css
    main.tsx
    siteConfig.ts
  SKILL.md
  README.md
  package.json
```

## 使い回すときの流れ

1. このフォルダをコピーする
2. 新しいMP4を用意する
3. `npm run setup:lp -- "動画ファイルのパス"` を実行する
4. 質問に答える
5. `npm run dev` で確認する
6. `npm run build` で本番確認する
7. GitHubへpushする
8. VercelへImportする

## 注意点

- 入力動画はMP4のみ対応です。
- GitHubへ直接pushする場合、100MBを超える動画は失敗する可能性があります。
- 大きな動画を使う場合は、動画を外部ホスティングに置くか、Git LFSを検討してください。
- マウススクラブはPC向けの演出です。スマホでは通常のヒーロービジュアルとして表示されます。
