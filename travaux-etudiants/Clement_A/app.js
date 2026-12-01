/* BRICKRADAR — moteur commun à toutes les pages */

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const eur = n => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

/* ---------- calculs ---------- */
function analyse(set) {
  const offers = Object.entries(set.p)
    .filter(([, v]) => v != null)
    .map(([shop, price]) => ({ shop, price }))
    .sort((a, b) => a.price - b.price);
  const best = offers[0];
  return {
    offers,
    best,
    worst: offers[offers.length - 1],
    discount: (set.rrp - best.price) / set.rrp,
    perPiece: best.price / set.pieces,
    saving: set.rrp - best.price
  };
}
const themeColor = t => THEMES[t] || "#00e5ff";

/* ---------- favoris (localStorage, avec garde) ---------- */
const Fav = {
  get() { try { return JSON.parse(localStorage.getItem("br_favs") || "[]"); } catch { return []; } },
  set(a) { try { localStorage.setItem("br_favs", JSON.stringify(a)); } catch {} },
  has(id) { return this.get().includes(id); },
  toggle(id) { const a = this.get(); const i = a.indexOf(id); i >= 0 ? a.splice(i, 1) : a.push(id); this.set(a); }
};

/* ---------- layout partagé ---------- */
function layout(active) {
  const links = [
    ["index.html", "Accueil", "home"],
    ["comparateur.html", "Comparateur", "compare"],
    ["boutiques.html", "Boutiques", "shops"],
    ["conseils.html", "Conseils", "tips"]
  ];
  const nav = links.map(([h, t, k]) =>
    `<a href="${h}" class="${k === active ? "active" : ""}">${t}</a>`).join("");

  document.body.insertAdjacentHTML("afterbegin", `
    <div class="bg-grid"></div><div class="bg-glow g1"></div><div class="bg-glow g2"></div>
    ${DATA_INFO.demo ? `<div class="demo-bar">⚡ Mode démo — prix d'exemple au ${DATA_INFO.updated}. Utilise « Voir l'offre » pour vérifier le prix réel sur chaque site.</div>` : ""}
    <header class="site-header">
      <a class="logo" href="index.html"><span class="logo-brick"><i></i><i></i></span>BRICK<b>RADAR</b></a>
      <button class="burger" aria-label="Menu" aria-expanded="false">☰</button>
      <nav>${nav}</nav>
    </header>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer">
      <div><span class="logo small"><span class="logo-brick"><i></i><i></i></span>BRICK<b>RADAR</b></span>
      <p>Comparateur indépendant de prix LEGO®. Site non affilié au Groupe LEGO. LEGO® est une marque déposée du Groupe LEGO.</p></div>
      <p class="muted">Les prix affichés peuvent différer des prix réels. Vérifie toujours sur le site marchand avant d'acheter.</p>
    </footer>`);

  const burger = $(".burger"), navEl = $(".site-header nav");
  burger.addEventListener("click", () => {
    const open = navEl.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
}

/* ---------- images des sets ---------- */
function setImg(set) {
  const srcs = set.img ? [set.img] : IMG_SOURCES.map(f => f(set.id));
  return `<img src="${srcs[0]}" data-i="0" alt="LEGO ${esc(set.name)} (${set.id})" loading="lazy"
    referrerpolicy="no-referrer" onload="this.parentNode.classList.add('ok')" onerror="imgFail(this)">`;
}
function imgFail(el) {
  const id = el.closest("[data-id], [data-sid]");
  const sid = id ? (id.dataset.id || id.dataset.sid) : null;
  const i = (+el.dataset.i || 0) + 1;
  if (sid && !el.closest("[data-custom]") && IMG_SOURCES[i]) {
    el.dataset.i = i; el.src = IMG_SOURCES[i](sid);
  } else el.remove();
}

/* ---------- carte de set ---------- */
function setCard(set) {
  const a = analyse(set), col = themeColor(set.theme);
  const fav = Fav.has(set.id);
  return `
  <article class="card set-card" data-id="${set.id}" style="--c:${col}">
    <div class="brick-top"></div>
    <div class="studs thumb"${set.img ? " data-custom" : ""}>${setImg(set)}</div>
    <button class="fav ${fav ? "on" : ""}" data-fav="${set.id}" aria-label="Favori">${fav ? "♥" : "♡"}</button>
    <div class="card-body">
      <span class="chip">${esc(set.theme)}</span>
      <h3>${esc(set.name)}</h3>
      <p class="ref">Réf. ${set.id} · ${set.pieces.toLocaleString("fr-FR")} pièces</p>
      <div class="price-row">
        <div><span class="best">${eur(a.best.price)}</span>
        <small>chez ${SHOPS[a.best.shop].name}</small></div>
        <span class="badge">−${Math.round(a.discount * 100)}%</span>
      </div>
      <div class="meta"><span>${(a.perPiece * 100).toFixed(1).replace(".", ",")} c€/pièce</span><span>PPC ${eur(set.rrp)}</span></div>
      <button class="btn ghost" data-open="${set.id}">Comparer ${a.offers.length} offres →</button>
    </div>
  </article>`;
}

/* ---------- fenêtre de détail ---------- */
function openModal(id) {
  const set = SETS.find(s => s.id === id);
  if (!set) return;
  const a = analyse(set), col = themeColor(set.theme);
  const rows = Object.keys(SHOPS).map(k => ({ k, price: set.p[k] }))
    .sort((x, y) => (x.price ?? Infinity) - (y.price ?? Infinity))
    .map(({ k, price }) => {
      const s = SHOPS[k];
      if (price == null) return `<tr class="off"><td>${s.name}<small>${s.kind}</small></td><td colspan="2">Indisponible / non référencé</td><td></td></tr>`;
      const delta = price - a.best.price;
      const isBest = delta === 0;
      const pct = Math.round((a.best.price / price) * 100);
      return `<tr class="${isBest ? "top" : ""}">
        <td>${s.name}<small>${s.kind}</small></td>
        <td><b>${eur(price)}</b><div class="bar"><i style="width:${pct}%"></i></div></td>
        <td>${isBest ? "<span class='badge'>Meilleur prix</span>" : "+" + eur(delta)}</td>
        <td><a class="btn small" href="${s.url(set.id)}" target="_blank" rel="noopener noreferrer">Voir l'offre ↗</a></td>
      </tr>`;
    }).join("");

  const old = $(".modal"); if (old) old.remove();
  document.body.insertAdjacentHTML("beforeend", `
  <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(set.name)}">
    <div class="modal-box" style="--c:${col}">
      <button class="modal-close" aria-label="Fermer">✕</button>
      <div class="studs thumb big-thumb" data-sid="${set.id}"${set.img ? " data-custom" : ""}>${setImg(set)}</div>
      <span class="chip">${esc(set.theme)}</span>
      <h2>${esc(set.name)}</h2>
      <p class="ref">Réf. ${set.id} · ${set.pieces.toLocaleString("fr-FR")} pièces · Prix public indicatif ${eur(set.rrp)}</p>
      <div class="kpis">
        <div><small>Meilleur prix</small><b>${eur(a.best.price)}</b></div>
        <div><small>Économie vs PPC</small><b>${eur(a.saving)}</b></div>
        <div><small>Écart entre boutiques</small><b>${eur(a.worst.price - a.best.price)}</b></div>
        <div><small>Prix / pièce</small><b>${(a.perPiece * 100).toFixed(1).replace(".", ",")} c€</b></div>
      </div>
      <div class="table-wrap"><table class="ptable">
        <thead><tr><th>Boutique</th><th>Prix</th><th>Écart</th><th></th></tr></thead>
        <tbody>${rows}</tbody></table></div>
      <p class="muted small-note">Prix d'exemple. Les liens ouvrent la recherche de la référence ${set.id} sur chaque site.</p>
    </div>
  </div>`);
  document.body.classList.add("noscroll");
  const close = () => { $(".modal")?.remove(); document.body.classList.remove("noscroll"); document.removeEventListener("keydown", esc_); };
  const esc_ = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", esc_);
  $(".modal").addEventListener("click", e => { if (e.target.classList.contains("modal") || e.target.classList.contains("modal-close")) close(); });
}

/* délégation globale : ouvrir / favori */
document.addEventListener("click", e => {
  const o = e.target.closest("[data-open]");
  if (o) { openModal(o.dataset.open); return; }
  const f = e.target.closest("[data-fav]");
  if (f) {
    Fav.toggle(f.dataset.fav);
    const on = Fav.has(f.dataset.fav);
    f.classList.toggle("on", on); f.textContent = on ? "♥" : "♡";
    if (typeof onFavChange === "function") onFavChange();
  }
});

/* ---------- page : accueil ---------- */
function initHome() {
  layout("home");
  const deals = [...SETS].sort((a, b) => analyse(b).discount - analyse(a).discount).slice(0, 4);
  $("#top-deals").innerHTML = deals.map(setCard).join("");
  $("#stat-sets").textContent = SETS.length;
  $("#stat-shops").textContent = Object.keys(SHOPS).length;
  $("#stat-max").textContent = "−" + Math.round(Math.max(...SETS.map(s => analyse(s).discount)) * 100) + "%";
  $("#ticker-track").innerHTML = [...Object.values(SHOPS), ...Object.values(SHOPS)]
    .map(s => `<span>${s.name}</span>`).join("");
  $("#hero-form").addEventListener("submit", e => {
    e.preventDefault();
    const q = $("#hero-q").value.trim();
    location.href = "comparateur.html" + (q ? "?q=" + encodeURIComponent(q) : "");
  });
}

/* ---------- page : comparateur ---------- */
let onFavChange;
function initCompare() {
  layout("compare");
  const params = new URLSearchParams(location.search);
  const st = { q: params.get("q") || "", theme: "all", sort: "discount", fav: false };
  $("#q").value = st.q;
  $("#theme").innerHTML = `<option value="all">Toutes les gammes</option>` +
    [...new Set(SETS.map(s => s.theme))].map(t => `<option>${esc(t)}</option>`).join("");

  const render = () => {
    const q = st.q.toLowerCase();
    let list = SETS.filter(s =>
      (st.theme === "all" || s.theme === st.theme) &&
      (!st.fav || Fav.has(s.id)) &&
      (!q || (s.name + " " + s.id + " " + s.theme).toLowerCase().includes(q)));
    const key = {
      discount: s => -analyse(s).discount,
      price:    s => analyse(s).best.price,
      priceDesc:s => -analyse(s).best.price,
      piece:    s => analyse(s).perPiece,
      pieces:   s => -s.pieces
    }[st.sort];
    list.sort((a, b) => key(a) - key(b));
    $("#count").textContent = `${list.length} set${list.length > 1 ? "s" : ""}`;
    $("#grid").innerHTML = list.length ? list.map(setCard).join("")
      : `<div class="empty">Aucun set trouvé. Essaie une autre référence ou un autre thème.</div>`;
  };
  onFavChange = () => { if (st.fav) render(); };

  $("#q").addEventListener("input", e => { st.q = e.target.value; render(); });
  $("#theme").addEventListener("change", e => { st.theme = e.target.value; render(); });
  $("#sort").addEventListener("change", e => { st.sort = e.target.value; render(); });
  $("#favonly").addEventListener("click", e => {
    st.fav = !st.fav; e.currentTarget.classList.toggle("on", st.fav); render();
  });
  render();
  const open = params.get("set"); if (open) openModal(open);
}

/* ---------- page : boutiques ---------- */
function initShops() {
  layout("shops");
  const mk = (name, kind, note, href) => `
    <article class="card shop-card"><span class="chip">${esc(kind)}</span>
    <h3>${esc(name)}</h3><p>${esc(note)}</p>
    <a class="btn ghost" href="${href}" target="_blank" rel="noopener noreferrer">Ouvrir le rayon LEGO ↗</a></article>`;
  $("#shops-new").innerHTML = Object.values(SHOPS).map(s => mk(s.name, s.kind, s.note, s.url(""))).join("");
  $("#shops-extra").innerHTML = EXTRA_LINKS.map(s => mk(s.name, s.kind, s.note, s.url(""))).join("");

  // stats : boutique la moins chère le plus souvent
  const wins = {}; Object.keys(SHOPS).forEach(k => wins[k] = 0);
  SETS.forEach(s => wins[analyse(s).best.shop]++);
  const max = Math.max(...Object.values(wins), 1);
  $("#wins").innerHTML = Object.entries(wins).sort((a, b) => b[1] - a[1]).map(([k, n]) =>
    `<div class="win-row"><span>${SHOPS[k].name}</span><div class="bar"><i style="width:${(n / max) * 100}%"></i></div><b>${n}</b></div>`).join("");
}

/* ---------- page : conseils ---------- */
function initTips() {
  layout("tips");
  const calc = () => {
    const price = parseFloat($("#c-price").value.replace(",", "."));
    const pcs = parseInt($("#c-pcs").value, 10);
    const out = $("#c-out");
    if (!(price > 0) || !(pcs > 0)) { out.innerHTML = "<span class='muted'>Renseigne un prix et un nombre de pièces.</span>"; return; }
    const cpp = (price / pcs) * 100;
    let verdict = "Premium (licence, pièces spéciales)", cls = "warn";
    if (cpp <= 8) { verdict = "Excellent rapport pièces / prix"; cls = "good"; }
    else if (cpp <= 11) { verdict = "Bon prix, dans la moyenne"; cls = "ok"; }
    out.innerHTML = `<b class="big">${cpp.toFixed(1).replace(".", ",")} c€ <small>/ pièce</small></b><span class="verdict ${cls}">${verdict}</span>`;
  };
  ["c-price", "c-pcs"].forEach(id => $("#" + id).addEventListener("input", calc));
  calc();
}
