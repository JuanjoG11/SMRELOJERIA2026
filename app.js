/* =========================================================
   S.M. RELOJERÍA — INTERACTIVE STOREFRONT & CONCIERGE
   ========================================================= */

const WHATSAPP_NUMBER = "573245545339"; // WhatsApp oficial S.M. Relojería (+57 324 554 5339)

const DEFAULT_WATCHES = [
  {
    id: "rolex-sub-gold",
    brand: "ROLEX",
    name: "Submariner Date Oro & Negro",
    price: 110000,
    oldPrice: 138000,
    discount: 20,
    stock: "Últimas 2 uds.",
    offer: true,
    featured: true,
    image: "assets/watch-rolex.svg",
    movement: "Automático / Precisión",
    caseMaterial: "Acero & Bisel Dorado",
    diameter: "41 mm",
    waterResistance: "3 ATM",
    description: "Ícono absoluto de la relojería deportiva de lujo. Bisel giratorio en tono oro y negro con cristal mineral de alta resistencia y pulso metálico."
  },
  {
    id: "patek-nautilus-rose",
    brand: "PATEK",
    name: "Nautilus Perpetual Oro Rosa",
    price: 115000,
    oldPrice: 145000,
    discount: 21,
    stock: "Edición Privada",
    offer: true,
    featured: true,
    image: "assets/watch-patek.svg",
    movement: "Cuarzo / Cronógrafo",
    caseMaterial: "Acabado Oro Rosa Cepillado",
    diameter: "40 mm",
    waterResistance: "3 ATM",
    description: "Elegancia ginebrina inconfundible con esfera texturizada horizontal y subesferas decorativas. Una pieza de presencia y distinción."
  },
  {
    id: "richard-rm-tourbillon",
    brand: "RICHARD",
    name: "RM-011 Skeleton Carbon Gold",
    price: 120000,
    oldPrice: 155000,
    discount: 23,
    stock: "1 unidad",
    offer: true,
    featured: true,
    image: "assets/watch-richard.svg",
    movement: "Esqueleto Mecánico",
    caseMaterial: "Fibra Negra & Detalles Oro",
    diameter: "42 x 50 mm",
    waterResistance: "3 ATM",
    description: "Arquitectura tonneau de diseño vanguardista con maquinaria esqueletizada visible y correa ergonómica en silicona de alta densidad."
  },
  {
    id: "cartier-santos-bicolor",
    brand: "CARTIER",
    name: "Santos de Cartier Bicolor",
    price: 98000,
    oldPrice: 118000,
    discount: 17,
    stock: "Disponible",
    offer: false,
    featured: true,
    image: "assets/watch-cartier.svg",
    movement: "Cuarzo Alta Precisión",
    caseMaterial: "Acero & Bisel Dorado",
    diameter: "39.8 mm",
    waterResistance: "3 ATM",
    description: "El clásico geométrico parisino con números romanos, tornillos visibles en el bisel y pulso metálico bicolor de acabado espejo."
  },
  {
    id: "hublot-big-bang-gold",
    brand: "HUBLOT",
    name: "Big Bang Unico Ceramic Gold",
    price: 108000,
    oldPrice: 135000,
    discount: 20,
    stock: "Últimas 3 uds.",
    offer: true,
    featured: true,
    image: "assets/watch-hublot.svg",
    movement: "Cronógrafo Funcional",
    caseMaterial: "Negro Mate & Oro Satinado",
    diameter: "42 mm",
    waterResistance: "3 ATM",
    description: "Fusión audaz de diseño moderno: caja negra satinada, bisel dorado con tornillos en H y esfera deportiva de alto impacto."
  },
  {
    id: "dama-aurora-diamonds",
    brand: "DAMA",
    name: "Aurora Madreperla & Circones",
    price: 85000,
    oldPrice: 106000,
    discount: 20,
    stock: "Best Seller Dama",
    offer: true,
    featured: true,
    image: "assets/watch-dama.svg",
    movement: "Cuarzo Alta Precisión",
    caseMaterial: "Oro Champagne & Pavé",
    diameter: "32 mm",
    waterResistance: "3 ATM",
    description: "Delicadeza y brillo sutil para la muñeca femenina. Esfera nacarada blanca con bisel engastado y brazalete eslabonado fino."
  },
  {
    id: "tecno-apex-amoled",
    brand: "TECNO",
    name: "Apex Chrono AMOLED Gold",
    price: 75000,
    oldPrice: 95000,
    discount: 21,
    stock: "Nuevo Ingreso",
    offer: true,
    featured: true,
    image: "assets/watch-tecno.svg",
    movement: "Smartwatch HD + Sensores",
    caseMaterial: "Aleación Dorada & Cristal Curvo",
    diameter: "45 mm",
    waterResistance: "IP67",
    description: "Tecnología inteligente con estética de lujo: pantalla HD de alto brillo, notificaciones, llamadas Bluetooth y monitoreo de actividad."
  },
  {
    id: "rolex-daytona-panda",
    brand: "ROLEX",
    name: "Cosmograph Daytona Blanco & Oro",
    price: 118000,
    oldPrice: null,
    discount: 0,
    stock: "Disponible",
    offer: false,
    featured: false,
    image: "assets/watch-rolex.svg",
    movement: "Cronógrafo Cuarzo",
    caseMaterial: "Acero & Detalles Oro",
    diameter: "40 mm",
    waterResistance: "3 ATM",
    description: "La leyenda de las pistas con subesferas contrastadas, taquímetro grabado en el bisel y acabado premium."
  },
  {
    id: "cartier-tank-must",
    brand: "CARTIER",
    name: "Tank Louis Oro & Piel Negra",
    price: 89000,
    oldPrice: null,
    discount: 0,
    stock: "Disponible",
    offer: false,
    featured: false,
    image: "assets/watch-cartier.svg",
    movement: "Cuarzo Suizo",
    caseMaterial: "Acabado Oro Amarillo",
    diameter: "33.7 x 25.5 mm",
    waterResistance: "3 ATM",
    description: "Líneas puras y atemporales con corona azul estilo zafiro y correa en cuero sintético negro texturizado."
  }
];

