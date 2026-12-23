/* =========================================================
   1. 데이터 : 나중에 데이터베이스 테이블로 옮길 부분
   ========================================================= */

// 상품 분류
const CATEGORIES = ["꽃가지", "잎가지", "열매가지", "마른가지"];

// 상품 (length: 가지 길이 cm)
const PRODUCTS = [
  { id: 1, name: "산수유 꽃가지", category: "꽃가지", price: 18000, stock: 30, length: 90, unit: "3대 묶음", image: "img/product-sansuyu.svg", description: "잎이 나기 전에 노란 꽃이 먼저 터지는 가지예요. 잔가지마다 꽃송이가 달려 한 묶음만 꽂아도 풍성합니다.", care: "가지 끝을 비스듬히 자르고 물을 넉넉히 채워 주세요." },
  { id: 2, name: "홍매화 꽃가지", category: "꽃가지", price: 24000, stock: 12, length: 110, unit: "3대 묶음", image: "img/product-maehwa.svg", description: "진분홍 꽃과 꽃망울이 함께 달린 가지예요. 구불구불한 선이 살아 있어 목이 좁은 항아리에 잘 어울립니다.", care: "서늘한 곳에 두면 꽃망울이 천천히 피어요." },
  { id: 3, name: "유칼립투스 잎가지", category: "잎가지", price: 12000, stock: 40, length: 60, unit: "3대 묶음", image: "img/product-eucalyptus.svg", description: "은빛이 도는 동그란 잎이 마주 달린 가지예요. 시원한 향이 나고, 그대로 말려도 색이 곱습니다.", care: "물에 잠기는 잎은 떼어 내고 2~3일마다 물을 갈아 주세요." },
  { id: 4, name: "올리브 잎가지", category: "잎가지", price: 15000, stock: 25, length: 70, unit: "3대 묶음", image: "img/product-olive.svg", description: "앞면은 짙은 초록, 뒷면은 은회색인 가는 잎이 촘촘해요. 식탁 위 낮은 병에 두기 좋은 길이입니다.", care: "햇빛이 드는 창가에 두고 물을 자주 갈아 주세요." },
  { id: 5, name: "낙상홍 열매가지", category: "열매가지", price: 16000, stock: 20, length: 80, unit: "3대 묶음", image: "img/product-winterberry.svg", description: "잎이 진 가지에 빨간 열매만 빼곡히 남았어요. 겨울 거실에 색을 더하고 싶을 때 고르세요.", care: "열매는 먹을 수 없어요. 아이와 반려동물이 닿지 않는 곳에 두세요." },
  { id: 6, name: "좀작살나무 열매가지", category: "열매가지", price: 14000, stock: 18, length: 70, unit: "3대 묶음", image: "img/product-beautyberry.svg", description: "작은 보라색 열매가 마디마다 뭉쳐 달린 가지예요. 가늘게 뻗은 선이 가벼워 한두 대만 꽂아도 예쁩니다.", care: "열매가 떨어지기 쉬우니 자리를 자주 옮기지 마세요." },
  { id: 7, name: "자작나무 마른가지", category: "마른가지", price: 22000, stock: 15, length: 120, unit: "3대 묶음", image: "img/product-birch.svg", description: "흰 껍질과 검은 무늬가 또렷한 가지예요. 가장 긴 120cm라 바닥에 세워 두는 화병에 알맞습니다.", care: "물 없이 두고 마른 붓으로 먼지를 털어 주세요." },
  { id: 8, name: "용버들 마른가지", category: "마른가지", price: 13000, stock: 35, length: 100, unit: "3대 묶음", image: "img/product-willow.svg", description: "용이 오르듯 굽이치는 가지예요. 벽에 비친 그림자까지 볼거리가 됩니다.", care: "물 없이 두고 습기가 많은 곳은 피해 주세요." }
];

// 회원 등급 (minSpent: 누적 구매 금액 기준, rate: 적립률 %). 낮은 등급부터 적습니다.
const GRADES = [
  { id: 1, name: "새싹", minSpent: 0, rate: 1 },
  { id: 2, name: "잔가지", minSpent: 100000, rate: 3 },
  { id: 3, name: "큰가지", minSpent: 300000, rate: 5 },
  { id: 4, name: "나무", minSpent: 600000, rate: 7 }
];

// 가입 축하 포인트
const JOIN_POINT = 3000;

// 재고가 이 수량 이하이면 상품에 "n개 남음"을 보여줍니다
const LOW_STOCK = 15;

// 슬라이드가 바뀌는 간격 (1000 = 1초)
const SLIDE_MS = 6000;


/* =========================================================
   2. 저장소 : 지금은 브라우저(localStorage)에 저장
      데이터베이스를 연결할 때 load / save 를 바꾸면 됩니다.
      테이블: members, orders, orderItems, points, carts
   ========================================================= */
