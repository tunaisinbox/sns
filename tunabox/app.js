(() => {
  "use strict";

  const config = Array.isArray(window.SNS_CONFIG) ? window.SNS_CONFIG : [];
  const cards = document.getElementById("cards");

  function safeHttpUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function validImageSource(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    const source = value.trim();
    if (/^data:image\/(?:png|jpeg|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(source)) return source;
    return safeHttpUrl(source) || (source.startsWith("assets/") || source.startsWith("./assets/") ? source : "");
  }

  function initials(name) {
    return name.trim().slice(0, 2).toUpperCase();
  }

  config.forEach(item => {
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
      img.onerror = () => { image.replaceChildren(document.createTextNode(initials(item.name))); };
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
})();
