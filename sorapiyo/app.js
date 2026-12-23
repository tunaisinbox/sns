(() => {
  "use strict";

  const config = window.SNS_CONFIG || {};
  const profile = config.profile || {};
  const profileName = document.getElementById("profile-name");
  const profileImage = document.getElementById("profile-image");
  const profileUsername = document.getElementById("profile-username");
  const profileDescription = document.getElementById("profile-description");
  const profileCover = document.getElementById("profile-cover");
  const cards = document.getElementById("cards");

  function safeHttpUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch { return ""; }
  }

  function validImageSource(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    const source = value.trim();
    if (/^data:image\/(?:png|jpeg|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(source)) return source;
    return safeHttpUrl(source) || (source.startsWith("assets/") || source.startsWith("./assets/") ? source : "");
  }

  function initials(value) {
    return typeof value === "string" ? value.trim().slice(0, 2).toUpperCase() : "";
  }

  // プロフィール
  if (profileName) profileName.textContent = profile.name || "名前";
  if (profileUsername) {
    const username = typeof profile.username === "string" ? profile.username.trim() : "";
    profileUsername.textContent = username ? (username.startsWith("@") ? username : "@" + username) : "";
    profileUsername.hidden = !username;
  }
  if (profileDescription) {
    profileDescription.textContent = profile.description || "";
    profileDescription.hidden = !profile.description;
  }

  const avatarSource = validImageSource(profile.image);
  if (profileImage) {
    if (avatarSource) {
      const avatar = document.createElement("img");
      avatar.src = avatarSource;
      avatar.alt = "";
      avatar.onerror = () => { profileImage.textContent = initials(profile.name); };
      profileImage.appendChild(avatar);
    } else {
      profileImage.textContent = initials(profile.name);
    }
  }

  const coverSource = validImageSource(profile.cover);
  if (profileCover && coverSource) {
    profileCover.style.backgroundImage = `url("${coverSource.replace(/["\\]/g, "")}")`;
    profileCover.hidden = false;
  } else if (profileCover) {
    profileCover.hidden = true;
  }

  // SNSリンク
  if (cards) {
    (Array.isArray(config.links) ? config.links : []).forEach(item => {
      if (!item || typeof item.name !== "string" || typeof item.url !== "string") return;
      const url = safeHttpUrl(item.url);
      if (!url) return;

      const card = document.createElement("a");
      card.className = "card";
      card.href = url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.setAttribute("aria-label", `${item.name}を開く`);

      const image = document.createElement("div");
      image.className = "service-image";
      const source = validImageSource(item.image);
      if (source) {
        const img = document.createElement("img");
        img.src = source;
        img.alt = "";
        img.loading = "lazy";
        img.onerror = () => { image.textContent = initials(item.name); };
        image.appendChild(img);
      } else {
        image.textContent = initials(item.name);
      }

      const name = document.createElement("span");
      name.className = "card-name";
      name.textContent = item.name;
      card.append(image, name);
      cards.appendChild(card);
    });
  }
    // プロフィール画像をファビコンにも使用
  if (avatarSource) {
    let favicon = document.querySelector('link[rel~="icon"]');

    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }

    favicon.href = avatarSource;
  }
})();
