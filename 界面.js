const icons = {
  github: '<path fill="currentColor" stroke="none" d="M12 .75a11.25 11.25 0 0 0-3.56 21.93c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1.01 1.73 2.64 1.23 3.29.94.1-.73.39-1.23.71-1.51-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.97 0 0 .95-.3 3.09 1.15a10.8 10.8 0 0 1 5.63 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.54.23 2.69.12 2.97.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.09v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"/>',
  globe: '<circle cx="12" cy="12" r="9.3"/><ellipse cx="12" cy="12" rx="4.2" ry="9.3"/><path d="M2.7 12h18.6M4.9 6.2h14.2M4.9 17.8h14.2"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18h1.6a1.9 1.9 0 0 0 1-3.5 1.55 1.55 0 0 1 .9-2.8h2.3a4 4 0 0 0 4.2-4C22 6.6 17.5 3 12 3Z"/><path d="M7.7 11h.1M10.3 7.6h.1M14.7 7.5h.1M18 10.3h.1" stroke-width="2.6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.8"/><path d="m15.5 15.5 5 5"/>',
  arrow: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
  back: '<path d="M21 12H4m6-6-6 6 6 6"/>',
  archive: '<path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Zm9 9-9 4.5L3 12m18 5-9 4.5L3 17"/>',
  game: '<path d="M8 7h8a5 5 0 0 1 4.8 3.6l1 3.5a3.1 3.1 0 0 1-5 3.2l-1.7-1.6H8.9l-1.7 1.6a3.1 3.1 0 0 1-5-3.2l1-3.5A5 5 0 0 1 8 7Z"/><path d="M7.8 10v4m-2-2h4m5 0h.1m2.9 0h.1"/>',
  flask: '<path d="M8.8 3h6.4m-5.5 0v6l-5.3 8.8A2 2 0 0 0 6.1 21h11.8a2 2 0 0 0 1.7-3.2L14.3 9V3M7 15h10"/>',
  pen: '<path d="m15.8 4.2 4 4-11.6 11.6-5 1 1-5L15.8 4.2Zm-2 2 4 4"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-4 3 2 4-5 5 5"/>',
  folder: '<path d="M3 6h6l2 3h10v11H3Z"/>',
  link: '<path d="m9 15 6-6m-7 9-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m0-2 1-1a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
};

