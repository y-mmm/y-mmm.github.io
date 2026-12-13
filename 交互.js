function dialog(id, title, content) {
  document.body.insertAdjacentHTML("beforeend", `
    <dialog class="utility-panel" id="${id}-panel" aria-labelledby="${id}-title">
      <header>
        <h2 id="${id}-title">${ui(title)}</h2>
        <form method="dialog"><button class="panel-close" type="submit" aria-label="${ui("关闭")}">×</button></form>
      </header>
      ${content}
    </dialog>`);
  const panel = document.getElementById(`${id}-panel`);
  document.getElementById(`${id}-toggle`).addEventListener("click", () => {
    if (!panel.open) panel.showModal();
  });
  return panel;
}

function languageOption(code, label) {
  const url = new URL(location.href);
  if (code === "en") url.searchParams.set("lang", "en");
  else url.searchParams.delete("lang");
  return `<a href="${safeText(url.href)}" lang="${code}"${language === code ? ' aria-current="true"' : ""}>${label}</a>`;
}

dialog("globe", "语言选择", `
  <div class="language-options">
    ${languageOption("zh-CN", "简体中文")}
    ${languageOption("en", "English")}
  </div>`);

const paperColors = [["blue", "浅蓝"], ["yellow", "浅黄"], ["night", "夜蓝"]];
const palettePanel = dialog("palette", "背景颜色选择", `
  <div class="paper-color-options">${paperColors.map(([color, label]) =>
    `<button type="button" value="${color}" aria-pressed="${theme === color}">
      <span class="paper-color-swatch" aria-hidden="true"></span><span>${ui(label)}</span>
    </button>`).join("")}
  </div>`);
for (const option of palettePanel.querySelectorAll(".paper-color-options button")) {
  option.addEventListener("click", () => {
    const color = option.value;
    const next = new URL(location.href);
    next.searchParams.set("theme", color);
    try {
      localStorage.setItem("star-jar-paper-color", color);
      if (color === "blue") next.searchParams.delete("theme");
    } catch {}
    if (color === theme) {
      palettePanel.close();
      return;
    }
    location.assign(next.href);
  });
}

const searchPanel = dialog("search", "搜索内容", `
  <form class="site-search" role="search">
    <label for="search-keyword">${ui("输入关键词")}</label>
    <div class="search-field">
      <input id="search-keyword" type="search" autocomplete="off" placeholder="${ui("文章、项目或作品")}" autofocus>
      <button type="submit">${ui("搜索")}</button>
    </div>
  </form>
  <p class="search-status" role="status">${ui("输入关键词开始搜索。")}</p>
  <ul class="search-results" aria-label="${ui("搜索结果")}"></ul>`);

const searchable = [
  ...posts.map(post => {
    const project = findArticleProject(post.id);
    const extra = [...post.tags, ...post.body.flatMap(block => block.type === "table"
      ? [block.caption, ...block.headers, ...block.rows.flat()]
      : [block.text, block.alt, block.caption])];
    if (post.originalDocument) extra.push(originalManuscripts.get(post.id)?.searchText);
    if (project) extra.push("项目", ui("项目"), project[1], ...projectCategories(project));
    return { type: "文章", title: post.title, description: post.summary, category: post.category, extra, href: postLink(post) };
  }),
  ...projectData.filter(project => !projectArticle(project)).map(project => {
    const [id, title, , , , description] = project;
    const classifications = projectCategories(project);
    const study = projectCases.get(id);
    const blog = study?.blog;
    const contents = study ? study.sections.flatMap(({ title, introduction, table, takeaway, body = [] }) => [
      title, introduction, ...(table ? [table.caption, ...table.headers, ...table.rows.flat()] : []),
      ...body.map(block => block.text), takeaway,
    ]) : [];
    const extra = [...classifications, ...classifications.map(ui), ...contents];
    if (blog) extra.push("文章", ui("文章"), blog.category, ...blog.tags);
    return { type: "项目", title, description, category: classifications[0], classifications, extra, href: projectLink(project) };
  }),
  ...worksData.map(({ id, title, category }) => ({
    type: "作品", title, category,
    href: pageLink("works", { entry: id }),
  })),
];

const input = searchPanel.querySelector("input");
const status = searchPanel.querySelector(".search-status");
const results = searchPanel.querySelector(".search-results");
const originalButton = document.getElementById("open-original-document");
if (originalButton) {
  const originalDialog = document.getElementById("original-document-dialog");
  const originalScroll = originalDialog.querySelector(".original-document-scroll");
  originalButton.addEventListener("click", () => {
    if (!originalScroll.hasChildNodes()) {
      originalScroll.append(document.getElementById("original-document-pages").content.cloneNode(true));
    }
    originalDialog.showModal();
  });
}

for (const button of document.querySelectorAll("[data-case-download]")) {
  button.addEventListener("click", async () => {
    const feedback = button.parentElement.querySelector(".case-download-status");
    button.disabled = true;
    feedback.hidden = false;
    feedback.textContent = ui("正在准备下载…");
    try {
      const parts = await Promise.all(JSON.parse(button.dataset.parts).map(async path => {
        const response = await fetch(path);
        if (!response.ok) throw new Error();
        return response.blob();
      }));
      const archive = new Blob(parts, { type: "application/zip" });
      if (archive.size !== Number(button.dataset.size)) throw new Error();
      const url = URL.createObjectURL(archive);
      const link = document.createElement("a");
      link.href = url;
      link.download = button.dataset.caseDownload;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30000);
      feedback.textContent = ui("已交给浏览器保存");
    } catch {
      feedback.textContent = ui("下载未完成，请重试");
    } finally {
      button.disabled = false;
    }
  });
}