const PREFIX = "namutgaji.";
const memory = {}; // 브라우저가 저장을 막았을 때 쓰는 임시 공간

function load(table) {
  try {
    const rows = JSON.parse(localStorage.getItem(PREFIX + table));
    if (Array.isArray(rows)) return rows;
  } catch (e) { /* 저장소를 못 쓰면 임시 공간을 씁니다 */ }
  return memory[table] || [];
}
function save(table, rows) {
  memory[table] = rows;
  try { localStorage.setItem(PREFIX + table, JSON.stringify(rows)); } catch (e) { /* 임시 공간에만 저장 */ }
}
function insert(table, row) {
  const rows = load(table);
  row.id = rows.reduce((max, r) => Math.max(max, r.id || 0), 0) + 1;
  rows.push(row);
  save(table, rows);
  return row;
}


/* =========================================================
   3. 회원 · 포인트 · 재고 · 장바구니 · 주문 계산
   ========================================================= */

// 비밀번호를 그대로 저장하지 않기 위한 간단한 변환입니다.
// 연습용이라 안전한 암호화가 아닙니다. 실제 운영에서는 서버의 로그인 기능을 쓰세요.
function scramble(text) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const ch of text) {
    const c = ch.codePointAt(0);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (b >>> 0).toString(16) + (a >>> 0).toString(16);
}

function currentMember() {
  const session = load("session")[0];
  return session ? load("members").find(m => m.id === session.memberId) || null : null;
}
function ownerId() {
  const member = currentMember();
  return member ? member.id : 0; // 0 = 로그인하지 않은 손님
}
function login(member) {
  const guest = load("carts").filter(c => c.ownerId === 0);
  save("session", [{ memberId: member.id }]);
  guest.forEach(c => setCartQty(c.productId, cartQty(c.productId) + c.qty)); // 손님 장바구니를 합칩니다
  save("carts", load("carts").filter(c => c.ownerId !== 0));
}
function logout() { save("session", []); }

function pointBalance(memberId) {
  return load("points").filter(p => p.memberId === memberId).reduce((sum, p) => sum + p.amount, 0);
}
function addPoint(memberId, amount, memo) {
  if (amount) insert("points", { memberId, amount, memo, createdAt: new Date().toISOString() });
}
function totalSpent(memberId) {
  return load("orders").filter(o => o.memberId === memberId).reduce((sum, o) => sum + o.paid, 0);
}
function gradeOf(spent) {
  return GRADES.filter(g => spent >= g.minSpent).pop();
}
function earnPoint(paid, grade) {
  return Math.floor(paid * grade.rate / 100); // 1P 미만은 버립니다
}

function findProduct(id) { return PRODUCTS.find(p => p.id === Number(id)); }
function stockOf(product) { // 처음 재고 - 지금까지 주문된 수량
  const sold = load("orderItems").filter(i => i.productId === product.id).reduce((sum, i) => sum + i.qty, 0);
  return Math.max(0, product.stock - sold);
}

function cartLines() {
  const id = ownerId();
  return load("carts").filter(c => c.ownerId === id)
    .map(c => ({ product: findProduct(c.productId), qty: c.qty }))
    .filter(line => line.product);
}
function cartQty(productId) {
  const line = cartLines().find(l => l.product.id === productId);
  return line ? line.qty : 0;
}
function setCartQty(productId, qty) { // 0 이면 삭제, 재고보다 많이 담을 수 없음
  const id = ownerId();
  const next = Math.min(qty, stockOf(findProduct(productId)));
  const rows = load("carts");
  const row = rows.find(c => c.ownerId === id && c.productId === productId);
  if (next <= 0) return save("carts", rows.filter(c => c !== row));
  if (row) row.qty = next; else rows.push({ ownerId: id, productId, qty: next });
  save("carts", rows);
}
function cartTotal(lines) { return lines.reduce((sum, l) => sum + l.product.price * l.qty, 0); }
function fitCartToStock() { // 그 사이 재고가 줄었으면 수량을 맞춥니다
  const over = cartLines().filter(l => l.qty > stockOf(l.product));
  over.forEach(l => setCartQty(l.product.id, l.qty));
  return over.length > 0;
}

function placeOrder(member, receiver, usedPoint) {
  const lines = cartLines();
  const itemsTotal = cartTotal(lines);
  const paid = itemsTotal - usedPoint;
  const grade = gradeOf(totalSpent(member.id));
  const earned = earnPoint(paid, grade);
  const order = insert("orders", {
    memberId: member.id, itemsTotal, usedPoint, paid, earned,
    gradeName: grade.name, rate: grade.rate,
    receiverName: receiver.name, phone: receiver.phone, address: receiver.address,
    status: "체험 결제 완료", createdAt: new Date().toISOString()
  });
  lines.forEach(l => insert("orderItems", {
    orderId: order.id, productId: l.product.id, name: l.product.name, price: l.product.price, qty: l.qty
  }));
  addPoint(member.id, -usedPoint, `주문 ${order.id}번에 사용`);
  addPoint(member.id, earned, `주문 ${order.id}번 적립 (${grade.rate}%)`);
  save("carts", load("carts").filter(c => c.ownerId !== member.id));
  return order;
}


