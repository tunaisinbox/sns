/* プロフィールとSNSリンクの編集はこのファイルだけでできます。 */
window.SNS_CONFIG = {
  profile: {
    name: "名前を入力",
    username: "",
    description: "",
    // 画像ファイル、画像URL、またはBase64を指定できます
    image: "https://unavatar.io/x/tunacat_rk",
    // 任意のヘッダー背景画像。不要なら空欄のまま
    cover: ""
  },
  links: [
    { name: "Bluesky", url: "https://bsky.app/", image: "" },
    { name: "Instagram", url: "https://www.instagram.com/", image: "" },
    { name: "X", url: "https://x.com/", image: "" }
  ]
};
