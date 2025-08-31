# TODO管理アプリ

Angular 20を使用したモダンなTODO管理アプリケーションです。

## 特徴

- 🚀 Angular 20の最新機能を使用
- 📱 レスポンシブデザイン
- ✨ モダンなUI/UX
- 🔄 Signals APIによるリアクティブな状態管理
- 📝 CRUD操作（作成・読み取り・更新・削除）

## 機能

- **TODOの管理**
  - 新しいTODOの追加
  - TODOの完了/未完了切り替え
  - TODOの編集（ダブルクリックまたは編集ボタン）
  - TODOの削除

- **フィルタリング**
  - すべてのTODO表示
  - 未完了のTODOのみ表示
  - 完了済みのTODOのみ表示

- **統計表示**
  - 全体のTODO数
  - 未完了のTODO数
  - 完了済みのTODO数
  - 完了済みTODOの一括削除

## 技術スタック

- **フレームワーク**: Angular 20
- **言語**: TypeScript
- **スタイル**: SCSS
- **状態管理**: Angular Signals
- **アーキテクチャ**: Standalone Components
- **コンテナ**: Docker & Docker Compose
- **Webサーバー**: Nginx (本番環境)

## 開発環境のセットアップ

### 前提条件

- Node.js 20.19以上または22.12以上
- npm
- **または** Docker & Docker Compose

### 方法1: ローカル環境での開発

1. リポジトリをクローン
```bash
git clone https://github.com/mshige1979/angular_sampleapp1.git
cd angular_sampleapp1
```

2. 依存関係をインストール
```bash
npm install
```

3. 開発サーバーを起動
```bash
npm start
```

4. ブラウザで `http://localhost:4200` を開く

### 方法2: Docker Composeを使用した開発

#### 開発環境での実行
```bash
# リポジトリをクローン
git clone https://github.com/mshige1979/angular_sampleapp1.git
cd angular_sampleapp1

# 開発環境でアプリを起動
docker-compose -f docker-compose.dev.yml up --build

# または、プロファイルを使用
docker-compose --profile dev up --build
```

アプリは `http://localhost:4200` で利用できます。

#### 本番環境での実行
```bash
# 本番ビルドでアプリを起動
docker-compose -f docker-compose.prod.yml up --build

# または、プロファイルを使用
docker-compose --profile prod up --build
```

アプリは `http://localhost` で利用できます。

#### テスト実行
```bash
# テストを実行
docker-compose --profile test up --build
```

#### Docker Composeコマンド一覧
```bash
# 開発環境
docker-compose -f docker-compose.dev.yml up -d    # バックグラウンドで起動
docker-compose -f docker-compose.dev.yml down     # 停止・削除
docker-compose -f docker-compose.dev.yml logs     # ログを表示

# 本番環境
docker-compose -f docker-compose.prod.yml up -d
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml logs

# イメージの再ビルド
docker-compose -f docker-compose.dev.yml up --build
```

## 利用可能なスクリプト

- `npm start` - 開発サーバーを起動
- `npm run build` - プロダクションビルドを作成
- `npm test` - テストを実行
- `npm run watch` - ファイル変更を監視してビルド

## プロジェクト構成

```
src/app/
├── components/          # UIコンポーネント
│   ├── todo-form.component.ts
│   ├── todo-item.component.ts
│   ├── todo-list.component.ts
│   └── todo-stats.component.ts
├── models/             # データモデル
│   └── todo.model.ts
├── services/           # ビジネスロジック
│   └── todo.service.ts
├── app.component.*     # メインアプリコンポーネント
└── app.config.ts       # アプリ設定
```

## ライセンス

MIT License