/* =========================================================
   4. 화면에 쓰는 작은 도구
   ========================================================= */
const $ = selector => document.querySelector(selector);
const won = n => n.toLocaleString("ko-KR") + "원";
const pt = n => n.toLocaleString("ko-KR") + "P";
const day = iso => new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
const esc = text => String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let toastTimer;
function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("is-on"), 2600);
}

function emptyBox(message, link, label) {
  return `<div class="empty"><p>${message}</p><a class="btn" href="${link}">${label}</a></div>`;
}

// 입력칸 아래에 안내를 보여주고, 잘못된 첫 칸으로 이동합니다
function showErrors(form, errors) {
  form.querySelectorAll("[data-error]").forEach(p => {
    const key = p.dataset.error;
    const input = form.elements[key];
    p.textContent = errors[key] || "";
    if (input) {
      p.id = form.id + "-" + key;
      input.setAttribute("aria-invalid", errors[key] ? "true" : "false");
      input.setAttribute("aria-describedby", p.id);
    }
  });
  const first = Object.keys(errors).find(key => form.elements[key]);
  if (first) form.elements[first].focus();
  return Object.keys(errors).length === 0;
}

function qtyBox(id, qty, stock, name) {
  return `<div class="qty" role="group" aria-label="${name} 수량">
    <button type="button" data-qty="-1" data-id="${id}" aria-label="하나 빼기" ${qty <= 1 ? "disabled" : ""}>−</button>
    <output>${qty}</output>
    <button type="button" data-qty="1" data-id="${id}" aria-label="하나 더하기" ${qty >= stock ? "disabled" : ""}>+</button>
  </div>`;
}


/* =========================================================
   5. 화면 그리기
   ========================================================= */
function renderHeader() {
  const member = currentMember();
  document.querySelectorAll("[data-guest]").forEach(el => { el.hidden = !!member; });
  document.querySelectorAll("[data-member]").forEach(el => { el.hidden = !member; });
  document.querySelectorAll("[data-join-point]").forEach(el => { el.textContent = pt(JOIN_POINT); });
  $("#helloName").textContent = member ? member.name + "님" : "";
  $("#cartCount").textContent = cartLines().reduce((sum, l) => sum + l.qty, 0);
}
function categoryLink(c) { return "#/products" + (c ? "?category=" + encodeURIComponent(c) : ""); }
function renderNav(path, category) {
  const items = [["전체 상품", categoryLink(""), path === "products" && !category]]
    .concat(CATEGORIES.map(c => [c, categoryLink(c), path === "products" && c === category]));
  $("#mainNav").innerHTML = items.map(([name, href, on]) => `<a href="${href}" ${on ? 'aria-current="page"' : ""}>${name}</a>`).join("")
    + `<a class="sub-nav" href="#/length">길이 비교</a><a class="sub-nav" href="#/grades">등급 혜택</a>`;
}

// 상품 카드 한 장 (첫 화면과 상품 목록에서 같이 씁니다)
function productCard(p, heading) {
  const stock = stockOf(p);
  const member = currentMember();
  const grade = gradeOf(member ? totalSpent(member.id) : 0);
  return `<li class="card">
    <a href="#/product?id=${p.id}">
      <div class="tile" data-category="${p.category}">
        ${stock > 0 && stock <= LOW_STOCK ? `<span class="badge">${stock}개 남음</span>` : ""}
        <img src="${p.image}" alt="" width="300" height="${p.length * 7}">
      </div>
      <p class="sub">${p.category}</p>
      <${heading}>${p.name}</${heading}>
    </a>
    <p class="sub">${p.length}cm, ${p.unit}</p>
    <p class="price">${won(p.price)}</p>
    <p class="earn">${pt(earnPoint(p.price, grade))} 적립</p>
    <button type="button" class="btn-line" data-add="${p.id}" aria-label="${p.name} 담기" ${stock ? "" : "disabled"}>${stock ? "담기" : "품절"}</button>
  </li>`;
}

function renderMemberBox() {
  const member = currentMember();
  if (!member) {
    $("#memberBox").innerHTML = `
      <div><p>가입하면 바로</p><strong>${pt(JOIN_POINT)}</strong><p>구매할 때마다 최대 ${GRADES[GRADES.length - 1].rate}% 적립</p></div>
      <div class="member-actions"><a class="btn" href="#/join">회원가입</a><a class="btn-line" href="#/login">로그인</a></div>`;
    return;
  }
  const grade = gradeOf(totalSpent(member.id));
  $("#memberBox").innerHTML = `
    <div><p>${esc(member.name)}님의 포인트</p><strong>${pt(pointBalance(member.id))}</strong><p>${grade.name} 등급, ${grade.rate}% 적립</p></div>
    <div class="member-actions"><a class="btn" href="#/cart">장바구니</a><a class="btn-line" href="#/mypage">주문 내역</a></div>`;
}

