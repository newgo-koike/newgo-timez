// NewGo Timez の各ページ共通のタブ。どのページからでも朝刊・企業・事業所・入札・物件に移れるようにする。
// 使い方: <body> の直後に <script src="../tabs.js" data-active="companies"></script>（トップは data-base="./"）
(() => {
  const s = document.currentScript;
  const base = s.dataset.base || "../";
  const active = s.dataset.active || "";
  const tabs = [
    ["paper", "朝刊", ""], ["companies", "企業", "companies/"], ["jigyosho", "事業所", "jigyosho/"],
    ["nyusatsu", "入札・公募", "nyusatsu/"], ["bukken", "物件", "bukken/"],
  ];
  const css = document.createElement("style");
  css.textContent = `
    .site-tabs { position: sticky; top: 0; z-index: 200; display: flex; gap: 2px; overflow-x: auto;
      background: #141414; padding: 6px 8px 0; scrollbar-width: none;
      font-family: "Zen Kaku Gothic New", "Hiragino Sans", sans-serif; }
    .site-tabs::-webkit-scrollbar { display: none; }
    .site-tabs a { flex: none; color: #cfc8ba; text-decoration: none; font-size: 14px; font-weight: 500;
      padding: 9px 14px 10px; border-radius: 6px 6px 0 0; letter-spacing: .04em; }
    .site-tabs a[aria-current="page"] { background: #f4efe4; color: #141414; font-weight: 700; }
    @media (prefers-color-scheme: dark) { .site-tabs a[aria-current="page"] { background: #131313; color: #ece7dc; } }
  `;
  document.head.appendChild(css);
  const nav = document.createElement("nav");
  nav.className = "site-tabs";
  nav.setAttribute("aria-label", "NewGo Timez のページ");
  nav.innerHTML = tabs.map(([key, label, path]) =>
    `<a href="${base}${path}"${key === active ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  document.body.prepend(nav);
  // ページ側の追従バーをタブの下に止めるため、タブの高さを CSS 変数で渡す
  const setH = () => document.documentElement.style.setProperty("--tabs-h", nav.offsetHeight + "px");
  setH();
  addEventListener("resize", setH);
})();