function getStockLabel(qty) {
  if (qty <= 0) return "Agotado";
  if (qty === 1) return "Última unidad";
  if (qty <= 3) return `Últimas ${qty} uds.`;
  return `${qty} disponibles`;
}

const DEFAULT_BRANDS = [
  { name: "CARTIER", subtitle: "Elegancia geométrica parisina" },
  { name: "DAMA", subtitle: "Alta joyería y delicadeza femenina" },
  { name: "HUBLOT", subtitle: "El arte de la fusión moderna" },
  { name: "PATEK", subtitle: "Tradición ginebrina atemporal" },
  { name: "RICHARD", subtitle: "Ingeniería vanguardista extrema" },
  { name: "ROLEX", subtitle: "La corona de la precisión" },
  { name: "TECNO", subtitle: "Smartwatches de lujo & conectividad premium" }
];

let BRANDS = [...DEFAULT_BRANDS];
let WATCHES = DEFAULT_WATCHES.map((w) => ({ ...w, stockQty: 5 }));

const state = {
  filter: "ALL",
  search: "",
  sort: "featured",
  cart: JSON.parse(localStorage.getItem("sm_relojeria_cart") || "[]")
};

const formatCOP = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value);

/* =========================================================
   ENTRANCE ANIMATION & SCROLL REVEAL
   ========================================================= */
window.addEventListener("DOMContentLoaded", async () => {
  document.body.classList.add("is-loading");

  setTimeout(() => {
    const preloader = document.getElementById("preloader");
    preloader?.classList.add("is-done");
    document.body.classList.remove("is-loading");
    document.body.classList.add("hero-ready");
  }, 1550);

  initCountdown();
  renderOffers();
  renderCatalog();
  updateCartUI();
  bindEvents();
  initScrollReveal();

  await loadWatchesFromSupabase();
});

