// NewGo Timez の各ページ共通のタブ。どのページからでも朝刊・企業・事業所・入札・物件に移れるようにする。
// 使い方: <body> の直後に <script src="../tabs.js" data-active="companies"></script>（トップは data-base="./"）
(() => {
  const s = document.currentScript;
  const base = s.dataset.base || "../";
  const active = s.dataset.active || "";
  const ico = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const tabs = [
    ["paper", "朝刊", "", '<path d="M4 4h13v16H6a2 2 0 0 1-2-2z"/><path d="M17 8h3v10a2 2 0 0 1-2 2M8 8h5M8 12h5M8 16h3"/>'],
    ["companies", "企業", "companies/", '<path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M15 9h3a1 1 0 0 1 1 1v11M9 7h2M9 11h2M9 15h2"/>'],
    ["jigyosho", "事業所", "jigyosho/", '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],
    ["nyusatsu", "入札・公募", "nyusatsu/", '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'],
    ["bukken", "物件", "bukken/", '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'],
  ];
  // 色は各ページの CSS と同じ値。ページごとに変数名が違うので、ここでは値を直接持つ
  const css = document.createElement("style");
  css.textContent = `
    .site-tabs { position: sticky; top: 0; z-index: 200; display: flex; gap: 4px; overflow-x: auto;
      background: rgba(255,255,255,.92); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      border-bottom: 1px solid #e6e9ef; padding: 8px 12px; scrollbar-width: none;
      font-family: "Noto Sans JP", "Hiragino Sans", sans-serif; }
    .site-tabs::-webkit-scrollbar { display: none; }
    .site-tabs a { flex: none; display: flex; align-items: center; gap: 6px; color: #5b6575; text-decoration: none;
      font-size: 14px; font-weight: 700; line-height: 1; padding: 10px 14px; border-radius: 999px; }
    .site-tabs svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2;
      stroke-linecap: round; stroke-linejoin: round; }
    .site-tabs a:hover { background: #f4f6f9; }
    .site-tabs a[aria-current="page"] { background: #121826; color: #fff; }
  `;
  document.head.appendChild(css);
  const nav = document.createElement("nav");
  nav.className = "site-tabs";
  nav.setAttribute("aria-label", "NewGo Timez のページ");
  nav.innerHTML = tabs.map(([key, label, path, d]) =>
    `<a href="${base}${path}"${key === active ? ' aria-current="page"' : ""}>${ico(d)}${label}</a>`).join("");
  document.body.prepend(nav);
  // ページ側の追従バーをタブの下に止めるため、タブの高さを CSS 変数で渡す
  const setH = () => document.documentElement.style.setProperty("--tabs-h", nav.offsetHeight + "px");
  setH();
  addEventListener("resize", setH);
})();