function renderHome() {
  renderMemberBox();
  $("#catTiles").innerHTML = CATEGORIES.map(c => {
    const group = PRODUCTS.filter(p => p.category === c);
    return `<li><a href="${categoryLink(c)}"><span class="cat-pic" data-category="${c}"><img src="${group[0].image}" alt=""></span>
      <span><b>${c}</b><small>상품 ${group.length}개</small></span></a></li>`;
  }).join("");
  $("#homeGrid").innerHTML = PRODUCTS.map(p => productCard(p, "h3")).join("");
  $("#lengthRow").innerHTML = PRODUCTS.map(p => `
    <li><a href="#/product?id=${p.id}">
      <div class="stand-pic"><img src="${p.image}" alt="" width="300" height="${p.length * 7}"></div>
      <div class="stand-text"><b>${p.length}cm</b><span class="stand-name">${p.name}</span></div>
    </a></li>`).join("");
  $("#gradeList").innerHTML = GRADES.map(g => `
    <li style="--rate:${g.rate}"><div class="g-in">
      <strong>${g.rate}%</strong><h3>${g.name}</h3>
      <p>${g.minSpent ? won(g.minSpent) + " 이상" : "가입하면 바로"}</p>
    </div></li>`).join("");
}

let sortBy = "basic";
function renderProducts(params) {
  const category = CATEGORIES.includes(params.get("category")) ? params.get("category") : "";
  const q = (params.get("q") || "").trim();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = PRODUCTS.filter(p => {
    const text = (p.name + " " + p.category + " " + p.description).toLowerCase();
    return words.every(w => text.includes(w));
  });
  const list = found.filter(p => !category || p.category === category);
  const sorters = {
    low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price,
    long: (a, b) => b.length - a.length, short: (a, b) => a.length - b.length
  };
  if (sorters[sortBy]) list.sort(sorters[sortBy]);

  const link = c => {
    const next = new URLSearchParams();
    if (c) next.set("category", c);
    if (q) next.set("q", q);
    return "#/products" + (String(next) ? "?" + next : "");
  };
  $("#listTitle").textContent = q ? `‘${q}’ 검색 결과` : category || "전체 상품";
  $("#filters").innerHTML = ["", ...CATEGORIES].map(c => `
    <a href="${esc(link(c))}" ${c === category ? 'aria-current="true"' : ""}>${c || "전체"}</a>`).join("");
  $("#resultText").textContent = list.length ? `상품 ${list.length}개` : "";
  $("#sortSelect").value = sortBy;
  $("#productGrid").hidden = !list.length;
  $("#productGrid").innerHTML = list.map(p => productCard(p, "h2")).join("");
  if (!list.length) $("#resultText").textContent = "찾는 가지가 없어요. 다른 이름으로 검색하거나 전체 분류에서 골라 보세요.";
}

let detailQty = 1;
function renderDetail(params) {
  const p = findProduct(params.get("id"));
  if (!p) {
    $("#productDetail").innerHTML = `<h1>상품을 찾을 수 없어요</h1>` + emptyBox("주소가 바뀌었거나 없는 상품이에요.", "#/products", "전체 상품 보기");
    return "상품 없음";
  }
  const stock = stockOf(p);
  detailQty = Math.max(1, Math.min(detailQty, stock));
  $("#productDetail").innerHTML = `
    <a class="back" href="#/products?category=${encodeURIComponent(p.category)}">${p.category} 전체 보기</a>
    <div class="detail">
      <div class="detail-pic" data-category="${p.category}">
        <div class="ruler" style="--cm:${p.length}" aria-hidden="true"><span>${p.length}cm</span></div>
        <img src="${p.image}" alt="${p.name} 그림" width="300" height="${p.length * 7}">
      </div>
      <div>
        <h1 tabindex="-1">${p.name}</h1>
        <p class="price">${won(p.price)}</p>
        <p class="desc">${p.description}</p>
        <dl class="spec">
          <div><dt>길이</dt><dd>${p.length}cm</dd></div>
          <div><dt>구성</dt><dd>${p.unit}</dd></div>
          <div><dt>돌보기</dt><dd>${p.care}</dd></div>
          <div><dt>재고</dt><dd>${stock ? stock + "개" : "품절"}</dd></div>
          <div><dt>적립</dt><dd id="detailEarn"></dd></div>
        </dl>
        <div class="buy">
          <span id="detailQtyBox"></span>
          <button type="button" class="btn" id="detailAdd" data-id="${p.id}" ${stock ? "" : "disabled"}></button>
        </div>
      </div>
    </div>`;
  renderDetailQty(p, stock);
  return p.name;
}
function renderDetailQty(p, stock) {
  const member = currentMember();
  const grade = gradeOf(member ? totalSpent(member.id) : 0);
  $("#detailQtyBox").innerHTML = stock ? qtyBox(p.id, detailQty, stock, p.name) : "";
  $("#detailAdd").textContent = stock ? `${won(p.price * detailQty)} 담기` : "품절";
  $("#detailEarn").textContent = `${pt(earnPoint(p.price * detailQty, grade))} (${grade.name} 등급 ${grade.rate}%)`;
}

