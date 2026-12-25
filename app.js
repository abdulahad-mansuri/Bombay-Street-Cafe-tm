/* =========================================================
   Taste Of Mumbai — Bombay Street Cafe (Multi-Page Engine)
   Shared Header, Mobile Bottom Nav, Persistent Cart, Menu, Combos & Booking
   ========================================================= */

const CAFE_CONFIG = {
  name: "Taste Of Mumbai — Bombay Street Cafe",
  address: "Shop 13, Safal Pegasus, Prahlad Nagar, Ahmedabad",
  phoneDisplay: "+91 79 4030 7799",
  // Replace with the cafe's verified WhatsApp Business mobile number (country code + number, no '+')
  whatsappNumber: "917940307799",
  liveMenuUrl: "https://abdulahad-mansuri.github.io/Bombay-Street-Cafe-tm/menu.html",
};

const NAV_ITEMS = [
  {
    key: "home",
    label: "Home",
    href: "index.html",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>`,
  },
  {
    key: "menu",
    label: "Menu",
    href: "menu.html",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>`,
  },
  {
    key: "combos",
    label: "Combos",
    href: "combos.html",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12v8H4v-8"/><path d="M2 7h20v5H2z"/><path d="M12 20V7"/></svg>`,
  },
  {
    key: "gallery",
    label: "Gallery",
    href: "gallery.html",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/></svg>`,
  },
  {
    key: "visit",
    label: "Visit",
    href: "visit.html",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  },
];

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

const CURRENT_PAGE = document.body.dataset.page || "home";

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
    // Ignore storage issues in private/restricted browsers
  }
}

function findCatalogItem(id) {
  const dish = MENU_ITEMS.find((m) => m.id === id);
  if (dish) return { id: dish.id, name: dish.name, price: dish.price };
  const combo = COMBOS.find((c) => c.id === id);
  if (combo) return { id: combo.id, name: combo.title, price: combo.price };
  if (id === HERO_QUICK_COMBO.id) return { ...HERO_QUICK_COMBO };
  return null;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---------- Inject Shared Shell (Header, Footer, Mobile Bottom Nav, Drawer, Modals) ----------
function mountSharedShell() {
  const desktopNavHtml = NAV_ITEMS.map(
    (item) => `<a href="${item.href}" class="${item.key === CURRENT_PAGE ? "active" : ""}">${item.label}</a>`
  ).join("");

  const mobileNavHtml = NAV_ITEMS.map(
    (item) => `<a href="${item.href}" class="${item.key === CURRENT_PAGE ? "active" : ""}">${item.icon}<span>${item.label}</span></a>`
  ).join("");

  const headerMount = document.getElementById("siteHeaderMount");
  if (headerMount) {
    headerMount.innerHTML = `
      <div class="announce-bar" role="region" aria-label="Cafe announcement">
        <strong class="veg-dot-inline" aria-hidden="true"></strong>100% Pure Veg &amp; Jain Options
        <span class="sep">◆</span>
        Safal Pegasus, Prahlad Nagar • Open <strong>11:30 AM – 9:00 PM</strong>
      </div>
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand" aria-label="${escapeHtml(CAFE_CONFIG.name)} Home">
            <span class="brand-crest" aria-hidden="true">
              <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="40" height="40" rx="10" fill="#1C1510"/>
                <rect x="5.5" y="5.5" width="33" height="33" rx="7" stroke="#D99324" stroke-width="1.2"/>
                <path d="M12 28C12 20.5 16.5 15 22 15C27.5 15 32 20.5 32 28" stroke="#FBF6EE" stroke-width="1.5"/>
                <path d="M18 28C18 23.5 19.8 20.5 22 20.5C24.2 20.5 26 23.5 26 28" fill="#C8431F"/>
                <circle cx="22" cy="11.5" r="2" fill="#D99324"/>
                <line x1="10" y1="28.5" x2="34" y2="28.5" stroke="#D99324" stroke-width="1.4"/>
                <text x="22" y="35.5" text-anchor="middle" fill="#FBF6EE" font-family="sans-serif" font-size="6.2" font-weight="800" letter-spacing="1.2">BOMBAY</text>
              </svg>
            </span>
            <span class="brand-text">
              <span class="brand-name">Taste Of Mumbai</span>
              <span class="brand-sub">Bombay Street Cafe</span>
            </span>
          </a>

          <nav class="nav-links" aria-label="Primary navigation">
            ${desktopNavHtml}
          </nav>

          <div class="header-actions">
            <span class="pure-veg-pill" title="100% Pure Vegetarian">
              <span class="veg-symbol" aria-hidden="true"><span></span></span>Pure Veg
            </span>
            <button class="icon-btn" id="openQrBtn" type="button" aria-label="Open Digital QR Menu" title="Digital QR Menu">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3"/></svg>
            </button>
            <button class="cart-trigger" id="openCartBtn" type="button" aria-label="Open order bag">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span>Bag</span>
              <span class="cart-count" id="headerCartCount">0</span>
            </button>
          </div>
        </div>
      </header>
    `;
  }

  const footerMount = document.getElementById("siteFooterMount");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-inner">
            <div>
              <h3>Taste Of Mumbai</h3>
              <small>Bombay Street Cafe • Safal Pegasus, Prahlad Nagar, Ahmedabad</small>
            </div>
            <div class="footer-links">
              ${NAV_ITEMS.map((i) => `<a href="${i.href}">${i.label}</a>`).join("")}
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} Taste Of Mumbai — Bombay Street Cafe</span>
            <a href="tel:+917940307799">Call +91 79 4030 7799</a>
          </div>
        </div>
      </footer>
    `;
  }

  document.body.insertAdjacentHTML(
    "beforeend",
    `
      <nav class="mobile-bottom-nav" aria-label="Mobile navigation">
        ${mobileNavHtml}
      </nav>

      <div class="mobile-cart-bar" id="mobileCartBar" hidden>
        <div>
          <strong id="mobileBarCount">0 items</strong>
          <span id="mobileBarTotal">₹0</span>
        </div>
        <button class="btn btn-primary btn-sm" id="mobileBarOpenBtn" type="button">View Bag →</button>
      </div>

      <div class="drawer-backdrop" id="cartBackdrop" hidden></div>
      <aside class="cart-drawer" id="cartDrawer" aria-label="Order Bag" aria-hidden="true">
        <div class="drawer-head">
          <div>
            <h3>Your Order Bag</h3>
            <span class="drawer-sub">100% Pure Veg • Saved Across Pages</span>
          </div>
          <button class="icon-close" id="closeCartBtn" type="button" aria-label="Close bag">✕</button>
        </div>
        <div class="drawer-body">
          <div class="mode-switch" role="group" aria-label="Order mode">
            <button class="mode-btn active" data-mode="Takeaway" type="button">Takeaway</button>
            <button class="mode-btn" data-mode="Dine-In" type="button">Dine-In (QR)</button>
            <button class="mode-btn" data-mode="Delivery" type="button">Delivery</button>
          </div>

          <div class="cart-empty" id="cartEmpty">
            <span class="empty-emoji" aria-hidden="true">🍛</span>
            <strong>Your plate is empty!</strong>
            <p>Explore our menu to add hot Pav Bhaji, Vada Pav, or Jini Dosa.</p>
            <a href="menu.html" class="btn btn-secondary btn-sm">Open Full Menu</a>
          </div>

          <ul class="cart-items" id="cartItemsList"></ul>

          <div class="cart-checkout-form" id="cartCheckoutSection" hidden>
            <label class="jain-order-check">
              <input type="checkbox" id="wholeOrderJain" />
              <span><strong>Make entire order Jain</strong> (where available)</span>
            </label>
            <div class="summary-box">
              <div class="summary-line"><span>Subtotal</span><span class="mono" id="cartSubtotal">₹0</span></div>
              <div class="summary-line savings"><span>Est. direct savings (~15%)</span><span class="mono" id="cartSavings">−₹0</span></div>
              <div class="summary-line total"><strong>Estimated Total</strong><strong class="mono" id="cartTotal">₹0</strong></div>
            </div>
            <div class="checkout-fields">
              <input type="text" id="custName" placeholder="Your name *" required />
              <input type="tel" id="custPhone" placeholder="Mobile number *" required />
              <input type="text" id="custLocation" placeholder="Pickup time / Table no. / Delivery address" />
              <textarea id="custNotes" rows="2" placeholder="Spice level, extra pav, chutney notes..."></textarea>
            </div>
          </div>
        </div>
        <div class="drawer-foot" id="cartFooter" hidden>
          <button class="btn btn-whatsapp btn-full" id="placeOrderBtn" type="button">Create WhatsApp Order Ticket →</button>
          <button class="btn-link-clear" id="clearCartBtn" type="button">Clear bag</button>
        </div>
      </aside>

      <div class="modal-backdrop" id="ticketModal" hidden role="dialog" aria-modal="true" aria-labelledby="ticketTitle">
        <div class="modal-card">
          <div class="modal-head">
            <h3 id="ticketTitle">Order Ticket Ready</h3>
            <button class="icon-close" id="closeTicketBtn" type="button" aria-label="Close modal">✕</button>
          </div>
          <p class="modal-desc">Copy this formatted ticket or launch WhatsApp. Replace the demo number in <code>app.js</code> with the cafe's WhatsApp Business mobile number when live.</p>
          <pre class="ticket-preview" id="ticketPreview"></pre>
          <div class="modal-actions">
            <button class="btn btn-secondary" id="copyTicketBtn" type="button">Copy Ticket</button>
            <a class="btn btn-whatsapp" id="waLaunchLink" href="#" target="_blank" rel="noopener">Open WhatsApp →</a>
          </div>
        </div>
      </div>

      <div class="modal-backdrop" id="qrModal" hidden role="dialog" aria-modal="true" aria-labelledby="qrTitle">
        <div class="modal-card qr-card">
          <div class="modal-head">
            <h3 id="qrTitle">Digital Table QR Menu</h3>
            <button class="icon-close" id="closeQrBtn" type="button" aria-label="Close QR modal">✕</button>
          </div>
          <p class="modal-desc">Scan from any table to open the live Pure Veg &amp; Jain menu page.</p>
          <div class="qr-box">
            <img id="qrImage" src="" alt="QR code to open Taste Of Mumbai digital menu" width="200" height="200" />
            <span class="qr-brand-label">TASTE OF MUMBAI • PURE VEG</span>
          </div>
          <p class="qr-url mono" id="qrUrlText"></p>
          <div class="modal-actions">
            <button class="btn btn-secondary" id="printQrBtn" type="button">Print Table Tent</button>
            <button class="btn btn-primary" id="doneQrBtn" type="button">Done</button>
          </div>
        </div>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    `
  );
}

