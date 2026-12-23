# SNS Collection (Static)

GitHub Pages / Cloudflare Pages などで公開できる、HTML・CSS・JavaScriptだけのSNS一覧です。

## ファイル構成

```text
sns-collection/
├── index.html
├── style.css
├── app.js
├── config.js
└── assets/
    └── icons/
```

## SNSを追加・編集する

`config.js` の `window.SNS_CONFIG` を編集します。

```js
{
  name: "サービス名",
  url: "https://example.com/",
  category: "SNS",
  description: "サービスの説明",
  image: "assets/icons/example.png"
}
```

項目を追加するときは、配列内にオブジェクトを追加してください。各項目の末尾以外にはカンマが必要です。

## 画像について

`image` は次の2方式に対応しています。

### 1. Base64を直接埋め込む
```js
image: "data:image/png;base64,iVBORw0KGgo..."
```

### 2. 画像ファイルを置く
画像を `assets/icons/` に入れて、相対パスを指定します。

```js
image: "assets/icons/example.png"
```

Base64は画像データ自体を `config.js` に含める方式です。画像ファイル方式は画像を別ファイルとして管理できます。

## 公開方法

リポジトリに `index.html`、`style.css`、`app.js`、`config.js`、`assets` を配置して公開してください。ビルド工程やサーバー側プログラムは不要です。

## 注意
- URLは安全のためHTTP/HTTPSのみ表示します。
- 外部画像URLは、配信元の設定によって表示できない場合があります。
- Base64画像を大きくしすぎると `config.js` が重くなります。大きな画像はファイル方式がおすすめです。
- Google Fontsを読み込むため、ネット接続がない場合は端末標準フォントにフォールバックします。
