/* =========================================================
   Taste Of Mumbai — Bombay Street Cafe
   Interactive Menu, Jain Filter, Cart Drawer & Ticket Engine
   ========================================================= */

const CAFE_CONFIG = {
  name: "Taste Of Mumbai — Bombay Street Cafe",
  address: "Shop 13, Safal Pegasus, Prahlad Nagar, Ahmedabad",
  phoneDisplay: "+91 79 4030 7799",
  // Replace with the cafe's verified WhatsApp Business mobile number (with country code, no '+')
  whatsappNumber: "917940307799",
  liveMenuUrl: "https://abdulahad-mansuri.github.io/Bombay-Street-Cafe-tm/",
};

const CATEGORIES = [
  "All",
  "Vada Pav",
  "Pav Bhaji & Misal",
  "Coal-Sigri Dosas",
  "Tawa Pulao",
  "Frankies & Snacks",
  "Sandwiches & Pizzas",
];

const MENU_ITEMS = [
  // Vada Pav
  {
    id: "vp-mithibai",
    name: "Mithibai Vada Pav",
    category: "Vada Pav",
    price: 110,
    desc: "Iconic Mumbai-style crispy batata vada stuffed in buttered ladi pav with dry garlic chutney & fried green chili.",
    image: "assets/vada-pav.jpg",
    jain: true,
    bestseller: true,
    spice: "Medium",
  },
  {
    id: "vp-butter-toast",
    name: "Butter Toasted Vada Pav",
    category: "Vada Pav",
    price: 120,
    desc: "Soft pav generously butter-toasted on the iron tawa with spicy chutney and crispy vada.",
    image: "assets/vada-pav.jpg",
    jain: true,
    bestseller: false,
    spice: "Mild",
  },
  {
    id: "vp-schezwan",
    name: "Butter Schezwan Vada Pav",
    category: "Vada Pav",
    price: 130,
    desc: "Fiery house Schezwan drizzle meets butter-toasted ladi pav and golden spiced vada.",
    image: "assets/vada-pav.jpg",
    jain: true,
    bestseller: false,
    spice: "Spicy",
  },
  {
    id: "vp-cheese-toast",
    name: "Cheese Butter Toasted Vada Pav",
    category: "Vada Pav",
    price: 145,
    desc: "Overloaded with melted grated cheese inside crisp butter-toasted pav — college crowd favourite.",
    image: "assets/vada-pav.jpg",
    jain: true,
    bestseller: true,
    spice: "Mild",
  },

  // Pav Bhaji & Misal
  {
    id: "pb-butter",
    name: "Bombay Butter Pav Bhaji",
    category: "Pav Bhaji & Misal",
    price: 185,
    desc: "Slow-simmered buttery street-style bhaji served with 2 soft butter-toasted pav, onion & lemon.",
    image: "assets/pav-bhaji.jpg",
    jain: false,
    bestseller: true,
    spice: "Medium",
  },
  {
    id: "pb-khada",
    name: "Bombay Butter Khada Pav Bhaji",
    category: "Pav Bhaji & Misal",
    price: 195,
    desc: "Chunky whole-vegetable 'khada' bhaji finished in sizzling butter with signature Bombay masala.",
    image: "assets/pav-bhaji.jpg",
    jain: false,
    bestseller: true,
    spice: "Medium",
  },
  {
    id: "pb-cheese-khada",
    name: "Butter & Cheese Khada Pav Bhaji",
    category: "Pav Bhaji & Misal",
    price: 225,
    desc: "Our chunky Khada Pav Bhaji crowned with a generous mountain of melted cheese and warm butter.",
    image: "assets/pav-bhaji.jpg",
    jain: false,
    bestseller: false,
    spice: "Medium",
  },
  {
    id: "pb-palak",
    name: "Palak Pav Bhaji",
    category: "Pav Bhaji & Misal",
    price: 205,
    desc: "Velvety spinach-infused Mumbai bhaji balanced with aromatic spices and butter-toasted pav.",
    image: "assets/pav-bhaji.jpg",
    jain: false,
    bestseller: false,
    spice: "Mild",
  },
  {
    id: "pb-masala-pav",
    name: "Cheese Masala Pav",
    category: "Pav Bhaji & Misal",
    price: 150,
    desc: "Pav slit and sautéed on the bhaji tawa with spicy masala, coriander, and gooey cheese.",
    image: "assets/pav-bhaji.jpg",
    jain: true,
    bestseller: false,
    spice: "Spicy",
  },
  {
    id: "pb-misal",
    name: "Bombay Misal Pav",
    category: "Pav Bhaji & Misal",
    price: 165,
    desc: "Tangy spiced Maharashtrian sprout gravy topped with crunchy farsan, onion, lime & 2 soft pav.",
    image: "assets/pav-bhaji.jpg",
    jain: false,
    bestseller: true,
    spice: "Spicy",
  },

  // Coal-Sigri Dosas
  {
    id: "ds-jini",
    name: "Butter & Cheese Jini Dosa",
    category: "Coal-Sigri Dosas",
    price: 230,
    desc: "Crisp coal-sigri dosa rolled into swirls stuffed with tangy masala veggies & loaded melted cheese.",
    image: "assets/jini-dosa.jpg",
    jain: true,
    bestseller: true,
    spice: "Medium",
  },
  {
    id: "ds-khakhra",
    name: "Khakhra Dosa",
    category: "Coal-Sigri Dosas",
    price: 195,
    desc: "Ultra-crisp roasted Ahmedabad × Mumbai fusion dosa layered with butter and house spice blend.",
    image: "assets/jini-dosa.jpg",
    jain: true,
    bestseller: false,
    spice: "Mild",
  },
  {
    id: "ds-manchurian",
    name: "Manchurian Dosa",
    category: "Coal-Sigri Dosas",
    price: 240,
    desc: "Street-style Indo-Chinese vegetable manchurian tossed in smoky sauces over crisp dosa.",
    image: "assets/jini-dosa.jpg",
    jain: false,
    bestseller: false,
    spice: "Spicy",
  },
  {
    id: "ds-maggi",
    name: "Cheesy Maggi Dosa",
    category: "Coal-Sigri Dosas",
    price: 220,
    desc: "Playful Khau Galli hit — buttery masala noodles folded inside a sizzling golden crepe.",
    image: "assets/jini-dosa.jpg",
    jain: false,
    bestseller: false,
    spice: "Medium",
  },
  {
    id: "ds-chocolate",
    name: "Chocolate Dosa",
    category: "Coal-Sigri Dosas",
    price: 185,
    desc: "Sweet crispy dosa glazed generously with rich melted chocolate — instant kids' favourite.",
    image: "assets/jini-dosa.jpg",
    jain: true,
    bestseller: false,
    spice: "Sweet",
  },

  // Tawa Pulao
  {
    id: "tp-classic",
    name: "Butter Tawa Pulao",
    category: "Tawa Pulao",
    price: 210,
    desc: "Fragrant long-grain rice tossed live on the pav bhaji tawa with veggies, butter & raita.",
    image: "assets/tawa-pulao.jpg",
    jain: true,
    bestseller: false,
    spice: "Medium",
  },
  {
    id: "tp-paneer",
    name: "Butter Paneer Tawa Pulao",
    category: "Tawa Pulao",
    price: 245,
    desc: "Our richest tawa rice loaded with golden seared paneer cubes, green peas & Bombay spices.",
    image: "assets/tawa-pulao.jpg",
    jain: true,
    bestseller: true,
    spice: "Medium",
  },
  {
    id: "tp-masala",
    name: "Butter Masala Tawa Pulao",
    category: "Tawa Pulao",
    price: 220,
    desc: "Extra zesty Mumbai street-style masala pulao finished with fresh coriander & lime.",
    image: "assets/tawa-pulao.jpg",
    jain: false,
    bestseller: false,
    spice: "Spicy",
  },
  {
    id: "tp-bhaji",
    name: "Butter Bhaji Tawa Pulao",
    category: "Tawa Pulao",
    price: 235,
    desc: "A hearty marriage of signature Bombay bhaji and buttery tawa rice in every spoonful.",
    image: "assets/tawa-pulao.jpg",
    jain: false,
    bestseller: false,
    spice: "Medium",
  },

  // Frankies & Snacks
  {
    id: "fr-paneer-chilli",
    name: "Bombay Paneer Chilli Frankie",
    category: "Frankies & Snacks",
    price: 140,
    desc: "Flaky tawa paratha rolled with saucy paneer chilli, crunchy veggies & tangy frankie masala.",
    image: "assets/frankie-sandwich.jpg",
    jain: false,
    bestseller: true,
    spice: "Spicy",
  },
  {
    id: "fr-veg-classic",
    name: "Classic Veg Bombay Frankie",
    category: "Frankies & Snacks",
    price: 115,
    desc: "Nostalgic Mumbai street roll packed with spiced potato tikka, green chutney & masala.",
    image: "assets/frankie-sandwich.jpg",
    jain: true,
    bestseller: false,
    spice: "Medium",
  },
  {
    id: "fr-cheese-fries",
    name: "Cheese Masala Fries",
    category: "Frankies & Snacks",
    price: 125,
    desc: "Crisp golden fries dusted in tangy chatpata masala and drenched in warm melted cheese.",
    image: "assets/frankie-sandwich.jpg",
    jain: false,
    bestseller: true,
    spice: "Medium",
  },

  // Sandwiches & Pizzas
  {
    id: "sw-jumbo",
    name: "Bombay Jumbo Grilled Sandwich",
    category: "Sandwiches & Pizzas",
    price: 195,
    desc: "Iconic 3-layer grilled toast stuffed with spiced veggies, green chutney, butter & cheese.",
    image: "assets/frankie-sandwich.jpg",
    jain: true,
    bestseller: true,
    spice: "Medium",
  },
  {
    id: "sw-veg-toast",
    name: "Veg Toast Sandwich",
    category: "Sandwiches & Pizzas",
    price: 135,
    desc: "Classic hand-toasted street sandwich layered with cucumber, tomato, beetroot & mint chutney.",
    image: "assets/frankie-sandwich.jpg",
    jain: true,
    bestseller: false,
    spice: "Mild",
  },
  {
    id: "sw-bombay-pizza",
    name: "Bombay Street-Style Pizza",
    category: "Sandwiches & Pizzas",
    price: 215,
    desc: "Loaded desi-style crust topped with spicy red sauce, peppers, onion & abundant grated cheese.",
    image: "assets/frankie-sandwich.jpg",
    jain: true,
    bestseller: false,
    spice: "Medium",
  },
];