function renderCart() {
  if (fitCartToStock()) toast("재고에 맞춰 수량을 바꿨어요");
  const lines = cartLines();
  renderHeader();
  if (!lines.length) {
    $("#cartBox").innerHTML = emptyBox("아직 담은 가지가 없어요.", "#/products", "상품 보러 가기");
    return;
  }
  const total = cartTotal(lines);
  $("#cartBox").innerHTML = `<div class="two-col">
    <ul class="cart-list">${lines.map(({ product: p, qty }) => `
      <li>
        <a class="thumb" data-category="${p.category}" href="#/product?id=${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt=""></a>
        <div class="cart-info">
          <div><a href="#/product?id=${p.id}">${p.name}</a><p>${won(p.price)}</p></div>
          <button type="button" class="text-btn" data-remove="${p.id}" aria-label="${p.name} 삭제">삭제</button>
        </div>
        ${qtyBox(p.id, qty, stockOf(p), p.name)}
        <p class="line-sum">${won(p.price * qty)}</p>
      </li>`).join("")}</ul>
    <aside class="summary">
      <h2>합계</h2>
      <dl>
        <div><dt>상품 수량</dt><dd>${lines.reduce((s, l) => s + l.qty, 0)}개</dd></div>
        <div class="total"><dt>합계 금액</dt><dd>${won(total)}</dd></div>
      </dl>
      <a class="btn wide" href="#/checkout">주문하기</a>
      ${currentMember() ? "" : "<p>주문하려면 로그인이 필요해요. 담은 상품은 그대로 남아 있어요.</p>"}
    </aside>
  </div>`;
}

function renderCheckout() {
  const member = currentMember();
  if (fitCartToStock()) toast("재고에 맞춰 수량을 바꿨어요");
  const lines = cartLines();
  $("#checkoutForm").hidden = !lines.length;
  $("#checkoutEmpty").hidden = !!lines.length;
  if (!lines.length) {
    $("#checkoutEmpty").innerHTML = emptyBox("주문할 상품이 없어요.", "#/products", "상품 보러 가기");
    return;
  }
  const form = $("#checkoutForm");
  if (!form.elements.name.value) form.elements.name.value = member.name;
  form.elements.point.value = "0";
  showErrors(form, {});
  $("#pointBalance").textContent = `가진 포인트 ${pt(pointBalance(member.id))}`;
  $("#checkoutItems").innerHTML = lines.map(l => `<li><span>${l.product.name} ${l.qty}개</span><span>${won(l.product.price * l.qty)}</span></li>`).join("");
  renderCheckoutSum();
}
function readPoint() { // 쓸 포인트를 읽고 잘못되었으면 이유를 알려줍니다
  const text = $("#coPoint").value.replace(/,/g, "").trim() || "0";
  const balance = pointBalance(ownerId());
  const total = cartTotal(cartLines());
  const value = Number(text);
  if (!/^\d+$/.test(text)) return { value: 0, error: "포인트는 숫자로 적어 주세요." };
  if (value > balance) return { value: 0, error: `가진 포인트 ${pt(balance)}까지 쓸 수 있어요.` };
  if (value > total) return { value: 0, error: `상품 금액 ${won(total)}까지 쓸 수 있어요.` };
  return { value, error: "" };
}
function renderCheckoutSum() {
  const total = cartTotal(cartLines());
  const { value } = readPoint();
  const grade = gradeOf(totalSpent(ownerId()));
  $("#checkoutSum").innerHTML = `
    <div><dt>상품 금액</dt><dd>${won(total)}</dd></div>
    <div><dt>포인트 사용</dt><dd>${value ? "−" + pt(value) : pt(0)}</dd></div>
    <div><dt>적립 예정 (${grade.name} ${grade.rate}%)</dt><dd>${pt(earnPoint(total - value, grade))}</dd></div>
    <div class="total"><dt>결제 금액</dt><dd>${won(total - value)}</dd></div>`;
  $("#payButton").textContent = `${won(total - value)} 체험 결제하기`;
}

