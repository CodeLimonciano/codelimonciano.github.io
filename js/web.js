/* Funcionamiento de la página. El contenido se edita en contenido.js */
{
const W = window.WEB, $ = id => document.getElementById(id), root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
let L = (navigator.language || "en").toLowerCase().startsWith("es") ? 1 : 0;
try { const s = localStorage.getItem("lang"); if (s) L = +s; } catch {}
const t = v => Array.isArray(v) ? v[L] : v, T = k => t(W.textos[k]);
const src = f => /^https?:/.test(f) ? f : "img/" + f;
/* versión chica para pantallas chicas: existe nombre-s.webp cuando la original es grande */
const SMALL = new Set(["warden","dragon-blue","dragon-crystal","pajarito-run","pajarito-wave","pig","sword-cross","chainsaw","cookies","vests","warden-side","machines","elpaso-candy","elpaso-candy-in","elpaso-pawn","elpaso-pawn2","elpaso-pawn3","elpaso-vault","elpaso-guns","junk-city","junk-china","junk-towers","junk-shop","junk-garza","junk-bench","stand-megas","stand-gothic"]);
const img = (o, sizes) => { const b = o.img.replace(".webp", ""), s = SMALL.has(b) ? ` srcset="img/${b}-s.webp 900w, img/${b}.webp 1600w" sizes="${sizes}"` : ""; return `<img src="${src(o.img)}"${s} alt="${t(o.t)}" loading="lazy" decoding="async">`; };

/* ---------- pintar todo ---------- */
function paint() {
  root.lang = L ? "es" : "en";
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = T(e.dataset.t));
  $("lang").textContent = L ? "EN" : "ES"; $("lang").ariaLabel = L ? "Switch to English" : "Cambiar a español";
  document.querySelectorAll(".sword dd").forEach((e, i) => e.textContent = [4023, 3666, 6857][i].toLocaleString(L ? "es-AR" : "en-US"));
  $("proof").innerHTML = T("proof").split(" ").map(w => `<i>${w}</i>`).join(" ");
  $("wall").innerHTML = W.modelos.map((m, i) => `<button style="--r:${m.w / m.h}" data-i="${i}">${img(m, "(max-width:620px) 100vw, 50vw")}<span><b>${t(m.t)}</b>${t(m.d)}</span></button>`).join("");
  $("more").innerHTML = W.ugc.map(u => `<li>${img(u, "33vw")}${t(u.t)}</li>`).join("");
  $("reel").innerHTML = W.elpaso.map(p => `<figure>${img(p, "82vw")}<figcaption>${t(p.t)}</figcaption></figure>`).join("");
  $("junk").innerHTML = W.junk.map((j, i) => `<figure data-p="${[0, .05, -.05, -.06, .06, 0][i % 6]}"><div class="crop">${img(j, i ? "50vw" : "100vw")}</div><figcaption>${t(j.t)}</figcaption></figure>`).join("");
  $("stands").innerHTML = W.stands.map((s, i) => `<article style="--i:${i};--b:${s.fondo};--t:${s.letra}"><div class="txt"><h3>${t(s.t)}</h3><p>${t(s.d)}</p></div><div class="im">${img(s, "(max-width:820px) 100vw, 60vw")}</div></article>`).join("");
  $("svc").innerHTML = W.servicios.map(s => `<li><h3>${t(s.t)}</h3><p>${t(s.d)}</p></li>`).join("");
  $("jobs").innerHTML = W.experiencia.map(e => `<article class="job"><time>${e.f}</time><div><h3>${t(e.t)}</h3><b>${e.l}</b><p>${t(e.d)}</p>${e.url ? `<a href="${e.url}" target="_blank" rel="noopener">${T("x_l")}</a>` : ""}</div></article>`).join("");
  $("tools").innerHTML = W.herramientas.map(h => `<li>${h}</li>`).join("");
  const c = W.contacto;
  $("soc").innerHTML = [["Roblox", c.roblox], ["DevForum", c.devforum], ["Instagram", c.instagram], ["Facebook", c.facebook]].filter(x => x[1]).map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join("");
  $("mail").href = "mailto:" + c.email; $("mail").textContent = c.email;
  opts(); tick();
}
$("lang").onclick = () => { L = 1 - L; try { localStorage.setItem("lang", L); } catch {} paint(); };
$("yr").textContent = new Date().getFullYear();

/* ---------- visor 3D ---------- */
let cur = 0, pack = true, viewer = null, starting = false;
function opts() {
  const m = W.visor[cur]; if (!m.mochila) pack = false;
  $("seg").innerHTML = `<button data-k="1" aria-pressed="${pack}" ${m.mochila ? "" : "disabled"}>${T("u_pack")}</button><button data-k="0" aria-pressed="${!pack}">${T("u_plush")}</button>`;
  $("pick").innerHTML = W.visor.map((v, i) => `<button data-i="${i}" aria-pressed="${i === cur}"><i style="--c:${v.color}"></i>${t(v.t)}</button>`).join("");
  $("tris").textContent = (pack ? m.mTris : m.pTris).toLocaleString(L ? "es-AR" : "en-US") + " " + T("u_tris");
}
async function show() {
  if (!viewer) return;
  const m = W.visor[cur]; $("vmsg").textContent = T("u_load");
  try { if (await viewer.load("models/" + (pack ? m.mochila : m.peluche))) $("vmsg").textContent = ""; } catch (e) { console.error(e); $("vmsg").textContent = T("u_err"); }
}
$("seg").onclick = e => { const b = e.target.closest("button"); if (b) { pack = b.dataset.k === "1"; opts(); $("seg").children[pack ? 0 : 1].focus(); show(); } };
$("pick").onclick = e => { const b = e.target.closest("button"); if (b) { cur = +b.dataset.i; opts(); $("pick").children[cur].focus(); show(); } };
new IntersectionObserver(async ([e], o) => {
  if (!e.isIntersecting || starting) return;
  starting = true; o.disconnect(); $("vmsg").textContent = T("u_load");
  try { viewer = (await import("./visor.js")).start($("view"), calm); show(); }
  catch (err) { console.error(err); $("view").classList.add("fail"); $("view").innerHTML = `<img src="img/backpack.webp" alt=""><p class="msg" style="position:static;padding-top:12px">${T("u_err")}</p>`; }
}, { rootMargin: "700px" }).observe($("view"));

