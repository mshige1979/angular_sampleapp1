# マルチステージビルドを使用
# ステージ1: ビルド環境
FROM node:22-alpine AS build

# 作業ディレクトリを設定
WORKDIR /app

# package.jsonとpackage-lock.jsonをコピー
COPY package*.json ./

# 依存関係をインストール
RUN npm ci --only=production

# ソースコードをコピー
COPY . .

# アプリケーションをビルド
RUN npm run build

# ステージ2: 本番環境
FROM nginx:alpine AS production

# カスタムnginx設定をコピー
COPY nginx.conf /etc/nginx/nginx.conf

# ビルドされたアプリケーションをnginxの公開ディレクトリにコピー
COPY --from=build /app/dist/app01 /usr/share/nginx/html

# ポート80を公開
EXPOSE 80

# nginxを起動
CMD ["nginx", "-g", "daemon off;"]

# 開発環境用のステージ
FROM node:22-alpine AS development

WORKDIR /app

# package.jsonとpackage-lock.jsonをコピー
COPY package*.json ./

# すべての依存関係をインストール（devDependenciesも含む）
RUN npm ci

# ソースコードをコピー
COPY . .

# Angular CLIのアナリティクスを無効化
ENV NG_CLI_ANALYTICS=false

# ポート4200を公開
EXPOSE 4200

# 開発サーバーを起動
CMD ["npm", "start"]
