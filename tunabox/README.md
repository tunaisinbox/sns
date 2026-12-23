# SNSリンク一覧

個人用のシンプルなSNSリンクページです。GitHub Pagesなどの静的ホスティングで公開できます。

## 編集方法

`config.js` だけ編集すれば、プロフィールとSNSリンクを変更できます。

- `profile.name`: ページ上部に表示する名前
- `profile.image`: プロフィール画像
- `links`: SNSリンクの一覧。`name`、`url`、`image` を設定

画像は次の形式に対応しています。

- Base64のData URL（例：`data:image/png;base64,...`）
- `assets/` 内の画像ファイル（例：`assets/profile.png`）
- HTTPS/HTTPの画像URL

画像ファイルを使う場合は `assets/` フォルダに置いてください。