function icon(name, className = "") {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

const nav = [
  ["首页", "home"], ["博客", "blog"], ["项目", "projects"], ["作品", "works"], ["关于", "about"],
];
const tools = [
  ["GitHub", "github"], ["语言选择", "globe"], ["背景颜色选择", "palette"], ["搜索", "search"],
];
const categoryIcons = new Map([
  ["游戏策划", "game"],
  ["游戏开发", "game"],
  ["产品设计", "pen"],
  ["科研笔记", "flask"],
  ["创作随笔", "pen"],
  ["开发记录", "code"],
]);
const tagStyles = new Map([
  ["工具", "blue"], ["灵感", "gold"], ["原型", "blue"], ["研究", "gold"], ["笔记", "blue"],
]);
const posts = [...articles].sort((first, second) => second.date.localeCompare(first.date));
const casePosts = projectData.flatMap(project => {
  const [id, title, , , , summary] = project;
  const blog = projectCases.get(id)?.blog;
  return blog ? [{ ...blog, caseId: id, title, summary, category: blog.category || projectCategories(project)[0] }] : [];
});
const blogPosts = [...posts, ...casePosts].sort((first, second) => second.date.localeCompare(first.date));
const publishedCategories = new Set(blogPosts.map(post => post.category));
const categories = [...new Set([...categoryIcons.keys(), ...publishedCategories])]
  .filter(category => publishedCategories.has(category));
const blogTags = [...new Set(blogPosts.flatMap(post => post.tags))];

const query = new URLSearchParams(location.search);
const activePage = document.body.dataset.page || query.get("page") || "blog";
const theme = query.get("theme") === "yellow" ? "yellow" : "blue";
const language = query.get("lang") === "en" ? "en" : "zh-CN";
const ui = label => language === "en" && Object.hasOwn(englishUi, label) ? englishUi[label] : label;
document.documentElement.lang = language;
document.documentElement.dataset.theme = theme;
document.body.dataset.page = activePage;

function pageLink(page, params = {}) {
  const search = new URLSearchParams();
  if (page !== "home") search.set("page", page);
  if (theme === "yellow") search.set("theme", theme);
  if (language === "en") search.set("lang", language);
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  return search.size ? `./?${search}` : "./";
}

function safeText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function imagePath(value) {
  return value && value.startsWith("素材/") ? safeText(value) : "";
}

function findProject(id) {
  return projectData.find(([key]) => key === id);
}

function projectCategories([, , category]) {
  return Array.isArray(category) ? category : [category];
}

function findArticleProject(id) {
  return id ? projectData.find(project => project[7] === id) : undefined;
}

function postLink(post, filters = {}) {
  return post.caseId
    ? pageLink("projects", { entry: post.caseId })
    : pageLink("article", { post: post.id, ...(findArticleProject(post.id) ? {} : filters) });
}

function projectArticle(project) {
  return project?.[7] ? posts.find(post => post.id === project[7]) : undefined;
}

function projectLink(project, filter = "") {
  const post = projectArticle(project);
  return post ? postLink(post) : pageLink("projects", { entry: project[0], filter });
}

const selectedCategory = categories.includes(query.get("category")) ? query.get("category") : "";
const selectedTag = blogTags.includes(query.get("tag")) ? query.get("tag") : "";
const filters = { category: selectedCategory, tag: selectedTag };

const currentSection = activePage === "article" ? "blog" : activePage;
const topbar = document.getElementById("topbar");
topbar.innerHTML = `
  <a class="brand" href="${pageLink("home")}"><picture class="asset-picture"><source media="(max-width: 760px)" srcset="素材/星星罐站标-手机.webp"><img class="brand-mark" src="素材/星星罐站标.webp" width="59" height="42" alt="" data-layer="小标识"></picture><span data-layer="站名">y_mmm的星星罐</span></a>
  <nav class="navigation" aria-label="${ui("主导航")}" data-layer="导航文字">
    ${nav.map(([label, page]) => `<a href="${safeText(pageLink(page))}"${currentSection === page ? ' aria-current="page"' : ""}>${ui(label)}</a>`).join("")}
  </nav>
  <div class="utilities" data-layer="功能图标">
    ${tools.map(([label, name]) => {
      const accessible = `class="tool" title="${ui(label)}" aria-label="${ui(label)}"`;
      if (name === "github") return `<a ${accessible} href="${safeText(siteSettings.github)}" target="_blank" rel="noopener noreferrer">${icon(name)}</a>`;
      const popup = name === "palette" ? "" : ` aria-haspopup="dialog" aria-controls="${name}-panel"`;
      return `<button ${accessible} type="button" id="${name}-toggle"${popup}>${icon(name)}</button>`;
    }).join("")}
  </div>`;

document.getElementById("palette-toggle").addEventListener("click", () => {
  const nextTheme = theme === "blue" ? "yellow" : "blue";
  const next = new URL(location.href);
  next.searchParams.set("theme", nextTheme);
  location.href = next.href;
});
for (const link of document.querySelectorAll("[data-page-link]")) {
  link.href = pageLink(link.dataset.pageLink, { entry: link.dataset.entry, filter: link.dataset.filter });
}

function decoration() {
  return '<picture class="asset-picture" aria-hidden="true"><source media="(max-width: 760px)" srcset="素材/彩铅星星与雨滴-手机.webp"><img class="decoration" data-layer="彩铅装饰" src="素材/彩铅星星与雨滴.webp" alt=""></picture>';
}

function heading(title, description) {
  return `<div class="page-heading"><h1>${safeText(ui(title))}</h1><svg class="pencil-rule" viewBox="0 0 77 10" fill="none" aria-hidden="true"><path d="M1 8.2c18-5 46-6.7 75-6.2M4 8c20-3.5 41-5.2 62-5.1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>${description ? `<p>${safeText(ui(description))}</p>` : ""}${decoration()}</div>`;
}

function tag(label, color = "", href = "") {
  return href
    ? `<a class="tag ${color}" href="${safeText(href)}">${safeText(ui(label))}</a>`
    : `<span class="tag ${color}">${safeText(ui(label))}</span>`;
}

function date(value) {
  const readable = safeText(value);
  return `<span class="calendar">${icon("calendar", "mini")}<time datetime="${readable}">${readable}</time></span>`;
}

function filterBar(page, allLabel, labels, current) {
  return `<div class="filter-bar"><nav aria-label="${ui("内容分类")}">${["", ...labels].map(value => {
    const selected = current === value;
    return `<a class="filter${selected ? " selected" : ""}"${selected ? ' aria-current="true"' : ""} href="${safeText(pageLink(page, { filter: value }))}">${safeText(ui(value || allLabel))}</a>`;
  }).join("")}</nav></div>`;
}

function renderRecent() {
  const recent = document.querySelector(".home-entries");
  if (!recent) return;
  recent.innerHTML = blogPosts.slice(0, 3).map(post => {
    const firstTag = post.tags[0];
    const published = safeText(post.date);
    const tagLink = firstTag ? tag(firstTag, tagStyles.get(firstTag), pageLink("blog", { tag: firstTag })) : "";
    return `<li><a class="home-post-link" href="${safeText(postLink(post))}">${safeText(post.homeTitle || post.title)}</a>${tagLink}<time datetime="${published}">${published}</time></li>`;
  }).join("");
}

function categoryFilter(category, available) {
  const selected = category === selectedCategory;
  const label = category || "全部文章";
  const count = category ? available.filter(post => post.category === category).length : available.length;
  return `<li${selected ? " data-selected" : ""}>
    <a href="${safeText(pageLink("blog", { ...filters, category }))}"${selected ? ' aria-current="true"' : ""}>
      ${icon(categoryIcons.get(category) || (category ? "folder" : "archive"), "small")}<span>${safeText(ui(label))}</span><span class="count">${count}</span>
    </a></li>`;
}

function tagFilter(value) {
  const pressed = value === selectedTag;
  const href = pageLink("blog", { ...filters, tag: pressed ? "" : value });
  return `<a class="tag ${tagStyles.get(value) || ""}" href="${safeText(href)}"${pressed ? ' aria-current="true"' : ""}>${safeText(ui(value))}</a>`;
}

function postMetadata(post) {
  const tags = post.tags.map(value => tag(value, tagStyles.get(value), pageLink("blog", { ...filters, tag: value })));
  return `${date(post.date)}${tags.length ? `<span class="metadata-divider" aria-hidden="true"></span>${tags.join("")}` : ""}`;
}

function blog() {
  const matchingTag = selectedTag ? blogPosts.filter(post => post.tags.includes(selectedTag)) : blogPosts;
  const listed = selectedCategory ? matchingTag.filter(post => post.category === selectedCategory) : matchingTag;
  const archiveTitle = [selectedCategory, selectedTag].filter(Boolean).map(ui).join(" · ") || ui("全部文章");
  const rows = listed.map(post => {
    const cover = imagePath(post.coverThumbnail || post.cover);
    const href = safeText(postLink(post, filters));
    return `<article class="post-row${cover ? " with-cover" : ""}">
      ${cover ? `<img class="post-cover" src="${cover}" alt="" loading="lazy">` : ""}
      <div><h3><a class="card-open" href="${href}">${safeText(post.title)}</a></h3>
        <div class="metadata">${postMetadata(post)}</div>
        <p>${safeText(post.summary)}</p>
      </div>${icon("arrow", "small arrow")}
    </article>`;
  }).join("");
  return `<div class="frame">${heading("博客", "这里收着开发记录、科研笔记和零散的创作想法。")}
    <div class="blog-layout">
      <aside class="paper sidebar">
        <h2 id="category-title">${ui("分类")}</h2>
        <nav aria-labelledby="category-title"><ul class="side-nav">${["", ...categories].map(category => categoryFilter(category, matchingTag)).join("")}</ul></nav>
        <hr>
        <h2 id="tag-title">${ui("标签")}</h2>
        <nav class="tags blog-tags" aria-labelledby="tag-title">${blogTags.map(tagFilter).join("")}</nav>
      </aside>
      <section class="paper archive">
        <div class="archive-head"><h2 class="section-title">${safeText(archiveTitle)}</h2><span>${listed.length} ${ui("篇")}</span>
          ${selectedCategory || selectedTag ? `<a class="reset-filters" href="${safeText(pageLink("blog"))}">${ui("清除筛选")}</a>` : ""}
        </div>
        ${rows || `<p class="empty-archive">${ui("这个筛选组合里还没有文章。")}</p>`}
      </section>
    </div>
  </div>`;
}

function articleBlock(block) {
  if (block.type === "heading") {
    const heading = [3, 4].includes(block.level) ? `h${block.level}` : "h2";
    return `<${heading}>${safeText(block.text)}</${heading}>`;
  }
  if (block.type === "table") return contentTable(block);
  if (block.type === "image") {
    const source = imagePath(block.src);
    if (!source) return "";
    const preview = `<img class="article-illustration" src="${source}" alt="${safeText(block.alt || "")}" loading="lazy">`;
    const artwork = worksData.find(work => work.id === block.workId);
    const image = artwork ? `<a class="case-artwork-link" href="${safeText(pageLink("works", { filter: artwork.category, entry: artwork.id }))}" aria-label="${ui("查看作品")} · ${safeText(artwork.title)}">${preview}</a>` : preview;
    return `<figure>${image}
      ${block.caption ? `<figcaption>${safeText(block.caption)}</figcaption>` : ""}</figure>`;
  }
  if (block.type === "video") {
    return `<figure>
      <video class="project-video" src="${imagePath(block.src)}" poster="${imagePath(block.poster)}" controls playsinline preload="none" aria-label="${safeText(block.label)}"></video>
      ${block.caption ? `<figcaption>${safeText(block.caption)}</figcaption>` : ""}
    </figure>`;
  }
  if (block.type === "code") {
    const label = safeText(block.language || ui("代码块"));
    return `<figure class="article-code">
      <figcaption>${label}</figcaption>
      <pre tabindex="0" aria-label="${label}"><code>${safeText(block.text || "")}</code></pre>
    </figure>`;
  }
  if (block.type === "paragraph") {
    return block.text.split(/\r?\n[ \t]*\r?\n/).map(paragraph => `<p>${safeText(paragraph)}</p>`).join("");
  }
  return "";
}

function article() {
  const id = query.get("post");
  const post = id ? posts.find(entry => entry.id === id) : posts[0];
  const articleProject = findArticleProject(post?.id);
  const project = findProject(post?.projectId);
  const cover = imagePath(post?.cover);
  const title = post?.title || ui("找不到这篇文章");
  const original = post?.originalDocument ? originalManuscripts.get(post.id) : undefined;
  const attachments = attachmentLinks(post?.files);
  document.title = `${title} · y_mmm的星星罐`;
  return `<div class="frame article-frame">${decoration()}
    <article class="paper article-paper">
      ${articleProject ? `<div class="article-back-links">${backLink("blog", "返回博客", filters)}${backLink("projects", "返回项目")}</div>` : backLink("blog", "返回博客", filters)}
      <h1>${safeText(title)}</h1>
      ${post ? `<div class="metadata">${postMetadata(post)}<a class="article-category" href="${safeText(pageLink("blog", { category: post.category }))}">${safeText(ui(post.category))}</a></div>` : ""}
      ${project && project !== articleProject ? `<p class="article-project"><span>${ui("关联项目")}</span><a href="${safeText(projectLink(project))}">${safeText(project[1])}${icon("arrow", "mini")}</a></p>` : ""}
      ${original && !original.inline ? originalDocumentButton(original, attachments) : ""}
      <div class="article-copy">
        ${cover ? `<figure class="article-cover"><img class="article-illustration" src="${cover}" alt="${safeText(post.coverAlt || ui("文章封面"))}"></figure>` : ""}
        ${original ? `<div class="article-original">${original.html || originalPages(original.pages, original.inline)}</div>` : post ? post.body.map(articleBlock).join("") : `<p>${ui("可以返回博客列表继续浏览。")}</p>`}
        ${attachments && (!original || original.inline) ? `<section class="article-attachments" aria-labelledby="article-attachments-title">
          <h2 id="article-attachments-title">${ui("原始资料")}</h2>
          ${attachments}
        </section>` : ""}
      </div>
      ${articleProject ? projectLogs(articleProject[0], "相关文章") : ""}
    </article>
  </div>`;
}

function originalPages(pages, openFullSize = false) {
  return `<div class="original-page-stack">${pages.map(({ src, width, height, title, video }, index) => {
    const source = imagePath(src);
    const indexLabel = `${ui("原稿第")} ${index + 1} ${ui("页")}`;
    const label = title ? `${indexLabel} · ${title}` : indexLabel;
    const image = `<img src="${source}" alt="${safeText(label)}" width="${width}" height="${height}" loading="lazy">`;
    return `<figure class="original-page">
      ${openFullSize ? `<a class="original-page-link" href="${source}" target="_blank" rel="noopener" aria-label="${ui("查看大图")} · ${safeText(label)}">${image}</a>` : image}
      <figcaption>${index + 1} / ${pages.length}
        ${video ? `<a href="${imagePath(video)}" target="_blank" rel="noopener">${ui("播放复赛演示视频")}</a>` : ""}
      </figcaption>
    </figure>`;
  }).join("")}</div>`;
}

function originalDocumentButton(original, attachments) {
  return `<div class="original-toolbar">
    <button class="case-pdf" id="open-original-document" type="button" aria-haspopup="dialog" aria-controls="original-document-dialog">${ui("打开原文件")}</button>
    <dialog class="original-document-dialog" id="original-document-dialog" aria-labelledby="original-document-title">
      <div class="original-dialog-header">
        <h2 id="original-document-title">${ui("原文件")}</h2>
        ${attachments}
        <form method="dialog"><button class="case-pdf" type="submit">${ui("关闭")}</button></form>
      </div>
      <div class="original-document-scroll" tabindex="0" aria-label="${ui("原文件预览")}"></div>
      <template id="original-document-pages">${originalPages(original.pages)}</template>
    </dialog>
  </div>`;
}

function projectLogs(projectId, label = "开发日志") {
  const primary = projectArticle(findProject(projectId));
  const entries = posts.filter(post => post.projectId === projectId && post !== primary);
  if (!entries.length) return "";
  return `<section class="paper project-logs" aria-labelledby="project-logs-title">
    <h2 class="subheading" id="project-logs-title">${ui(label)}</h2>
    <ul>${entries.map(post => `<li>
      <h3><a href="${safeText(postLink(post))}">${safeText(post.title)}</a></h3>
      ${date(post.date)}
      <p>${safeText(post.summary)}</p>
    </li>`).join("")}</ul>
  </section>`;
}

function contentTable({ caption, headers, rows }) {
  return `<table class="case-table" role="table">
    ${caption ? `<caption>${safeText(caption)}</caption>` : ""}
    <thead role="rowgroup"><tr role="row">${headers.map(label => `<th scope="col" role="columnheader">${safeText(label)}</th>`).join("")}</tr></thead>
    <tbody role="rowgroup">${rows.map(([label, ...values]) => `<tr role="row">
      <th scope="row" role="rowheader">${safeText(label)}</th>
      ${values.map((value, index) => `<td role="cell"><span class="case-mobile-label" aria-hidden="true">${safeText(headers[index + 1])}</span><span>${safeText(value)}</span></td>`).join("")}
    </tr>`).join("")}</tbody>
  </table>`;
}

function attachmentLinks(files) {
  if (!files?.length) return "";
  return `<ul class="case-files">${files.map(({ label, path, download, detail, parts, size }) => {
    const localFiles = location.protocol === "file:" || ["127.0.0.1", "localhost", "[::1]"].includes(location.hostname);
    const splitDownload = parts?.length && !localFiles;
    return `<li>
      ${splitDownload
        ? `<button class="case-pdf" type="button" data-case-download="${safeText(download)}" data-parts="${safeText(JSON.stringify(parts))}" data-size="${size}">${safeText(ui(label))}</button><small class="case-download-status" role="status" hidden></small>`
        : `<a class="case-pdf" href="${imagePath(path)}"${download ? ` download="${safeText(download)}"` : ' target="_blank" rel="noopener"'}>${safeText(ui(label))}</a>`}
      ${detail ? `<small>${safeText(detail)}</small>` : ""}
    </li>`;
  }).join("")}</ul>`;
}

function caseImages(images) {
  if (!images?.length) return "";
  return `<div class="case-images">${images.map(({ src, alt, caption }) => `<figure>
    <img src="${imagePath(src)}" alt="${safeText(alt)}" loading="lazy">
    <figcaption>${safeText(caption)}</figcaption>
  </figure>`).join("")}</div>`;
}

function projectCase(item, study, filter) {
  const [id, title] = item;
  const classifications = projectCategories(item);
  const articleLabel = study.articleLabel || "相关文章";
  const relatedArticles = projectLogs(id, articleLabel);
  const externalLinks = (study.links || []).map(({label,href}) =>
    `<a class="case-pdf" href="${safeText(href)}" target="_blank" rel="noopener noreferrer">${safeText(ui(label))}</a>`);
  document.title = `${title} · y_mmm的星星罐`;
  return `<article class="case-page" lang="zh-CN">
    <div class="filter-bar">
      ${backLink("projects", "返回项目", { filter })}
      ${study.blog ? backLink("blog", "返回博客") : ""}
    </div>
    <header class="case-masthead">
      ${decoration()}
      <div class="case-heading">
        <span class="tag gold">${safeText(study.context)}</span>
        <h1>${safeText(title)}</h1>
        <p>${safeText(study.introduction)}</p>
        ${classifications.length > 1 ? `<div class="tags case-classifications">${classifications.map(category => tag(category, "blue", pageLink("projects", { filter: category }))).join("")}</div>` : ""}
      </div>
      <dl class="case-facts">
        ${study.facts.map(([label, value]) => `<div><dt>${safeText(label)}</dt><dd>${safeText(value)}</dd></div>`).join("")}
      </dl>
      ${study.pdf ? `<a class="case-pdf" href="${imagePath(study.pdf)}" target="_blank" rel="noopener">查看完整 PDF ${icon("arrow", "mini")}</a>` : ""}
      ${study.github || externalLinks.length ? `<div class="case-primary-actions">
        ${attachmentLinks(study.files)}
        ${study.github ? `<a class="case-pdf" href="${safeText(study.github)}" target="_blank" rel="noopener noreferrer">${icon("github", "small")}${ui(study.githubLabel || "GitHub 仓库")}</a>` : ""}
        ${externalLinks.join("")}
      </div>` : attachmentLinks(study.files)}
      ${study.instructions ? `<p class="case-instructions">${safeText(study.instructions)}</p>` : ""}
    </header>
    <nav class="case-contents" aria-label="案例目录">
      ${study.articlesFirst && relatedArticles ? `<a href="#project-logs-title">${ui(articleLabel)}</a>` : ""}
      ${study.sections.map(({ id, title: label }) => `<a href="#${safeText(id)}">${safeText(label)}</a>`).join("")}
      ${!study.articlesFirst && relatedArticles ? `<a href="#project-logs-title">${ui(articleLabel)}</a>` : ""}
    </nav>
    ${study.articlesFirst ? relatedArticles : ""}
    ${study.sections.map(({ id, title: label, introduction, metrics, table, takeaway, images, media, files, body }) => `<section class="paper case-section" id="${safeText(id)}" aria-labelledby="${safeText(id)}-title">
      <h2 id="${safeText(id)}-title">${safeText(label)}</h2>
      ${introduction ? `<p class="case-section-intro">${safeText(introduction)}</p>` : ""}
      ${body?.length ? `<div class="case-copy">${body.map(articleBlock).join("")}</div>` : ""}
      ${metrics ? `<dl class="case-metrics">${metrics.map(([value, name]) => `<div><dt>${safeText(name)}</dt><dd>${safeText(value)}</dd></div>`).join("")}</dl>` : ""}
      ${table ? contentTable(table) : ""}
      ${caseImages(images)}
      ${media?.length ? `<div class="case-media">${media.map(articleBlock).join("")}</div>` : ""}
      ${attachmentLinks(files)}
      ${takeaway ? `<p class="case-decision"><strong>版本决策</strong>${safeText(takeaway)}</p>` : ""}
    </section>`).join("")}
    ${study.articlesFirst ? "" : relatedArticles}
  </article>`;
}

function projects() {
  const item = findProject(query.get("entry"));
  if (projectArticle(item)) {
    location.replace(projectLink(item));
    return "";
  }
  const labels = [...new Set([...projectData.flatMap(projectCategories), "天文"])];
  const filter = labels.includes(query.get("filter")) ? query.get("filter") : "";
  const study = projectCases.get(item?.[0]);
  if (study) return projectCase(item, study, filter);
  const rows = item ? [item] : projectData.filter(project => !filter || projectCategories(project).includes(filter));
  const cards = rows.map(project => {
    const [id, title, , name, color, summary, state] = project;
    const caseStudy = projectCases.get(id);
    const href = safeText(projectLink(project, caseStudy ? "" : filter));
    const action = projectArticle(project) ? "阅读研究" : caseStudy?.blog ? "阅读方案" : "查看项目";
    return `<article class="paper project-card">
    <div class="project-main">
      <div class="placeholder project-cover ${color}">${icon(name)}</div>
      <div><h2>${item ? safeText(title) : `<a class="card-open" href="${href}">${safeText(title)}</a>`}</h2><p>${safeText(summary)}</p><div class="tags">${projectCategories(project).map(category => tag(category, color === "cream" ? "gold" : color, pageLink("projects", { filter: category }))).join("")}</div></div>
    </div>
    <div class="project-foot"><span class="status ${state === "进行中" ? "in-progress" : ""}">${ui(state)}</span>
      ${item ? "" : `<a class="related" href="${href}">${ui(action)}</a>`}
    </div>
  </article>`;
  }).join("");
  return `<div class="frame">${heading("项目", "游戏原型、开发工具和持续探索的问题。")}
    ${item ? catalogBack("projects", "返回项目", filter) : filterBar("projects", "全部项目", labels, filter)}
    ${cards ? `<section class="project-grid${item ? " project-single" : ""}" aria-label="${ui("项目列表")}">${cards}</section>`
      : `<p class="empty-archive">${ui("这个栏目还没有项目。")}</p>`}
    ${item ? projectLogs(item[0]) : ""}
  </div>`;
}

function works() {
  const artworks = worksData.filter(work => work.image);
  const item = artworks.find(work => work.id === query.get("entry"));
  const labels = [...new Set(artworks.map(work => work.category))];
  const filter = labels.includes(query.get("filter")) ? query.get("filter") : "";
  const entries = artworks.filter(work => !filter || work.category === filter);
  return `<div class="frame">${heading("作品", "给绘画、设计和其他创作留一面墙。")}
    ${item ? catalogBack("works", "返回作品", filter) : filterBar("works", "全部作品", labels, filter)}
    ${item ? `<section class="gallery gallery-compact gallery-single gallery-full" aria-label="${ui("作品画廊")}">${workDetail(item)}</section>` : artworkWall(entries, filter)}
  </div>`;
}

function artworkWall(works, filter) {
  return `<section class="artwork-wall" aria-label="${ui(filter || "作品画廊")}">${works.map(work => {
    const ratio = work.aspect || 1;
    const href = pageLink("works", { filter, entry: work.id });
    return `<a class="artwork-tile" href="${safeText(href)}" aria-label="${safeText(work.title)}" style="--artwork-ratio:${ratio}">
      <img src="${imagePath(work.thumbnail || work.image)}" alt="${safeText(work.alt || work.title)}" loading="lazy">
    </a>`;
  }).join("")}</section>`;
}

function arrangeArtworkWall(wall) {
  const tiles = Array.from(wall.children);
  const ratios = tiles.map(tile => Number(tile.style.getPropertyValue("--artwork-ratio")));
  let previousWidth = 0;
  const layout = () => {
    const width = wall.clientWidth;
    if (width === previousWidth || width === 0) return;
    previousWidth = width;
    const gap = parseFloat(getComputedStyle(wall).columnGap);
    const idealHeight = width < 580 ? Math.min(200, width * .57) : Math.min(320, width * .29);
    const cost = Array(tiles.length + 1).fill(Infinity);
    const next = Array(tiles.length);
    cost[tiles.length] = 0;
    // Find row breaks with the least variation in height, including the final row.
    for (let start = tiles.length - 1; start >= 0; start--) {
      let totalRatio = 0;
      for (let end = start; end < Math.min(tiles.length, start + 8); end++) {
        if (end > start && (ratios[start] >= 3.5 || ratios[end] >= 3.5)) break;
        totalRatio += ratios[end];
        const height = (width - (end - start) * gap) / totalRatio;
        const score = Math.log(height / idealHeight) ** 2 + cost[end + 1];
        if (score < cost[start]) {
          cost[start] = score;
          next[start] = end + 1;
        }
      }
    }
    const focused = wall.contains(document.activeElement) ? document.activeElement : null;
    const rows = document.createDocumentFragment();
    for (let start = 0; start < tiles.length; start = next[start]) {
      const row = document.createElement("div");
      row.className = "artwork-row";
      row.append(...tiles.slice(start, next[start]));
      rows.append(row);
    }
    wall.replaceChildren(rows);
    focused?.focus({ preventScroll: true });
  };
  layout();
  new ResizeObserver(layout).observe(wall);
}

function workDetail({ title, category, image, preview, mobilePreview, thumbnail, alt, projectId, originalDownload }) {
  const original = imagePath(image);
  const source = imagePath(preview) || original;
  const mobile = imagePath(mobilePreview || thumbnail);
  const project = findProject(projectId);
  const fullImage = originalDownload ? source : original;
  const fullLabel = originalDownload ? "查看大图" : "查看原图";
  return `<figure class="paper work-card work-with-image">
    <div class="placeholder work-preview with-artwork"><picture class="asset-picture">
      ${mobile ? `<source media="(max-width: 760px)" srcset="${mobile}">` : ""}
      <img class="work-image" src="${source}" alt="${safeText(alt || title)}" decoding="async">
    </picture></div>
    <figcaption class="work-label">
      <h2>${safeText(title)}</h2>
      <span>${safeText(ui(category))}</span>
      <a class="work-full" href="${fullImage}" target="_blank" rel="noopener">${ui(fullLabel)}${icon("arrow", "mini")}</a>
      ${project ? `<a class="work-project" href="${safeText(projectLink(project))}">${ui("关联项目")} · ${safeText(project[1])}</a>` : ""}
      ${originalDownload ? attachmentLinks([originalDownload]) : ""}
    </figcaption>
  </figure>`;
}

function backLink(page, label, params) {
  return `<a class="back-link" href="${safeText(pageLink(page, params))}">${icon("back", "small")}${ui(label)}</a>`;
}

function catalogBack(page, label, filter) {
  return `<div class="filter-bar">${backLink(page, label, { filter })}</div>`;
}

function about() {
  return `<div class="frame">${heading("关于", "关于我，也关于这个星星罐。")}
    <section class="paper about-profile">
      <img class="avatar" src="${safeText(siteSettings.avatar)}" alt="${ui("个人头像")}" width="124" height="124">
      <div><h2 class="section-title">${ui("你好，我是 y_mmm")}</h2><p>${safeText(siteSettings.bio[language])}</p><p>${safeText(aboutProfile.introduction[language])}</p></div>
    </section>
    <div class="about-grid">
      <section class="paper about-box"><h2>${ui("兴趣")}</h2><div class="tags">${tag("游戏开发","blue",pageLink("projects",{filter:"游戏开发"}))}${tag("科研")}${tag("天文","blue",pageLink("projects",{filter:"天文"}))}${tag("绘画","gold",pageLink("works",{filter:"绘画"}))}${tag("设计","",pageLink("works",{filter:"设计"}))}</div></section>
      <section class="paper about-box"><h2>${ui("外部链接")}</h2><a class="about-item" href="${safeText(siteSettings.github)}" target="_blank" rel="noopener noreferrer">${icon("github", "small")}<span>GitHub</span></a></section>
      ${siteSettings.email ? `<section class="paper about-box"><h2>${ui("联系方式")}</h2><a class="about-item" href="mailto:${safeText(siteSettings.email)}">${icon("mail", "small")}<span>${safeText(siteSettings.email)}</span></a></section>` : ""}
    </div>
    <div class="about-sections">
      <section class="paper about-box" aria-labelledby="about-experience-heading">
        <h2 id="about-experience-heading">${ui("代表经历")}</h2>
        <ul class="about-experience">
          ${aboutProfile.experience.map(({ period, title, role, detail, projects = [] }) => {
            const links = projects.map(findProject).filter(Boolean);
            return `<li>
              <div class="about-entry-head">
                <h3>${safeText(title[language])}</h3>
                <span class="about-period">${safeText(ui(period))}</span>
              </div>
              <p class="about-entry-role"><strong>${safeText(role[language])}</strong></p>
              <p>${safeText(detail[language])}</p>
              ${links.length ? `<nav class="about-project-links" aria-label="${ui("查看项目")}">${links.map(project =>
                `<a href="${safeText(projectLink(project))}">${safeText(ui(project[1]))}</a>`).join("")}</nav>` : ""}
            </li>`;
          }).join("")}
        </ul>
      </section>
      <div class="about-sidebar">
        <section class="paper about-box">
          <h2>${ui("技能与工具")}</h2>
          <div class="tags">${aboutProfile.skills.map(skill => tag(skill)).join("")}</div>
        </section>
        <section class="paper about-box">
          <h2>${ui("校园活动")}</h2>
          <ul class="about-campus">
            ${aboutProfile.campus.map(({ title, detail }) => `<li>
              <h3>${safeText(title[language])}</h3>
              ${detail ? `<p>${safeText(detail[language])}</p>` : ""}
            </li>`).join("")}
          </ul>
        </section>
      </div>
    </div>
  </div>`;
}

const views = { blog, article, projects, works, about };
const view = document.getElementById("view");
if (view) {
  const render = Object.hasOwn(views, activePage) ? views[activePage] : blog;
  view.innerHTML = render();
  const wall = view.querySelector(".artwork-wall");
  if (wall) arrangeArtworkWall(wall);
  if (render === blog) {
    document.title = `${ui("博客")} · y_mmm的星星罐`;
    for (const strip of view.querySelectorAll(".side-nav, .blog-tags")) {
      const selected = strip.querySelector("[aria-current]");
      if (selected && strip.scrollWidth > strip.clientWidth) {
        strip.scrollLeft += Math.max(0, selected.getBoundingClientRect().right - strip.getBoundingClientRect().right + 4);
      }
    }
  }
} else {
  if (language === "en") {
    document.querySelector(".home-intro h1").textContent = ui("记录、创作与探索。");
    document.querySelector(".home-intro p").textContent = "A personal blog about writing, creating, and building things.";
    for (const heading of document.querySelectorAll(".home-section-title")) heading.textContent = ui(heading.textContent);
    for (const link of document.querySelectorAll(".home-more")) link.firstChild.textContent = ui("查看更多") + " ";
    const projectSummary = document.querySelector(".home-project-copy p");
    projectSummary.textContent = ui(projectSummary.textContent);
    for (const link of document.querySelectorAll(".home-project-copy .tag")) link.textContent = ui(link.textContent);
  }
  renderRecent();
}