// Toast
let toastTimer;
function showToast(msg) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

// Render Featured Preview (Home Page)
function renderFeaturedPreview() {
  const container = document.getElementById("featuredPreviewGrid");
  if (!container) return;
  const picks = ["pb-khada", "vp-mithibai", "ds-jini"]
    .map((id) => MENU_ITEMS.find((m) => m.id === id))
    .filter(Boolean);

  container.innerHTML = picks.map((item) => {
    const qty = state.cart[item.id] || 0;
    const action = qty > 0
      ? `<div class="qty-stepper"><button type="button" data-dec="${item.id}">−</button><span>${qty}</span><button type="button" data-inc="${item.id}">+</button></div>`
      : `<button type="button" class="add-btn" data-add="${item.id}">+ Add</button>`;

    return `
      <article class="feat-card">
        <div class="feat-img-wrap">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" />
        </div>
        <div class="feat-body">
          <div>
            <div class="dish-meta-row">
              <span class="veg-symbol" aria-hidden="true"><span></span></span>
              ${item.jain ? `<span class="jain-badge">Jain Opt.</span>` : ""}
              <span class="spice-badge">${escapeHtml(item.spice)}</span>
            </div>
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>
          <div class="dish-foot">
            <span class="dish-price">₹${item.price}</span>
            ${action}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Menu Page Renderers
function renderCategories() {
  const el = document.getElementById("categoryTabs");
  if (!el) return;
  el.innerHTML = CATEGORIES.map((cat) => {
    const active = cat === state.activeCategory ? "active" : "";
    return `<button class="cat-tab ${active}" role="tab" aria-selected="${cat === state.activeCategory}" data-cat="${escapeHtml(cat)}" type="button">${escapeHtml(cat)}</button>`;
  }).join("");
}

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

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  const countEl = document.getElementById("menuResultCount");
  if (!grid || !countEl) return;

  const items = getFilteredMenu();
  countEl.textContent = `Showing ${items.length} of ${MENU_ITEMS.length} dishes${state.jainOnly ? " • Jain-Friendly" : ""}${state.bestsellersOnly ? " • Bestsellers" : ""}`;

  if (!items.length) {
    grid.innerHTML = `
      <div class="menu-empty">
        <strong>No dishes match your filter.</strong>
        <p>Try clearing the search box or switching back to "All" categories.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map((item) => {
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

// Combos Page Renderer
function renderCombos() {
  const el = document.getElementById("combosGrid");
  if (!el) return;
  el.innerHTML = COMBOS.map((combo) => `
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
        <button class="btn ${combo.featured ? "btn-primary" : "btn-secondary"} btn-sm" type="button" data-add="${combo.id}">+ Add Combo</button>
      </div>
    </article>
  `).join("");
}

// Cart Logic
function getCartEntries() {
  return Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = findCatalogItem(id);
      return item ? { ...item, qty, lineTotal: item.price * qty } : null;
    })
    .filter(Boolean);
}

function renderCart() {
  const entries = getCartEntries();
  const totalQty = entries.reduce((sum, e) => sum + e.qty, 0);
  const subtotal = entries.reduce((sum, e) => sum + e.lineTotal, 0);
  const savings = Math.round(subtotal * 0.15);

  const badge = document.getElementById("headerCartCount");
  if (badge) badge.textContent = String(totalQty);

  const mobileBar = document.getElementById("mobileCartBar");
  if (mobileBar) {
    if (totalQty > 0) {
      mobileBar.hidden = false;
      document.getElementById("mobileBarCount").textContent = `${totalQty} item${totalQty > 1 ? "s" : ""}`;
      document.getElementById("mobileBarTotal").textContent = `₹${subtotal}`;
    } else {
      mobileBar.hidden = true;
    }
  }

  const isEmpty = entries.length === 0;
  document.getElementById("cartEmpty").hidden = !isEmpty;
  document.getElementById("cartCheckoutSection").hidden = isEmpty;
  document.getElementById("cartFooter").hidden = isEmpty;

  document.getElementById("cartItemsList").innerHTML = entries.map((e) => `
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

  document.getElementById("cartSubtotal").textContent = `₹${subtotal}`;
  document.getElementById("cartSavings").textContent = `−₹${savings}`;
  document.getElementById("cartTotal").textContent = `₹${subtotal}`;
}

function updateQty(id, delta) {
  const next = Math.max(0, (state.cart[id] || 0) + delta);
  if (next === 0) delete state.cart[id];
  else state.cart[id] = next;
  saveCart();
  renderFeaturedPreview();
  renderMenu();
  renderCart();
}

function openCart() {
  document.getElementById("cartBackdrop").hidden = false;
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartBackdrop").hidden = true;
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openTicketModal(text) {
  document.getElementById("ticketPreview").textContent = text;
  document.getElementById("waLaunchLink").href = `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  document.getElementById("ticketModal").hidden = false;
}

function closeTicketModal() {
  document.getElementById("ticketModal").hidden = true;
}

function openQrModal() {
  const url = CAFE_CONFIG.liveMenuUrl;
  document.getElementById("qrUrlText").textContent = url;
  document.getElementById("qrImage").src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&color=1c1510&bgcolor=ffffff&data=${encodeURIComponent(url)}`;
  document.getElementById("qrModal").hidden = false;
}

function closeQrModal() {
  document.getElementById("qrModal").hidden = true;
}

function buildOrderTicket() {
  const entries = getCartEntries();
  if (!entries.length) return null;

  const name = document.getElementById("custName").value.trim() || "Guest";
  const phone = document.getElementById("custPhone").value.trim() || "Not provided";
  const location = document.getElementById("custLocation").value.trim() || "—";
  const notes = document.getElementById("custNotes").value.trim();
  const makeJain = document.getElementById("wholeOrderJain").checked;
  const subtotal = entries.reduce((sum, e) => sum + e.lineTotal, 0);

  return [
    `NEW DIRECT ORDER — ${CAFE_CONFIG.name}`,
    `Mode: ${state.orderMode}`,
    `Customer: ${name} (${phone})`,
    `Location/Table/Time: ${location}`,
    makeJain ? "Preference: JAIN PREPARATION REQUESTED" : "Preference: Regular Pure Veg",
    "",
    "Items:",
    ...entries.map((e) => `• ${e.qty} × ${e.name} — ₹${e.lineTotal}`),
    "",
    `Estimated Total: ₹${subtotal}`,
    notes ? `Kitchen Notes: ${notes}` : null,
    "",
    `Venue: ${CAFE_CONFIG.address}`,
  ].filter((line) => line !== null).join("\n");
}

function wireEvents() {
  // Delegated clicks for add / qty / category / mode
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      const item = findCatalogItem(addBtn.dataset.add);
      if (!item) return;
      updateQty(item.id, 1);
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

  // Optional Hero quick combo
  const heroComboBtn = document.getElementById("heroQuickComboBtn");
  if (heroComboBtn) {
    heroComboBtn.addEventListener("click", () => {
      updateQty(HERO_QUICK_COMBO.id, 1);
      showToast("Added Pav Bhaji + Vada Pav Combo!");
      openCart();
    });
  }

  // Optional Menu filters
  const menuSearchEl = document.getElementById("menuSearch");
  if (menuSearchEl) {
    menuSearchEl.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderMenu();
    });
  }

  const jainBtn = document.getElementById("jainFilterBtn");
  if (jainBtn) {
    jainBtn.addEventListener("click", () => {
      state.jainOnly = !state.jainOnly;
      jainBtn.classList.toggle("active", state.jainOnly);
      jainBtn.setAttribute("aria-pressed", String(state.jainOnly));
      renderMenu();
    });
  }

  const bestBtn = document.getElementById("bestsellerFilterBtn");
  if (bestBtn) {
    bestBtn.addEventListener("click", () => {
      state.bestsellersOnly = !state.bestsellersOnly;
      bestBtn.classList.toggle("active", state.bestsellersOnly);
      bestBtn.setAttribute("aria-pressed", String(state.bestsellersOnly));
      renderMenu();
    });
  }

  // Cart & modals
  document.getElementById("openCartBtn")?.addEventListener("click", openCart);
  document.getElementById("mobileBarOpenBtn")?.addEventListener("click", openCart);
  document.getElementById("closeCartBtn")?.addEventListener("click", closeCart);
  document.getElementById("cartBackdrop")?.addEventListener("click", closeCart);

  document.getElementById("clearCartBtn")?.addEventListener("click", () => {
    state.cart = {};
    saveCart();
    renderFeaturedPreview();
    renderMenu();
    renderCart();
    showToast("Bag cleared");
  });

  document.getElementById("placeOrderBtn")?.addEventListener("click", () => {
    const nameInput = document.getElementById("custName");
    const phoneInput = document.getElementById("custPhone");
    if (!nameInput.value.trim() || !phoneInput.value.trim()) {
      showToast("Please enter your name and mobile number");
      (!nameInput.value.trim() ? nameInput : phoneInput).focus();
      return;
    }
    const ticket = buildOrderTicket();
    if (!ticket) return;
    closeCart();
    openTicketModal(ticket);
  });

  // Visit page booking form
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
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
  }

  // Inline QR button on Visit page
  document.getElementById("visitQrBtn")?.addEventListener("click", openQrModal);

  // Ticket modal
  document.getElementById("closeTicketBtn")?.addEventListener("click", closeTicketModal);
  document.getElementById("ticketModal")?.addEventListener("click", (e) => {
    if (e.target.id === "ticketModal") closeTicketModal();
  });
  document.getElementById("copyTicketBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById("ticketPreview").textContent);
      showToast("Ticket copied to clipboard!");
    } catch {
      showToast("Select and copy the ticket manually");
    }
  });

  // QR modal
  document.getElementById("openQrBtn")?.addEventListener("click", openQrModal);
  document.getElementById("closeQrBtn")?.addEventListener("click", closeQrModal);
  document.getElementById("doneQrBtn")?.addEventListener("click", closeQrModal);
  document.getElementById("printQrBtn")?.addEventListener("click", () => window.print());
  document.getElementById("qrModal")?.addEventListener("click", (e) => {
    if (e.target.id === "qrModal") closeQrModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeTicketModal();
      closeQrModal();
    }
  });
}

// Boot
mountSharedShell();
renderFeaturedPreview();
renderCategories();
renderMenu();
renderCombos();
renderCart();
wireEvents();
