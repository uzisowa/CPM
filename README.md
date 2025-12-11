# CATCH PHRASE MAKER

あなたを一言で表すキャッチフレーズを作成するWebアプリケーション

## 🚀 Vercelへのデプロイ方法

### 1. GitHubにリポジトリを作成

1. GitHubにログイン
2. 右上の「+」→「New repository」をクリック
3. Repository name: `catchphrase-maker` (任意の名前でOK)
4. Public/Privateを選択
5. 「Create repository」をクリック

### 2. コードをGitHubにプッシュ

ターミナル(コマンドプロンプト)で以下を実行:

```bash
cd catchphrase-maker-project
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/あなたのユーザー名/catchphrase-maker.git
git push -u origin main
```

### 3. Vercelにデプロイ

1. [Vercel](https://vercel.com/)にアクセス
2. 「Sign Up」→「Continue with GitHub」でGitHubアカウントでログイン
3. 「Import Project」→「Import Git Repository」
4. 先ほど作成したリポジトリ(`catchphrase-maker`)を選択
5. 「Import」をクリック

### 4. 環境変数の設定

Vercelのプロジェクト設定画面で:

1. 「Settings」→「Environment Variables」
2. 以下を追加:
   - **Name**: `ANTHROPIC_API_KEY`
   - **Value**: あなたのAnthropic APIキー([こちら](https://console.anthropic.com/)から取得)
   - **Environment**: Production, Preview, Development全てにチェック
3. 「Save」をクリック

### 5. 再デプロイ

環境変数を設定したら:

1. 「Deployments」タブに移動
2. 最新のデプロイの「...」→「Redeploy」をクリック

完了!🎉 数分後に公開URLが発行されます。

## 🔧 ローカル開発環境のセットアップ

### 必要なもの
- Node.js 18以上

### 手順

1. **依存関係のインストール**
```bash
npm install
```

2. **環境変数の設定**
```bash
cp .env.example .env
```

`.env`ファイルを開いて、Anthropic APIキーを設定:
```
ANTHROPIC_API_KEY=your_actual_api_key_here
```

3. **開発サーバーの起動**
```bash
npm run dev
```

4. ブラウザで http://localhost:3000 を開く

## 📝 更新方法

コードを修正した後:

```bash
git add .
git commit -m "修正内容の説明"
git push
```

Vercelが自動的に検知して、数分後に本番環境に反映されます。

## 🎨 カスタマイズ

### 色を変更したい場合
`pages/index.js`の以下の部分を編集:
```javascript
background: 'linear-gradient(135deg, #FFB88C 0%, #FFC954 50%, #FFE17B 100%)'
```

### 質問項目を追加・変更したい場合
`pages/index.js`の`questions`配列を編集

### プロンプトを変更したい場合
`pages/api/generate.js`の`prompt`変数を編集

## 📄 ライセンス

Copyright © 2025 YUJI SOWA All rights reserved.

## 🆘 トラブルシューティング

### APIキーが見つからないエラー
- Vercelの環境変数設定を確認
- 再デプロイを実行

### ビルドエラー
- `package.json`の依存関係を確認
- Node.jsのバージョンを確認(18以上)

### その他の問題
- Vercelのログを確認: 「Deployments」→該当デプロイ→「View Function Logs」