/* ---------- galería en grande ---------- */
let at = 0;
const lb = $("lb"), open = i => { at = (i + W.modelos.length) % W.modelos.length; const m = W.modelos[at]; $("lbi").src = src(m.img); $("lbi").alt = t(m.t); $("lbt").innerHTML = `<b>${t(m.t)}</b><br>${t(m.d)}`; if (!lb.open) lb.showModal(); };
$("wall").onclick = e => { const b = e.target.closest("button"); if (b) open(+b.dataset.i); };
$("lbp").onclick = () => open(at - 1); $("lbn").onclick = () => open(at + 1); $("lbc").onclick = () => lb.close();
$("lbi").onclick = () => lb.close();
lb.onkeydown = e => { if (e.key === "ArrowLeft") open(at - 1); if (e.key === "ArrowRight") open(at + 1); };

/* ---------- carrete de El Paso ---------- */
const slide = d => { const r = $("reel"), w = r.firstElementChild.offsetWidth + 14; r.scrollTo({ left: (Math.round(r.scrollLeft / w) + d) * w, behavior: calm ? "auto" : "smooth" }); };
$("rp").onclick = () => slide(-1); $("rn").onclick = () => slide(1);
$("reel").onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); slide(d); } };

/* ---------- copiar Discord ---------- */
$("copy").onclick = async () => {
  const u = W.contacto.discord; let ok = true;
  try { await navigator.clipboard.writeText(u); } catch { ok = false; }
  $("copy").textContent = (ok ? T("c_ok") + ": " : "Discord: ") + u; setTimeout(() => $("copy").textContent = T("c_copy"), 3500);
};

/* ---------- efectos de scroll ---------- */
const clamp = x => Math.max(0, Math.min(1, x)), ease = x => x * x * (3 - 2 * x);
let last = 0, queued = false;
const through = (el, from = 0, to = 1) => { const r = el.getBoundingClientRect(); return clamp((-r.top / (r.height - innerHeight) - from) / (to - from)); };
function tick() {
  queued = false; const y = scrollY, vh = innerHeight;
  $("bar").classList.toggle("solid", y > vh * .7); $("bar").classList.toggle("up", y > vh && y > last + 2); if (Math.abs(y - last) > 2) last = y;
  const p = $("proof").getBoundingClientRect(), k = clamp((vh * .82 - p.top) / (p.height + vh * .28)), ws = $("proof").children;
  for (let i = 0; i < ws.length; i++) ws[i].style.opacity = calm || k * ws.length >= i + .5 ? 1 : .2;
  $("sword").style.setProperty("--k", ease(through($("sword"), .12, .86)).toFixed(4));
  $("grow").style.setProperty("--k", calm ? 1 : ease(through($("grow"), -.35, .55)).toFixed(4));
  if (!calm) {
    if (y < vh * 1.2) document.querySelector(".hero .art").style.transform = `translateY(${y * .22}px)`;
    if (innerWidth > 820) for (const f of document.querySelectorAll("[data-p]")) { const r = f.parentElement.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) f.style.transform = `translateY(${((f.offsetTop - f.parentElement.offsetTop + f.offsetHeight / 2 + r.top - vh / 2) * f.dataset.p).toFixed(1)}px)`; }
  }
}
addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(tick); } }, { passive: true });
addEventListener("resize", tick);

const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".rv").forEach(e => seen.observe(e));

/* ---------- brasas de la portada ---------- */
if (!calm) {
  const c = $("embers"), g = c.getContext("2d"); let S = [], on = true;
  const size = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
  const born = y => ({ x: Math.random() * c.width, y: y ?? c.height + 8, r: .8 + Math.random() * 2, v: .25 + Math.random() * .8, a: Math.random() * 6.3, o: .35 + Math.random() * .6 });
  size(); addEventListener("resize", size); S = Array.from({ length: Math.min(60, innerWidth / 18) }, () => born(Math.random() * c.height));
  const draw = () => {
    if (!on) return; g.clearRect(0, 0, c.width, c.height);
    S.forEach((s, i) => { s.y -= s.v; s.a += .012; s.x += Math.sin(s.a) * .35; if (s.y < -8) S[i] = born(); g.globalAlpha = s.o * Math.min(1, s.y / (c.height * .35)); g.fillStyle = "#ffd58a"; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); });
    requestAnimationFrame(draw);
  };
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) draw(); }).observe(c); draw();
}
paint();
}