const COMBOS = [
  {
    id: "combo-solo",
    badge: "Solo Craving",
    title: "Mithibai Street Fix",
    desc: "1 Mithibai Vada Pav + 1 Cheese Masala Fries + 1 Extra Spicy Chutney Dip",
    price: 219,
    mrp: 255,
    featured: false,
  },
  {
    id: "combo-couple",
    badge: "Most Popular",
    title: "Chowpatty Couple Feast",
    desc: "1 Bombay Butter Pav Bhaji + 1 Butter & Cheese Jini Dosa + 1 Mithibai Vada Pav",
    price: 469,
    mrp: 525,
    featured: true,
  },
  {
    id: "combo-group",
    badge: "Share for 3–4",
    title: "Office Tawa Party Box",
    desc: "1 Khada Pav Bhaji + 1 Butter Paneer Tawa Pulao + 1 Bombay Jumbo Sandwich + 2 Paneer Chilli Frankies",
    price: 829,
    mrp: 915,
    featured: false,
  },
];

const HERO_QUICK_COMBO = {
  id: "hero-bhaji-vada-combo",
  name: "Butter Pav Bhaji + Mithibai Vada Pav Combo",
  price: 299,
};

// State
const state = {
  activeCategory: "All",
  search: "",
  jainOnly: false,
  bestsellersOnly: false,
  orderMode: "Takeaway",
  cart: loadCart(),
};

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("tom_cart_v1") || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem("tom_cart_v1", JSON.stringify(state.cart));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

