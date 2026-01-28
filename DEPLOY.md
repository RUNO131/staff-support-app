# GitHub Pages デプロイ手順書

## 📋 このドキュメントについて
スタッフサポートアプリを GitHub Pages にデプロイする手順を説明します。

---

## 🔧 事前準備

### 必要なもの
1. **GitHubアカウント** - 持っていない場合は https://github.com で無料作成
2. **Git** - コマンドラインツール（後述でインストール方法を説明）

### Gitのインストール確認
PowerShellを開いて以下を実行：
```powershell
git --version
```

バージョンが表示されればOK。表示されない場合は以下からインストール：
- https://git-scm.com/download/win
- インストール時は全てデフォルト設定でOK

---

## 📝 手順1: GitHubでリポジトリを作成

1. https://github.com にログイン
2. 右上の「+」ボタン → 「New repository」をクリック
3. 以下を入力：
   - **Repository name**: `staff-support-app`（好きな名前でOK）
   - **Description**: `スタッフサポートアプリ`（任意）
   - **Public** を選択（無料でPages公開するため）
   - 「Add a README file」は **チェックしない**
4. 「Create repository」をクリック
5. 表示されるページはそのまま開いておく（後で使います）

---

## 📁 手順2: ローカルでGit初期化とプッシュ

PowerShellを開き、以下のコマンドを**1行ずつ**実行してください。

### 2-1. プロジェクトフォルダに移動
```powershell
cd "C:\Users\rtome\Documents\制作物\antigravity\業務管理アプリ\quantum-sagan"
```

### 2-2. Gitリポジトリを初期化
```powershell
git init
```

### 2-3. 全ファイルをステージング
```powershell
git add .
```

### 2-4. 最初のコミット
```powershell
git commit -m "初回コミット: スタッフサポートアプリ"
```

### 2-5. メインブランチに設定
```powershell
git branch -M main
```

### 2-6. GitHubリポジトリと紐付け
**※ 以下の「あなたのユーザー名」を実際のGitHubユーザー名に置き換えてください**
```powershell
git remote add origin https://github.com/あなたのユーザー名/staff-support-app.git
```

### 2-7. GitHubにプッシュ
```powershell
git push -u origin main
```

> **初回プッシュ時の認証について**
> - ブラウザでGitHub認証画面が開く場合があります
> - 「Sign in with your browser」をクリックして認証してください
> - または、GitHubのPersonal Access Tokenを使用します

---

## 🌐 手順3: GitHub Pagesを有効化

1. GitHubで作成したリポジトリページを開く
   - `https://github.com/あなたのユーザー名/staff-support-app`
2. 上部メニューの「**Settings**」をクリック
3. 左サイドバーの「**Pages**」をクリック
4. 「Source」セクションで：
   - **Source**: 「Deploy from a branch」を選択
   - **Branch**: 「main」を選択
   - **Folder**: 「/ (root)」を選択
5. 「**Save**」をクリック
6. 1〜2分待つと、ページ上部に公開URLが表示されます

---

## ✅ 手順4: 動作確認

公開URLにアクセス：
```
https://あなたのユーザー名.github.io/staff-support-app/
```

ログインページが表示されれば成功です！

---

## 🔄 更新時のデプロイ方法

アプリを修正した後、以下のコマンドで更新をデプロイできます：

```powershell
# プロジェクトフォルダに移動
cd "C:\Users\rtome\Documents\制作物\antigravity\業務管理アプリ\quantum-sagan"

# 変更をステージング
git add .

# コミット（メッセージは変更内容を書く）
git commit -m "機能追加: ○○を修正"

# GitHubにプッシュ
git push
```

プッシュ後、1〜2分で自動的に更新されます。

---

## ⚠️ 注意事項

### データについて
- このアプリはフロントエンドのみで動作しており、データは**ブラウザのlocalStorage**に保存されます
- 別のデバイスやブラウザからアクセスするとデータは共有されません
- 本格運用にはバックエンド（サーバー・データベース）が必要です

### LINEログインについて
- 現在はモック（デモ）ログインで動作しています
- 本番環境でLINEログインを使用する場合：
  1. LINE Developers Console で新しいチャネルを作成
  2. Callback URLに `https://あなたのユーザー名.github.io/staff-support-app/pages/login.html` を設定
  3. Channel IDとChannel Secretをauth.jsに設定

---

## 🆘 トラブルシューティング

### 「git: command not found」と表示される
→ Gitがインストールされていません。上記のリンクからインストールしてください。

### プッシュ時にエラーが出る
→ 認証が失敗している可能性があります。以下を試してください：
```powershell
git config --global user.name "あなたの名前"
git config --global user.email "あなたのメール@example.com"
```

### ページが404エラーになる
→ GitHub Pagesの設定で正しいブランチとフォルダを選択しているか確認してください。

### 変更が反映されない
→ ブラウザのキャッシュをクリアするか、シークレットウィンドウで開いてください。

---

## 📞 サポート

問題が発生した場合は、エラーメッセージをお知らせください。
