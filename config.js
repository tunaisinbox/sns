/*
 * SNS Collection 設定ファイル
 *
 * サービスを増やすときは、配列の中に同じ形式の項目を追加してください。
 * image は次のどちらでも指定できます。
 *   1. Base64: "data:image/png;base64,...."
 *   2. ファイルパス: "assets/icons/example.png"
 *
 * 画像をBase64にしたい場合は、画像をData URL形式に変換して image に貼り付けます。
 * 画像ファイルを assets/icons/ に置く場合は、相対パスを指定してください。
 */

window.SNS_CONFIG = [
  {
    name: "Bluesky",
    url: "https://bsky.app/",
    category: "SNS",
    description: "会話や発見を楽しめるソーシャルネットワーク。",
    image: ""
  },
  {
    name: "Discord",
    url: "https://discord.com/",
    category: "Community",
    description: "コミュニティや友達とのコミュニケーション。",
    image: ""
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/",
    category: "Video",
    description: "動画を見たり、チャンネルをチェックしたり。",
    image: ""
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/",
    category: "SNS",
    description: "写真や動画をシェアするサービス。",
    image: ""
  },
  {
    name: "X",
    url: "https://x.com/",
    category: "SNS",
    description: "ニュースや話題をチェック。",
    image: ""
  }
];