async function loadWatchesFromSupabase() {
  try {
    const sb = typeof getSupabaseClient === "function" ? getSupabaseClient() : null;
    if (!sb) return;

    const { data, error } = await sb
      .from("watches")
      .select("*")
      .eq("active", true)
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return;

    WATCHES = data.map((row) => {
      const qty = typeof row.stock_qty === "number" ? row.stock_qty : 5;
      return {
        id: row.id,
        brand: row.brand,
        name: row.name,
        price: Number(row.price),
        oldPrice: row.old_price ? Number(row.old_price) : null,
        discount: Number(row.discount || 0),
        stockQty: qty,
        stock: getStockLabel(qty),
        offer: Boolean(row.offer),
        featured: Boolean(row.featured),
        image: row.image_url,
        movement: row.movement || "Cuarzo Alta Precisión",
        caseMaterial: row.case_material || "Acero & Oro",
        diameter: row.diameter || "40 mm",
        waterResistance: row.water_resistance || "3 ATM",
        description: row.description || ""
      };
    });

    const { data: brandsData } = await sb
      .from("brands")
      .select("*")
      .order("name", { ascending: true });

    const brandMap = new Map();
    if (Array.isArray(brandsData) && brandsData.length > 0) {
      brandsData.forEach((b) => brandMap.set(b.name.toUpperCase(), b.subtitle || "Colección exclusiva"));
    } else {
      DEFAULT_BRANDS.forEach((b) => brandMap.set(b.name, b.subtitle));
    }

    WATCHES.forEach((w) => {
      const b = w.brand.toUpperCase();
      if (!brandMap.has(b)) brandMap.set(b, "Colección exclusiva");
    });

    BRANDS = Array.from(brandMap.entries()).map(([name, subtitle]) => ({ name, subtitle }));

    renderBrandUI();
    renderOffers();
    renderCatalog();
    updateCartUI();
  } catch (err) {
    console.warn("Usando catálogo local de respaldo:", err);
  }
}

function renderBrandUI() {
  const cardsGrid = document.getElementById("brandCardsGrid");
  const filterPills = document.getElementById("filterPills");

  if (cardsGrid) {
    cardsGrid.innerHTML = BRANDS.map((b, idx) => {
      const isLastOdd = BRANDS.length % 3 === 1 && idx === BRANDS.length - 1;
      return `
        <button class="brand-card ${isLastOdd ? "brand-card--wide" : ""}" data-brand-jump="${b.name}">
          <span class="brand-card-num">${String(idx + 1).padStart(2, "0")}</span>
          <h3 class="brand-card-name">${b.name}</h3>
          <p class="brand-card-sub">${b.subtitle}</p>
          <span class="brand-card-cta">Ver piezas →</span>
        </button>
      `;
    }).join("");

    cardsGrid.querySelectorAll("[data-brand-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const brand = btn.dataset.brandJump;
        state.filter = brand;
        document.querySelectorAll(".filter-pill").forEach((pill) => {
          pill.classList.toggle("active", pill.dataset.filter === brand);
        });
        renderCatalog();
        document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  if (filterPills) {
    filterPills.innerHTML =
      `<button class="filter-pill ${state.filter === "ALL" ? "active" : ""}" data-filter="ALL">Todos</button>
       <button class="filter-pill ${state.filter === "OFERTAS" ? "active" : ""}" data-filter="OFERTAS">✦ Ofertas</button>` +
      BRANDS.map(
        (b) => `<button class="filter-pill ${state.filter === b.name ? "active" : ""}" data-filter="${b.name}">${b.name}</button>`
      ).join("");

    filterPills.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.filter = pill.dataset.filter;
        filterPills.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderCatalog();
      });
    });
  }
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));
}

/* =========================================================
   COUNTDOWN TIMER FOR OFFERS
   ========================================================= */