// Lookup helper for menu items, combos, and hero bundle
function findCatalogItem(id) {
  const dish = MENU_ITEMS.find((m) => m.id === id);
  if (dish) return { id: dish.id, name: dish.name, price: dish.price };
  const combo = COMBOS.find((c) => c.id === id);
  if (combo) return { id: combo.id, name: combo.title, price: combo.price };
  if (id === HERO_QUICK_COMBO.id) return { ...HERO_QUICK_COMBO };
  return null;
}

// DOM References
const categoryTabsEl = document.getElementById("categoryTabs");
const menuGridEl = document.getElementById("menuGrid");
const menuResultCountEl = document.getElementById("menuResultCount");
const menuSearchEl = document.getElementById("menuSearch");
const jainFilterBtn = document.getElementById("jainFilterBtn");
const bestsellerFilterBtn = document.getElementById("bestsellerFilterBtn");
const combosGridEl = document.getElementById("combosGrid");

const headerCartCountEl = document.getElementById("headerCartCount");
const mobileCartBarEl = document.getElementById("mobileCartBar");
const mobileBarCountEl = document.getElementById("mobileBarCount");
const mobileBarTotalEl = document.getElementById("mobileBarTotal");

const cartDrawerEl = document.getElementById("cartDrawer");
const cartBackdropEl = document.getElementById("cartBackdrop");
const cartEmptyEl = document.getElementById("cartEmpty");
const cartItemsListEl = document.getElementById("cartItemsList");
const cartCheckoutSectionEl = document.getElementById("cartCheckoutSection");
const cartFooterEl = document.getElementById("cartFooter");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartSavingsEl = document.getElementById("cartSavings");
const cartTotalEl = document.getElementById("cartTotal");