function renderOrder(params) {
  const order = load("orders").find(o => o.id === Number(params.get("id")) && o.memberId === ownerId());
  if (!order) {
    $("#orderBox").innerHTML = `<h1 tabindex="-1">주문을 찾을 수 없어요</h1>` + emptyBox("내 주문 내역에서 다시 확인해 주세요.", "#/mypage", "마이페이지 보기");
    return;
  }
  const items = load("orderItems").filter(i => i.orderId === order.id);
  $("#orderBox").innerHTML = `
    <h1 tabindex="-1">체험 주문을 마쳤어요</h1>
    <p class="lead">주문 번호는 ${order.id}번이에요. 체험 주문이라 결제와 배송은 이루어지지 않아요.</p>
    <div class="receipt">
      <h2>주문 내역</h2>
      <dl>
        ${items.map(i => `<div><dt>${esc(i.name)} ${i.qty}개</dt><dd>${won(i.price * i.qty)}</dd></div>`).join("")}
        <div><dt>포인트 사용</dt><dd>${order.usedPoint ? "−" : ""}${pt(order.usedPoint)}</dd></div>
        <div class="total"><dt>결제 금액</dt><dd>${won(order.paid)}</dd></div>
        <div><dt>적립 포인트 (${esc(order.gradeName)} ${order.rate}%)</dt><dd>${pt(order.earned)}</dd></div>
      </dl>
    </div>
    <div class="receipt">
      <h2>받는 분</h2>
      <p>${esc(order.receiverName)}</p><p>${esc(order.phone)}</p><p>${esc(order.address)}</p>
    </div>
    <div class="actions"><a class="btn" href="#/mypage">마이페이지 보기</a><a class="btn-line" href="#/products">상품 더 보기</a></div>`;
}

function renderMypage() {
  const member = currentMember();
  const spent = totalSpent(member.id);
  const grade = gradeOf(spent);
  const next = GRADES[GRADES.indexOf(grade) + 1];
  const orders = load("orders").filter(o => o.memberId === member.id).reverse();
  const items = load("orderItems");
  const points = load("points").filter(p => p.memberId === member.id).reverse();
  $("#myTitle").textContent = `${member.name}님의 마이페이지`;
  $("#myBox").innerHTML = `
    <div class="my-top">
      <div>
        <p>회원 등급</p><strong>${grade.name}</strong>
        <p>결제 금액의 ${grade.rate}% 적립, 누적 구매 ${won(spent)}</p>
        ${next ? `<progress max="${next.minSpent - grade.minSpent}" value="${spent - grade.minSpent}" aria-label="다음 등급까지"></progress>
        <p>${won(next.minSpent - spent)} 더 구매하면 ${next.name} 등급이에요</p>` : "<p>가장 높은 등급이에요</p>"}
      </div>
      <div><p>가진 포인트</p><strong class="pt">${pt(pointBalance(member.id))}</strong><p>${esc(member.email)}</p></div>
    </div>
    <div class="my-cols">
      <div><h2>주문 내역</h2>
        ${orders.length ? orders.map(o => `
          <article class="order-item">
            <header><h3><a href="#/order?id=${o.id}">주문 ${o.id}번</a></h3><span class="muted">${day(o.createdAt)}</span></header>
            ${items.filter(i => i.orderId === o.id).map(i => `<p>${esc(i.name)} ${i.qty}개</p>`).join("")}
            <p class="paid">${won(o.paid)} ${esc(o.status)}</p>
          </article>`).join("") : emptyBox("아직 주문이 없어요.", "#/products", "상품 보러 가기")}
      </div>
      <div><h2>포인트 내역</h2>
        <ul class="point-list">${points.map(p => `
          <li><span>${esc(p.memo)}<small>${day(p.createdAt)}</small></span>
          <b class="${p.amount < 0 ? "minus" : ""}">${p.amount < 0 ? "−" : "+"}${pt(Math.abs(p.amount))}</b></li>`).join("")}</ul>
      </div>
    </div>`;
}


/* =========================================================
   6. 화면 이동 : 주소의 # 뒤를 보고 알맞은 화면을 보여줍니다
   ========================================================= */
const AFTER_LOGIN = ["checkout", "mypage"]; // 로그인 뒤 돌아갈 수 있는 화면
let firstOpen = true;
let nowView = "";