function initCountdown() {
  const endTime = Date.now() + (2 * 86400 + 14 * 3600 + 38 * 60 + 45) * 1000;

  const tick = () => {
    const diff = Math.max(0, endTime - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    document.getElementById("cdDays").textContent = String(d).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(h).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(m).padStart(2, "0");
    document.getElementById("cdSecs").textContent = String(s).padStart(2, "0");
  };

  tick();
  setInterval(tick, 1000);
}

/* =========================================================
   RENDER OFFERS & CATALOG
   ========================================================= */
function renderOffers() {
  const offersGrid = document.getElementById("offersGrid");
  const offerItems = WATCHES.filter((w) => w.offer).slice(0, 6);

  offersGrid.innerHTML = offerItems
    .map(
      (w) => `
      <article class="offer-card">
        <div class="offer-card-media" data-quick-view="${w.id}">
          <span class="offer-discount-pill">-${w.discount}% OFF</span>
          <span class="offer-stock-pill">${w.stock}</span>
          <img src="${w.image}" alt="${w.name}" loading="lazy" />
        </div>
        <span class="offer-brand">${w.brand}</span>
        <h3 class="offer-title">${w.name}</h3>
        <div class="offer-prices">
          <span class="offer-price-now">${formatCOP(w.price)}</span>
          <span class="offer-price-old">${formatCOP(w.oldPrice)}</span>
        </div>
        <div class="product-actions" style="margin-top:auto;">
          <button class="btn btn-gold btn-sm" style="flex:1;" data-add-cart="${w.id}" ${w.stockQty <= 0 ? "disabled style='flex:1;opacity:0.45;cursor:not-allowed;'" : ""}>
            ${w.stockQty <= 0 ? "Agotado" : "Agregar"}
          </button>
          <button class="btn btn-outline-light btn-sm" data-quick-view="${w.id}">Detalle</button>
        </div>
      </article>
    `
    )
    .join("");
}

function getFilteredWatches() {
  let list = [...WATCHES];

  if (state.filter === "OFERTAS" || state.sort === "offers") {
    list = list.filter((w) => w.offer);
  } else if (state.filter !== "ALL") {
    list = list.filter((w) => w.brand === state.filter);
  }

  if (state.search.trim()) {
    const q = state.search.toLowerCase().trim();
    list = list.filter(
      (w) =>
        w.name.toLowerCase().includes(q) ||
        w.brand.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q)
    );
  }

  if (state.sort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else {
    list.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return list;
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  const empty = document.getElementById("emptyState");
  const items = getFilteredWatches();

  if (items.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  grid.innerHTML = items
    .map(
      (w) => `
      <article class="product-card">
        <div class="product-media" data-quick-view="${w.id}">
          <span class="product-badge ${w.offer ? "product-badge--offer" : ""}">
            ${w.offer ? `-${w.discount}% OFERTA` : w.stock}
          </span>
          <img src="${w.image}" alt="${w.name}" loading="lazy" />
        </div>
        <div>
          <span class="product-brand">${w.brand}</span>
          <h3 class="product-name">${w.name}</h3>
          <p class="product-meta">${w.stock}</p>
        </div>
        <div class="product-bottom">
          <div class="price-stack">
            <span class="price-current">${formatCOP(w.price)}</span>
            ${w.oldPrice ? `<span class="price-old">${formatCOP(w.oldPrice)}</span>` : ""}
          </div>
          <div class="product-actions">
            <button class="btn btn-outline-dark btn-sm" data-quick-view="${w.id}">Ver</button>
            <button class="btn btn-dark btn-sm" data-add-cart="${w.id}" ${w.stockQty <= 0 ? "disabled style='opacity:0.45;cursor:not-allowed;'" : ""}>
              ${w.stockQty <= 0 ? "Agotado" : "+ Carrito"}
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

/* =========================================================
   QUICK VIEW MODAL
   ========================================================= */
function openQuickView(id) {
  const w = WATCHES.find((item) => item.id === id);
  if (!w) return;

  const modal = document.getElementById("quickViewModal");
  document.getElementById("modalImg").src = w.image;
  document.getElementById("modalImg").alt = w.name;
  document.getElementById("modalBrand").textContent = w.brand;
  document.getElementById("modalTitle").textContent = w.name;
  document.getElementById("modalPrice").textContent = formatCOP(w.price);
  document.getElementById("modalOldPrice").textContent = w.oldPrice ? formatCOP(w.oldPrice) : "";
  document.getElementById("modalDesc").textContent = w.description || `${w.brand} · ${w.stock}`;

  const badge = document.getElementById("modalBadge");
  badge.textContent = w.offer ? `-${w.discount}% OFERTA` : w.stock;
  badge.className = `product-badge ${w.offer ? "product-badge--offer" : ""}`;

  const addBtn = document.getElementById("modalAddToCart");
  addBtn.disabled = w.stockQty <= 0;
  addBtn.textContent = w.stockQty <= 0 ? "Agotado" : "Agregar al Carrito";
  addBtn.style.opacity = w.stockQty <= 0 ? "0.5" : "1";
  addBtn.onclick = () => {
    if (addToCart(w.id)) {
      modal.classList.add("hidden");
    }
  };

  const msg = encodeURIComponent(
    `Hola S.M. Relojería, me interesa el reloj ${w.brand} - ${w.name} (${formatCOP(w.price)}). ¿Está disponible?`
  );
  document.getElementById("modalWhatsappBtn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;

  modal.classList.remove("hidden");
}

/* =========================================================
   SHOPPING BAG / CART LOGIC
   ========================================================= */
function saveCart() {
  localStorage.setItem("sm_relojeria_cart", JSON.stringify(state.cart));
}

function addToCart(id) {
  const w = WATCHES.find((item) => item.id === id);
  if (!w || w.stockQty <= 0) {
    showToast("Esta pieza está agotada por el momento.");
    return false;
  }

  const existing = state.cart.find((c) => c.id === id);
  const currentQty = existing ? existing.qty : 0;

  if (currentQty + 1 > w.stockQty) {
    showToast(`Solo hay ${w.stockQty} unidad(es) disponible(s) de ${w.name}`);
    return false;
  }

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`✦ ${w.name} agregado a tu carrito`);
  return true;
}

function changeQty(id, delta) {
  const item = state.cart.find((c) => c.id === id);
  const w = WATCHES.find((itemW) => itemW.id === id);
  if (!item) return;

  const nextQty = item.qty + delta;
  if (w && delta > 0 && nextQty > w.stockQty) {
    showToast(`Máximo disponible: ${w.stockQty} unidad(es)`);
    return;
  }

  item.qty = nextQty;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.id !== id);
  }
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const savingsEl = document.getElementById("cartSavings");

  const totalQty = state.cart.reduce((acc, c) => acc + c.qty, 0);
  countEl.textContent = totalQty;

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `
      <div style="text-align:center; padding: 3rem 1rem; color: var(--muted);">
        <p style="margin-bottom: 0.75rem;">Tu carrito está vacío.</p>
        <p style="font-size: 0.85rem;">Explora nuestras ofertas y piezas exclusivas para comenzar.</p>
      </div>
    `;
    totalEl.textContent = "$0";
    savingsEl.textContent = "$0";
    return;
  }

  let total = 0;
  let savings = 0;

  itemsEl.innerHTML = state.cart
    .map((entry) => {
      const w = WATCHES.find((item) => item.id === entry.id);
      if (!w) return "";
      total += w.price * entry.qty;
      if (w.oldPrice) {
        savings += (w.oldPrice - w.price) * entry.qty;
      }

      return `
        <div class="cart-item">
          <img src="${w.image}" alt="${w.name}" />
          <div>
            <div class="cart-item-title">${w.brand} · ${w.name}</div>
            <div class="cart-item-price">${formatCOP(w.price)}</div>
            <div class="qty-controls">
              <button class="qty-btn" data-qty-minus="${w.id}" aria-label="Disminuir">−</button>
              <span>${entry.qty}</span>
              <button class="qty-btn" data-qty-plus="${w.id}" aria-label="Aumentar">+</button>
            </div>
          </div>
          <button class="cart-remove" data-remove-cart="${w.id}" aria-label="Eliminar">✕</button>
        </div>
      `;
    })
    .join("");

  totalEl.textContent = formatCOP(total);
  savingsEl.textContent = formatCOP(savings);
}

function checkoutViaWhatsapp() {
  if (state.cart.length === 0) {
    showToast("Agrega al menos una pieza antes de finalizar.");
    return;
  }

  let total = 0;
  const lines = state.cart.map((entry) => {
    const w = WATCHES.find((item) => item.id === entry.id);
    if (!w) return "";
    total += w.price * entry.qty;
    return `• ${entry.qty}x ${w.brand} - ${w.name} (${formatCOP(w.price * entry.qty)})`;
  });

  const message = `Hola S.M. Relojería, deseo finalizar mi pedido:\n\n${lines.join("\n")}\n\nTotal estimado: ${formatCOP(total)}\n¿Me confirman disponibilidad y envío?`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

/* =========================================================
   EVENT BINDINGS
   ========================================================= */
function bindEvents() {
  // Sticky header shadow
  window.addEventListener("scroll", () => {
    document.getElementById("header")?.classList.toggle("is-scrolled", window.scrollY > 24);
  });

  // Mobile menu
  const mobileNav = document.getElementById("mobileNav");
  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
    mobileNav.classList.toggle("is-open");
  });
  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mobileNav.classList.remove("is-open"));
  });

  // Top search button jumps to catalog search
  document.getElementById("openSearchBtn")?.addEventListener("click", () => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("catalogSearch")?.focus(), 450);
  });

  // Brand jump cards & footer links
  const jumpToBrand = (brand) => {
    state.filter = brand;
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.filter === brand);
    });
    renderCatalog();
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  document.querySelectorAll("[data-brand-jump]").forEach((btn) => {
    btn.addEventListener("click", () => jumpToBrand(btn.dataset.brandJump));
  });

  document.querySelectorAll("[data-footer-brand]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      jumpToBrand(link.dataset.footerBrand);
    });
  });

  // Filter pills
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.filter = pill.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderCatalog();
    });
  });

  // Search & sort
  document.getElementById("catalogSearch")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  document.getElementById("catalogSort")?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
    state.filter = "ALL";
    state.search = "";
    state.sort = "featured";
    document.getElementById("catalogSearch").value = "";
    document.getElementById("catalogSort").value = "featured";
    document.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.filter === "ALL");
    });
    renderCatalog();
  });

  // Global delegation for quick-view, add-to-cart, cart qty
  document.addEventListener("click", (e) => {
    const qv = e.target.closest("[data-quick-view]");
    if (qv && !e.target.closest("[data-add-cart]")) {
      openQuickView(qv.dataset.quickView);
      return;
    }

    const add = e.target.closest("[data-add-cart]");
    if (add) {
      addToCart(add.dataset.addCart);
      return;
    }

    const minus = e.target.closest("[data-qty-minus]");
    if (minus) {
      changeQty(minus.dataset.qtyMinus, -1);
      return;
    }

    const plus = e.target.closest("[data-qty-plus]");
    if (plus) {
      changeQty(plus.dataset.qtyPlus, 1);
      return;
    }

    const rem = e.target.closest("[data-remove-cart]");
    if (rem) {
      state.cart = state.cart.filter((c) => c.id !== rem.dataset.removeCart);
      saveCart();
      updateCartUI();
    }
  });

  // Modal close
  const modal = document.getElementById("quickViewModal");
  document.getElementById("closeModalBtn")?.addEventListener("click", () => modal.classList.add("hidden"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  // Cart drawer open/close
  const cartDrawer = document.getElementById("cartDrawer");
  document.getElementById("openCartBtn")?.addEventListener("click", () => cartDrawer.classList.remove("hidden"));
  document.getElementById("closeCartBtn")?.addEventListener("click", () => cartDrawer.classList.add("hidden"));
  cartDrawer?.addEventListener("click", (e) => {
    if (e.target === cartDrawer) cartDrawer.classList.add("hidden");
  });

  document.getElementById("checkoutWhatsappBtn")?.addEventListener("click", checkoutViaWhatsapp);
  document.getElementById("checkoutReserveBtn")?.addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("Tu carrito está vacío.");
      return;
    }
    showToast("✦ Solicitud de Reserva VIP registrada. Un asesor te contactará.");
    cartDrawer.classList.add("hidden");
  });

  // VIP form
  document.getElementById("vipForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("vipSuccess").classList.remove("hidden");
    document.getElementById("vipEmail").value = "";
    showToast("✦ Bienvenido al Círculo Privado S.M.");
  });

  // Location: Copy address & Toggle luxury dark/gold map style
  document.getElementById("copyAddressBtn")?.addEventListener("click", async () => {
    const addr = "MZ 13 CS 150 VILLA ELISA CUBA";
    try {
      await navigator.clipboard.writeText(addr);
      showToast("✦ Dirección copiada: MZ 13 CS 150 Villa Elisa, Cuba");
    } catch {
      showToast("📍 Dirección: MZ 13 CS 150 Villa Elisa, Cuba");
    }
  });

  document.getElementById("toggleMapThemeBtn")?.addEventListener("click", (e) => {
    const frame = document.getElementById("smMapFrame");
    const isLuxury = frame.classList.toggle("map-iframe--luxury");
    e.currentTarget.textContent = isLuxury
      ? "✦ Cambiar a Vista Estándar"
      : "✦ Activar Modo Negro & Oro";
  });

  // 3D Tilt interaction on Hero watch stage
  const stage = document.getElementById("heroTiltStage");
  if (stage) {
    document.querySelector(".hero")?.addEventListener("mousemove", (e) => {
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 360));
      stage.style.transform = `rotateY(${dx * 14}deg) rotateX(${-dy * 14}deg)`;
    });
    document.querySelector(".hero")?.addEventListener("mouseleave", () => {
      stage.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
}