function updateResults() {
  const keywords = input.value.trim().normalize("NFKC").toLowerCase().split(/\s+/).filter(Boolean);
  const matches = keywords.length ? searchable.filter(item => {
    const haystack = [item.title, item.description, item.category, ui(item.category), item.type, ui(item.type), ...(item.extra || [])]
      .join(" ").normalize("NFKC").toLowerCase();
    return keywords.every(word => haystack.includes(word));
  }) : [];
  status.textContent = keywords.length
    ? matches.length ? `${matches.length} ${ui("结果")}` : ui("没有找到相关内容。")
    : ui("输入关键词开始搜索。");
  results.innerHTML = matches.map(item => `<li><a href="${safeText(item.href)}">
    <span>${ui(item.type)} · ${safeText(item.classifications ? item.classifications.map(ui).join(" / ") : ui(item.category))}</span>
    <strong>${safeText(item.title)}</strong>
    ${item.description ? `<small>${safeText(item.description)}</small>` : ""}
  </a></li>`).join("");
}

input.addEventListener("input", updateResults);
searchPanel.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    event.preventDefault();
    searchPanel.close();
  }
});
searchPanel.querySelector(".site-search").addEventListener("submit", event => {
  event.preventDefault();
  updateResults();
  results.querySelector("a")?.focus();
});

(() => {
  if (query.get("motion") === "off") return;

  const sheet = document.querySelector(".sheet");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const sky = document.createElement("div");
  sky.className = "paper-sky";
  sky.setAttribute("aria-hidden", "true");
  sky.innerHTML = '<div class="paper-sky-field"></div><div class="paper-sky-taps"></div>';
  sheet.querySelector(".paper-fibres").after(sky);

  // The home illustration and reading pages leave room in different places.
  const positions = sheet.classList.contains("homepage-artboard") ? [
    [3.7, 15.2, 2.6, 19.7, 16], [29.6, 9.5, 91.5, 14.2, 14], [38.5, 13.6, 77.5, 21.1, 19],
    [43.3, 18.8, 95.5, 27, 13], [33.8, 31, 46.4, 29.7, 17], [7.1, 34.5, 18.8, 31.2, 13],
    [96.2, 18.9, 95.5, 36.8, 15], [96.6, 40.7, 97, 49.6, 16], [46.5, 51.8, 62.2, 54, 13],
    [4.1, 60.6, 2.6, 60.4, 14], [2.6, 72.7, 2.6, 77.7, 16], [49, 69, 50.6, 87.1, 12],
    [95.6, 65.4, 97.3, 68.7, 15], [57.2, 88, 55, 91.7, 14], [71.5, 91.2, 96.9, 83.7, 18],
    [90.5, 85.8, 31.1, 90.8, 13], [10.5, 92.3, 84.8, 12, 12], [37.4, 93.2, 36.4, 54.4, 12],
  ] : [
    [4.6, 15.6, 2.6, 19, 16], [28.6, 13.6, 43, 13.1, 14], [39.3, 18.8, 97.2, 20.2, 17],
    [59.7, 14.5, 56, 26.4, 13], [74.2, 12.9, 96.9, 28, 15], [95.6, 18.1, 97.4, 12.1, 17],
    [3.6, 36, 2.8, 34.7, 14], [96.7, 34.8, 97.2, 41.4, 13], [5, 49, 2.6, 58.6, 16],
    [97.2, 59, 97.3, 52.2, 15], [3.1, 66.8, 2.8, 75.7, 14], [95.2, 73, 97.2, 69, 17],
    [5.1, 88, 2.6, 89, 14], [97.2, 91.2, 97.4, 87.1, 16], [65, 89.2, 75, 96.1, 13],
    [29.1, 91, 39, 95.8, 12],
  ];
  const field = sky.querySelector(".paper-sky-field");
  positions.forEach(([x, y, narrowX, narrowY, size], index) => {
    const star = document.createElement("span");
    star.className = "paper-sky-star";
    star.style.setProperty("--star-left", `${x}%`);
    star.style.setProperty("--star-narrow-left", `${narrowX}%`);
    star.style.setProperty("--star-narrow-top", `${narrowY}%`);
    star.style.setProperty("--star-top", `${y}%`);
    star.style.setProperty("--star-size", `${size}px`);
    star.style.setProperty("--star-period", `${5.2 + (index % 5) * .85}s`);
    star.style.setProperty("--star-delay", `${-((index * 2.37) % 7)}s`);
    field.append(star);
  });

  field.insertAdjacentHTML("beforeend", `
    <span class="paper-sky-meteor"></span>
    <span class="paper-sky-meteor paper-sky-meteor-middle"></span>
    <span class="paper-sky-meteor paper-sky-meteor-low"></span>`);

  const taps = sky.querySelector(".paper-sky-taps");
  const content = "a, button, input, select, textarea, label, summary, [role='button'], [contenteditable], img, video, .paper, .home-card, .home-intro h1, .home-intro p, .home-scene, .topbar, .home-section-title, .page-heading h1, .page-heading p";
  sheet.addEventListener("click", event => {
    if (event.detail === 0 || event.button !== 0 || event.defaultPrevented ||
        reducedMotion.matches || sheet.hasAttribute("data-opening") ||
        !(event.target instanceof Element) || event.target.closest(content)) return;

    const bounds = taps.getBoundingClientRect();
    const star = document.createElement("span");
    star.className = "paper-tap-star";
    star.style.left = `${100 * (event.clientX - bounds.left) / bounds.width}%`;
    star.style.top = `${100 * (event.clientY - bounds.top) / bounds.height}%`;
    star.innerHTML = '<span class="paper-tap-star-mark"></span>';
    if (taps.childElementCount >= 6) taps.firstElementChild.remove();
    taps.append(star);
    window.setTimeout(() => star.remove(), 700);
  });
})();