function parseHash() {
  const [path, query] = location.hash.replace(/^#\/?/, "").split("?");
  return { path: path || "home", params: new URLSearchParams(query || "") };
}
function go(hash) { // 같은 주소면 다시 그리기만 합니다
  if (location.hash === hash) render(); else location.hash = hash;
}

function render() {
  if (location.hash === "#main") return; // 본문으로 건너뛰기
  let { path, params } = parseHash();
  const member = currentMember();
  const scrollTarget = path === "length" || path === "grades" ? path : "";
  let view = scrollTarget ? "home" : path;
  if (!document.querySelector(`[data-view="${CSS.escape(view)}"]`)) view = "home";

  if (!member && AFTER_LOGIN.includes(view)) return location.replace("#/login?next=" + view);
  if (!member && view === "order") return location.replace("#/login?next=mypage");
  if (member && (view === "login" || view === "join")) return location.replace("#/mypage");

  let title = "";
  if (view === "home") renderHome();
  if (view === "products") { renderProducts(params); title = $("#listTitle").textContent; }
  if (view === "product") { detailQty = 1; title = renderDetail(params); }
  if (view === "cart") { renderCart(); title = "장바구니"; }
  if (view === "checkout") { renderCheckout(); title = "체험 결제"; }
  if (view === "order") { renderOrder(params); title = "주문 내역"; }
  if (view === "mypage") { renderMypage(); title = "마이페이지"; }
  if (view === "login" || view === "join") {
    title = view === "login" ? "로그인" : "회원가입";
    const next = params.get("next") ? "?next=" + encodeURIComponent(params.get("next")) : "";
    $("#toJoin").href = "#/join" + next;
    $("#toLogin").href = "#/login" + next;
    $("#joinButton").textContent = `가입하고 ${pt(JOIN_POINT)} 받기`;
    showErrors($("#loginForm"), {});
    showErrors($("#joinForm"), {});
  }

  document.querySelectorAll("[data-view]").forEach(s => { s.hidden = s.dataset.view !== view; });
  renderNav(path, params.get("category"));
  $("#searchInput").value = view === "products" ? params.get("q") || "" : "";
  document.title = title ? `${title} | 나뭇가지` : "나뭇가지";
  renderHeader();
  if (view === "home") startSlider(); else stopSlider();

  if (scrollTarget) $("#" + scrollTarget).scrollIntoView();
  else if (!(view === "products" && nowView === "products")) window.scrollTo(0, 0);
  if (!firstOpen && nowView !== view && !scrollTarget) {
    const heading = document.querySelector(`[data-view="${view}"] h1`);
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }
  firstOpen = false;
  nowView = view;
}

function afterLogin() {
  const next = parseHash().params.get("next");
  location.replace("#/" + (AFTER_LOGIN.includes(next) ? next : "mypage"));
}


/* =========================================================
   7. 슬라이드 : 4장이 6초마다 교차
   ========================================================= */
const slides = [...document.querySelectorAll(".slide")];
let slideNow = 0, slideTimer = null, slidePaused = false;

function showSlide(index) {
  slideNow = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("is-on", i === slideNow));
  document.querySelectorAll("#slideDots button").forEach((b, i) => {
    if (i === slideNow) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
  });
}
function stopSlider() { clearInterval(slideTimer); slideTimer = null; }
function startSlider() {
  stopSlider();
  if (!slidePaused) slideTimer = setInterval(() => showSlide(slideNow + 1), SLIDE_MS);
}
$("#slideDots").innerHTML = slides.map((_, i) => `<button type="button" data-slide="${i}" aria-label="${i + 1}번째 사진"></button>`).join("");
$("#slideDots").addEventListener("click", e => {
  const button = e.target.closest("[data-slide]");
  if (button) { showSlide(Number(button.dataset.slide)); startSlider(); }
});
$("#slideToggle").addEventListener("click", e => {
  slidePaused = !slidePaused;
  e.target.textContent = slidePaused ? "재생" : "멈춤";
  startSlider();
});
showSlide(0);


/* =========================================================
   8. 누르고 입력할 때의 동작
   ========================================================= */
$("#searchForm").addEventListener("submit", e => {
  e.preventDefault();
  const q = $("#searchInput").value.trim();
  go("#/products" + (q ? "?" + new URLSearchParams({ q }) : ""));
});
$("#sortSelect").addEventListener("change", e => { sortBy = e.target.value; renderProducts(parseHash().params); });

function addToCart(product, qty) {
  const before = cartQty(product.id);
  setCartQty(product.id, before + qty);
  const added = cartQty(product.id) - before;
  renderHeader();
  if (added === 0) toast("남은 재고를 이미 모두 담았어요");
  else if (added < qty) toast(`남은 재고 ${added}개만 담았어요`);
  else toast(`${product.name} ${qty}개를 담았어요`);
}
["#homeGrid", "#productGrid"].forEach(grid => $(grid).addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if (button) addToCart(findProduct(button.dataset.add), 1);
}));
// 수량 버튼은 다시 그려지므로, 누르던 자리에 초점을 돌려줍니다
function refocusQty(box, id, step) {
  const same = box.querySelector(`[data-id="${id}"][data-qty="${step}"]`);
  const other = box.querySelector(`[data-id="${id}"][data-qty="${-step}"]`);
  const target = same && !same.disabled ? same : other;
  if (target) target.focus();
}
$("#productDetail").addEventListener("click", e => {
  const step = e.target.closest("[data-qty]");
  if (step) {
    const p = findProduct(step.dataset.id);
    detailQty += Number(step.dataset.qty);
    renderDetailQty(p, stockOf(p));
    refocusQty($("#detailQtyBox"), p.id, Number(step.dataset.qty));
  }
  const add = e.target.closest("#detailAdd");
  if (add) addToCart(findProduct(add.dataset.id), detailQty);
});
$("#cartBox").addEventListener("click", e => {
  const step = e.target.closest("[data-qty]");
  const remove = e.target.closest("[data-remove]");
  if (step) {
    const id = Number(step.dataset.id);
    setCartQty(id, cartQty(id) + Number(step.dataset.qty));
    renderCart();
    refocusQty($("#cartBox"), id, Number(step.dataset.qty));
  }
  if (remove) {
    const p = findProduct(remove.dataset.remove);
    setCartQty(p.id, 0);
    renderCart();
    toast(`${p.name} 상품을 뺐어요`);
    $('[data-view="cart"] h1').tabIndex = -1;
    $('[data-view="cart"] h1').focus({ preventScroll: true });
  }
});

