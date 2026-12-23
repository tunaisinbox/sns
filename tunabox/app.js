(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const config = Array.isArray(window.SNS_CONFIG) ? window.SNS_CONFIG : [];
  const cards = $("cards");
  const empty = $("emptyState");
  const search = $("searchInput");
  const categoryFilter = $("categoryFilter");
  const sortSelect = $("sortSelect");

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

  function getItems() {
    return config
      .filter(item => item && typeof item.name === "string" && typeof item.url === "string")
      .map((item, index) => ({
        name: item.name.trim(),
        url: safeHttpUrl(item.url),
        category: typeof item.category === "string" && item.category.trim() ? item.category.trim() : "その他",
        description: typeof item.description === "string" ? item.description.trim() : "",
        image: validImageSource(item.image),
        index
      }))
      .filter(item => item.name && item.url);
  }

  const services = getItems();

  function initials(name) {
    return name.trim().slice(0, 2).toUpperCase();
  }

  function updateCategories() {
    const current = categoryFilter.value;
    const categories = [...new Set(services.map(item => item.category))].sort((a, b) => a.localeCompare(b, "ja"));
    categoryFilter.replaceChildren(new Option("すべてのカテゴリ", "all"));
    categories.forEach(category => categoryFilter.add(new Option(category, category)));
    categoryFilter.value = categories.includes(current) ? current : "all";
  }

  function createCard(item) {
    const card = document.createElement("article");
    card.className = "card";

    const main = document.createElement("div");
    main.className = "card-main";

    const image = document.createElement("div");
    image.className = "service-image";
    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = "";
      img.loading = "lazy";
      img.onerror = () => { image.replaceChildren(document.createTextNode(initials(item.name))); };
      image.appendChild(img);
    } else {
      image.textContent = initials(item.name);
    }

    const info = document.createElement("div");
    info.className = "card-info";
    const name = document.createElement("h2");
    name.className = "card-name";
    name.textContent = item.name;
    const category = document.createElement("span");
    category.className = "card-category";
    category.textContent = item.category;
    info.append(name, category);
    main.append(image, info);

    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = item.description || "説明は登録されていません。";

    const bottom = document.createElement("div");
    bottom.className = "card-bottom";
    const link = document.createElement("a");
    link.className = "open-link";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "サイトを開く ↗";
    bottom.appendChild(link);

    card.append(main, description, bottom);
    return card;
  }

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const selectedCategory = categoryFilter.value;
    const sort = sortSelect.value;

    let visible = services.filter(item => {
      const content = [item.name, item.category, item.description, item.url].join(" ").toLocaleLowerCase();
      return (!query || content.includes(query)) &&
        (selectedCategory === "all" || item.category === selectedCategory);
    });

    if (sort === "name") visible = [...visible].sort((a, b) => a.name.localeCompare(b.name, "ja"));
    else visible = [...visible].sort((a, b) => a.index - b.index);

    cards.replaceChildren(...visible.map(createCard));
    cards.hidden = visible.length === 0;
    empty.hidden = visible.length !== 0;

    if (services.length === 0) {
      $("emptyTitle").textContent = "サービスがありません";
      $("emptyText").textContent = "config.js にSNSやWebサービスを登録してください。";
    } else {
      $("emptyTitle").textContent = "見つかりませんでした";
      $("emptyText").textContent = "検索ワードやカテゴリを変更してみてください。";
    }
  }

  $("totalCount").textContent = String(services.length);
  $("footerCount").textContent = `${services.length} SERVICES`;
  updateCategories();
  search.addEventListener("input", render);
  categoryFilter.addEventListener("change", render);
  sortSelect.addEventListener("change", render);
  render();
})();
