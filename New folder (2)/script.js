// ຂໍ້ມູນສິນຄ້າ: ແກ້ໄຂ ຫຼື ເພີ່ມໄດ້ທີ່ນີ້
// ຖ້າມີຮູບເອງ ໃຫ້ເພີ່ມ image: "images/ຊື່ຮູບ.jpg"
const products = [
  { id: 1, name: "Court Low Classic", price: 100.85, rating: 4.8, color: "#1f1f24" },
  { id: 2, name: "High Top Red", price: 120.00, rating: 4.7, color: "#d62828" },
  { id: 3, name: "Night Runner", price: 90.75, rating: 4.6, color: "#2b2d42" }
];
const $ = (id) => document.getElementById(id);
const money = (n) => "$" + n.toFixed(2);
let cart = load("cart", {});     // { id: ຈຳນວນ }
let favs = load("favs", []);

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch { return fallback; }
}
function save() {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("favs", JSON.stringify(favs));
  } catch {}
}
// ຮູບເກີບແບບແຕ້ມດ້ວຍ SVG
const shoe = (c) => `
<svg viewBox="0 0 300 200" role="img" aria-label="ເກີບ">
  <path d="M35 130 Q35 80 65 70 L105 88 L140 65 Q185 112 250 120 Q275 126 275 148 L35 148Z" fill="${c}"/>
  <path d="M35 145 H276 Q278 168 250 168 H50 Q35 168 35 145Z" fill="#fff" stroke="#999"/>
  <path d="M118 90l22 14M132 80l22 14M148 90l20 11" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <circle cx="75" cy="112" r="13" fill="#fff" opacity=".8"/>
</svg>`;
function card(p) {
  const fav = favs.includes(p.id);
  const pic = p.image ? `<img src="${p.image}" alt="${p.name}" style="width:100%;display:block;border-radius:12px">` : shoe(p.color);
  return `
  <article class="card">
    <div class="pic">${pic}</div>
    <span class="new">New</span>
    <button class="fav ${fav ? "on" : ""}" data-fav="${p.id}" aria-label="ຖືກໃຈ" aria-pressed="${fav}">${fav ? "♥" : "♡"}</button>
    <div class="info">
      <h3>${p.name}</h3>
      <p class="stars">${"★".repeat(Math.round(p.rating))} <small>(${p.rating})</small></p>
      <p class="price">${money(p.price)}</p>
      <button class="buy" data-add="${p.id}">ໃສ່ກະຕ່າ</button>
    </div>
  </article>`;
}
function renderProducts() {
  $("featuredBox").innerHTML = card(products[0]);
  $("grid").innerHTML = products.map(card).join("");
}
function renderCart() {
  let count = 0, total = 0, html = "";
  for (const p of products) {
    const q = cart[p.id];
    if (!q) continue;
    count += q;
    total += q * p.price;
    html += `<li><span>${p.name} × ${q}</span>
      <span>${money(q * p.price)} <button data-remove="${p.id}" aria-label="ລຶບ 1 ຄູ່">➖</button></span></li>`;
  }
  $("cartList").innerHTML = html || "<li>ຍັງບໍ່ມີສິນຄ້າ</li>";
  $("cartCount").textContent = count;
  $("cartTotal").textContent = money(total);
}
let timer;
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").classList.remove("show"), 1800);
}
document.addEventListener("click", (e) => {
  const el = e.target.closest("button, a");
  if (!el) return;
  const { add, fav, remove } = el.dataset;
  if (add) {
    cart[add] = (cart[add] || 0) + 1;
    toast("ເພີ່ມໃສ່ກະຕ່າແລ້ວ");
  } else if (fav) {
    const id = Number(fav);
    favs = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
    renderProducts();
  } else if (remove) {
    if (--cart[remove] <= 0) delete cart[remove];
  } else if (el.id === "clearBtn") {
    cart = {};
  } else if (el.id === "cartBtn") {
    $("cart").hidden = !$("cart").hidden;
    $("menu").hidden = true;
  } else if (el.id === "menuBtn") {
    $("menu").hidden = !$("menu").hidden;
    $("cart").hidden = true;
  } else if (el.closest("#menu")) {
    $("menu").hidden = true;
  }
  $("menuBtn").setAttribute("aria-expanded", !$("menu").hidden);
  save();
  renderCart();
});
renderProducts();
renderCart();