// 다시 적기 시작하면 그 칸의 안내를 지웁니다
document.querySelectorAll("#joinForm, #loginForm, #checkoutForm").forEach(form => {
  form.addEventListener("input", e => {
    [e.target.name, "form"].forEach(key => {
      const p = form.querySelector(`[data-error="${key}"]`);
      if (p && key !== "point") p.textContent = "";
    });
    if (e.target.name !== "point") e.target.setAttribute("aria-invalid", "false");
  });
});

$("#joinForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  const errors = {};
  if (!name) errors.name = "이름을 적어 주세요.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "이메일을 name@example.com 처럼 적어 주세요.";
  else if (load("members").some(m => m.email === email)) errors.email = "이미 가입한 이메일이에요. 로그인해 주세요.";
  if (password.length < 8) errors.password = "비밀번호를 8자 이상 적어 주세요.";
  if (!errors.password && password !== form.elements.password2.value) errors.password2 = "위에 적은 비밀번호와 달라요.";
  if (!showErrors(form, errors)) return;
  const member = insert("members", { name, email, passwordCode: scramble(email + "|" + password), createdAt: new Date().toISOString() });
  addPoint(member.id, JOIN_POINT, "가입 축하 포인트");
  login(member);
  form.reset();
  toast(`${pt(JOIN_POINT)}를 받았어요. 반가워요, ${member.name}님`);
  afterLogin();
});

$("#loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  const email = form.elements.email.value.trim().toLowerCase();
  const code = scramble(email + "|" + form.elements.password.value);
  const member = load("members").find(m => m.email === email && m.passwordCode === code);
  if (!member) return showErrors(form, { form: "이메일 또는 비밀번호가 맞지 않아요. 다시 확인해 주세요." });
  login(member);
  form.reset();
  toast(`반가워요, ${member.name}님`);
  afterLogin();
});
document.querySelectorAll("[data-logout]").forEach(button => button.addEventListener("click", () => {
  logout();
  $("#checkoutForm").reset(); // 다음 사람에게 주소가 보이지 않게 비웁니다
  toast("로그아웃했어요");
  go("#/");
}));

$("#coPoint").addEventListener("input", () => {
  const { error } = readPoint();
  $('#checkoutForm [data-error="point"]').textContent = error;
  $("#coPoint").setAttribute("aria-invalid", error ? "true" : "false");
  renderCheckoutSum();
});
$("#useAllPoint").addEventListener("click", () => {
  $("#coPoint").value = Math.min(pointBalance(ownerId()), cartTotal(cartLines()));
  $("#coPoint").dispatchEvent(new Event("input"));
});
$("#checkoutForm").addEventListener("submit", e => {
  e.preventDefault();
  const member = currentMember();
  if (!member || !cartLines().length || fitCartToStock()) return render(); // 다른 창에서 상태가 바뀐 경우
  const form = e.target;
  const receiver = {
    name: form.elements.name.value.trim(),
    phone: form.elements.phone.value.trim(),
    address: form.elements.address.value.trim()
  };
  const point = readPoint();
  const errors = {};
  if (!receiver.name) errors.name = "받는 분 이름을 적어 주세요.";
  if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(receiver.phone)) errors.phone = "연락처를 010-0000-0000 처럼 적어 주세요.";
  if (!receiver.address) errors.address = "주소를 적어 주세요.";
  if (point.error) errors.point = point.error;
  if (!showErrors(form, errors)) return;

  const before = gradeOf(totalSpent(member.id));
  const order = placeOrder(member, receiver, point.value);
  const after = gradeOf(totalSpent(member.id));
  form.reset();
  if (after !== before) toast(`${after.name} 등급이 되었어요. 다음 주문부터 ${after.rate}% 적립돼요`);
  location.replace("#/order?id=" + order.id);
});

window.addEventListener("hashchange", render);
window.addEventListener("storage", renderHeader); // 다른 창에서 담은 수량도 맞춥니다
render();