const ticketModalEl = document.getElementById("ticketModal");
const ticketPreviewEl = document.getElementById("ticketPreview");
const waLaunchLinkEl = document.getElementById("waLaunchLink");
const toastEl = document.getElementById("toast");

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

// Escape HTML for safe template rendering
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Render Category Tabs
function renderCategories() {
  categoryTabsEl.innerHTML = CATEGORIES.map((cat) => {
    const active = cat === state.activeCategory ? "active" : "";
    return `<button class="cat-tab ${active}" role="tab" aria-selected="${cat === state.activeCategory}" data-cat="${escapeHtml(cat)}" type="button">${escapeHtml(cat)}</button>`;
  }).join("");
}

// Filter Menu Items
function getFilteredMenu() {
  const q = state.search.trim().toLowerCase();
  return MENU_ITEMS.filter((item) => {
    if (state.activeCategory !== "All" && item.category !== state.activeCategory) return false;
    if (state.jainOnly && !item.jain) return false;
    if (state.bestsellersOnly && !item.bestseller) return false;
    if (q) {
      const hay = `${item.name} ${item.desc} ${item.category} ${item.jain ? "jain" : ""}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });
}

// Render Menu Cards
function renderMenu() {
  const items = getFilteredMenu();
  menuResultCountEl.textContent = `Showing ${items.length} of ${MENU_ITEMS.length} dishes${state.jainOnly ? " • Jain-Friendly" : ""}${state.bestsellersOnly ? " • Bestsellers" : ""}`;

  if (!items.length) {
    menuGridEl.innerHTML = `
      <div class="menu-empty">
        <strong>No dishes match your filter.</strong>
        <p>Try clearing the search box or switching back to "All" categories.</p>
      </div>
    `;
    return;
  }

  menuGridEl.innerHTML = items.map((item) => {
    const qty = state.cart[item.id] || 0;
    const actionHtml = qty > 0
      ? `<div class="qty-stepper" aria-label="Quantity for ${escapeHtml(item.name)}">
           <button type="button" data-dec="${item.id}" aria-label="Decrease quantity">−</button>
           <span>${qty}</span>
           <button type="button" data-inc="${item.id}" aria-label="Increase quantity">+</button>
         </div>`
      : `<button type="button" class="add-btn" data-add="${item.id}">+ Add</button>`;

    return `
      <article class="dish-card">
        <div class="dish-thumb">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" />
          ${item.bestseller ? `<span class="dish-tag-top">Bestseller</span>` : ""}
        </div>
        <div class="dish-body">
          <div>
            <div class="dish-meta-row">
              <span class="veg-symbol" title="Pure Veg" aria-hidden="true"><span></span></span>
              ${item.jain ? `<span class="jain-badge">Jain Opt.</span>` : ""}
              <span class="spice-badge">${escapeHtml(item.spice)}</span>
            </div>
            <h3>${escapeHtml(item.name)}</h3>
            <p class="dish-desc">${escapeHtml(item.desc)}</p>
          </div>
          <div class="dish-foot">
            <span class="dish-price">₹${item.price}</span>
            ${actionHtml}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Render Value Combos
function renderCombos() {
  combosGridEl.innerHTML = COMBOS.map((combo) => `
    <article class="combo-card ${combo.featured ? "featured" : ""}">
      <div>
        <span class="combo-pill">${escapeHtml(combo.badge)}</span>
        <h3>${escapeHtml(combo.title)}</h3>
        <p>${escapeHtml(combo.desc)}</p>
      </div>
      <div class="combo-foot">
        <div class="combo-pricing">
          <strong>₹${combo.price}</strong>
          <del>₹${combo.mrp}</del>
        </div>
        <button class="btn ${combo.featured ? "btn-primary" : "btn-secondary"} btn-sm" type="button" data-add="${combo.id}">
          + Add Combo
        </button>
      </div>
    </article>
  `).join("");
}

// Cart Totals
function getCartEntries() {
  return Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = findCatalogItem(id);
      return item ? { ...item, qty, lineTotal: item.price * qty } : null;
    })
    .filter(Boolean);
}

// Update Cart UI Everywhere
function renderCart() {
  const entries = getCartEntries();
  const totalQty = entries.reduce((sum, e) => sum + e.qty, 0);
  const subtotal = entries.reduce((sum, e) => sum + e.lineTotal, 0);
  const savings = Math.round(subtotal * 0.15);

  headerCartCountEl.textContent = String(totalQty);

  if (totalQty > 0) {
    mobileCartBarEl.hidden = false;
    mobileBarCountEl.textContent = `${totalQty} item${totalQty > 1 ? "s" : ""}`;
    mobileBarTotalEl.textContent = `₹${subtotal}`;
  } else {
    mobileCartBarEl.hidden = true;
  }

  const isEmpty = entries.length === 0;
  cartEmptyEl.hidden = !isEmpty;
  cartCheckoutSectionEl.hidden = isEmpty;
  cartFooterEl.hidden = isEmpty;

  cartItemsListEl.innerHTML = entries.map((e) => `
    <li class="cart-item">
      <div>
        <strong>${escapeHtml(e.name)}</strong>
        <span>₹${e.price} × ${e.qty} = ₹${e.lineTotal}</span>
      </div>
      <div class="qty-stepper">
        <button type="button" data-dec="${e.id}" aria-label="Remove one">−</button>
        <span>${e.qty}</span>
        <button type="button" data-inc="${e.id}" aria-label="Add one">+</button>
      </div>
    </li>
  `).join("");

  cartSubtotalEl.textContent = `₹${subtotal}`;
  cartSavingsEl.textContent = `−₹${savings}`;
  cartTotalEl.textContent = `₹${subtotal}`;
}

function updateQty(id, delta) {
  const next = Math.max(0, (state.cart[id] || 0) + delta);
  if (next === 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
  }
  saveCart();
  renderMenu();
  renderCart();
}

function openCart() {
  cartBackdropEl.hidden = false;
  cartDrawerEl.classList.add("open");
  cartDrawerEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartBackdropEl.hidden = true;
  cartDrawerEl.classList.remove("open");
  cartDrawerEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openTicketModal(text) {
  ticketPreviewEl.textContent = text;
  const encoded = encodeURIComponent(text);
  waLaunchLinkEl.href = `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encoded}`;
  ticketModalEl.hidden = false;
}

function closeTicketModal() {
  ticketModalEl.hidden = true;
}

// QR Modal
const qrModalEl = document.getElementById("qrModal");
const qrImageEl = document.getElementById("qrImage");
const qrUrlTextEl = document.getElementById("qrUrlText");

function openQrModal() {
  const url = CAFE_CONFIG.liveMenuUrl;
  qrUrlTextEl.textContent = url;
  qrImageEl.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&color=1c1510&bgcolor=ffffff&data=${encodeURIComponent(url)}`;
  qrModalEl.hidden = false;
}

function closeQrModal() {
  qrModalEl.hidden = true;
}

// Build Order Ticket Text
function buildOrderTicket() {
  const entries = getCartEntries();
  if (!entries.length) return null;

  const name = document.getElementById("custName").value.trim() || "Guest";
  const phone = document.getElementById("custPhone").value.trim() || "Not provided";
  const location = document.getElementById("custLocation").value.trim() || "—";
  const notes = document.getElementById("custNotes").value.trim();
  const makeJain = document.getElementById("wholeOrderJain").checked;

  const subtotal = entries.reduce((sum, e) => sum + e.lineTotal, 0);
  const lines = entries.map((e) => `• ${e.qty} × ${e.name} — ₹${e.lineTotal}`);

  return [
    `NEW DIRECT ORDER — ${CAFE_CONFIG.name}`,
    `Mode: ${state.orderMode}`,
    `Customer: ${name} (${phone})`,
    `Location/Table/Time: ${location}`,
    makeJain ? "Preference: JAIN PREPARATION REQUESTED" : "Preference: Regular Pure Veg",
    "",
    "Items:",
    ...lines,
    "",
    `Estimated Total: ₹${subtotal}`,
    notes ? `Kitchen Notes: ${notes}` : null,
    "",
    `Venue: ${CAFE_CONFIG.address}`,
  ].filter((line) => line !== null).join("\n");
}

// Event Delegation for Menu, Combos, and Cart Buttons
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    const id = addBtn.dataset.add;
    const item = findCatalogItem(id);
    if (!item) return;
    updateQty(id, 1);
    showToast(`Added ${item.name} to bag`);
    return;
  }

  const incBtn = e.target.closest("[data-inc]");
  if (incBtn) {
    updateQty(incBtn.dataset.inc, 1);
    return;
  }

  const decBtn = e.target.closest("[data-dec]");
  if (decBtn) {
    updateQty(decBtn.dataset.dec, -1);
    return;
  }

  const catBtn = e.target.closest("[data-cat]");
  if (catBtn) {
    state.activeCategory = catBtn.dataset.cat;
    renderCategories();
    renderMenu();
    return;
  }

  const modeBtn = e.target.closest("[data-mode]");
  if (modeBtn) {
    state.orderMode = modeBtn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === modeBtn));
    const locInput = document.getElementById("custLocation");
    if (state.orderMode === "Dine-In") locInput.placeholder = "Table number (e.g. Table 4)";
    else if (state.orderMode === "Delivery") locInput.placeholder = "Full Prahlad Nagar / Satellite address";
    else locInput.placeholder = "Preferred pickup time (e.g. 7:15 PM)";
  }
});

// Controls
menuSearchEl.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderMenu();
});

jainFilterBtn.addEventListener("click", () => {
  state.jainOnly = !state.jainOnly;
  jainFilterBtn.classList.toggle("active", state.jainOnly);
  jainFilterBtn.setAttribute("aria-pressed", String(state.jainOnly));
  renderMenu();
});

bestsellerFilterBtn.addEventListener("click", () => {
  state.bestsellersOnly = !state.bestsellersOnly;
  bestsellerFilterBtn.classList.toggle("active", state.bestsellersOnly);
  bestsellerFilterBtn.setAttribute("aria-pressed", String(state.bestsellersOnly));
  renderMenu();
});

// Hero Quick Combo
document.getElementById("heroQuickComboBtn").addEventListener("click", () => {
  updateQty(HERO_QUICK_COMBO.id, 1);
  showToast("Added Pav Bhaji + Vada Pav Combo!");
  openCart();
});

// Cart Open/Close
document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("mobileBarOpenBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartBackdropEl.addEventListener("click", closeCart);
document.getElementById("browseFromCartBtn").addEventListener("click", () => {
  closeCart();
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("clearCartBtn").addEventListener("click", () => {
  state.cart = {};
  saveCart();
  renderMenu();
  renderCart();
  showToast("Bag cleared");
});

// Checkout Ticket
document.getElementById("placeOrderBtn").addEventListener("click", () => {
  const nameInput = document.getElementById("custName");
  const phoneInput = document.getElementById("custPhone");
  if (!nameInput.value.trim() || !phoneInput.value.trim()) {
    showToast("Please enter your name and mobile number");
    if (!nameInput.value.trim()) nameInput.focus();
    else phoneInput.focus();
    return;
  }
  const ticket = buildOrderTicket();
  if (!ticket) return;
  closeCart();
  openTicketModal(ticket);
});

// Booking Form
document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("bookName").value.trim();
  const phone = document.getElementById("bookPhone").value.trim();
  const guests = document.getElementById("bookGuests").value;
  const time = document.getElementById("bookTime").value.trim() || "Flexible";
  const notes = document.getElementById("bookNotes").value.trim() || "None";

  if (!name || !phone) {
    showToast("Please fill in your name and mobile number");
    return;
  }

  const msg = [
    `TABLE / BULK ENQUIRY — ${CAFE_CONFIG.name}`,
    `Name: ${name}`,
    `Mobile: ${phone}`,
    `Group Size: ${guests}`,
    `Preferred Time: ${time}`,
    `Food Notes: ${notes}`,
    `Location: ${CAFE_CONFIG.address}`,
  ].join("\n");

  openTicketModal(msg);
  e.target.reset();
});

// Modal Controls
document.getElementById("closeTicketBtn").addEventListener("click", closeTicketModal);
ticketModalEl.addEventListener("click", (e) => {
  if (e.target === ticketModalEl) closeTicketModal();
});

document.getElementById("copyTicketBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(ticketPreviewEl.textContent);
    showToast("Ticket copied to clipboard!");
  } catch {
    showToast("Select and copy the ticket manually");
  }
});

document.getElementById("openQrBtn").addEventListener("click", openQrModal);
document.getElementById("mobileQrBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.remove("open");
  openQrModal();
});
document.getElementById("closeQrBtn").addEventListener("click", closeQrModal);
document.getElementById("doneQrBtn").addEventListener("click", closeQrModal);
document.getElementById("printQrBtn").addEventListener("click", () => window.print());
qrModalEl.addEventListener("click", (e) => {
  if (e.target === qrModalEl) closeQrModal();
});

// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinksEl = document.getElementById("navLinks");
mobileMenuBtn.addEventListener("click", () => {
  const open = navLinksEl.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(open));
});
navLinksEl.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    navLinksEl.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Escape key closes overlays
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCart();
    closeTicketModal();
    closeQrModal();
  }
});

// Boot
document.getElementById("year").textContent = new Date().getFullYear();
renderCategories();
renderMenu();
renderCombos();
renderCart();
