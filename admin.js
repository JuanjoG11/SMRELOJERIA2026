/* =========================================================
   S.M. RELOJERÍA — PRIVATE ADMIN PANEL (SUPABASE CRUD)
   ========================================================= */

const sb = getSupabaseClient();
let adminWatches = [];
const DEFAULT_BRANDS = ["CARTIER", "DAMA", "HUBLOT", "PATEK", "RICHARD", "ROLEX", "TECNO"];
let adminBrands = [...DEFAULT_BRANDS];

const ADMIN_USER = "smadmin";
const ADMIN_PASS = "SM2026*";
const SESSION_KEY = "sm_admin_logged_in";

const formatCOP = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value || 0);

window.addEventListener("DOMContentLoaded", async () => {
  bindAdminEvents();
  await checkSession();
});

async function checkSession() {
  if (sessionStorage.getItem(SESSION_KEY) === "true") {
    await showDashboard({ email: ADMIN_USER });
  } else {
    showLogin();
  }
}

function showLogin() {
  document.getElementById("loginView").classList.remove("hidden");
  document.getElementById("dashboardView").classList.add("hidden");
}

async function showDashboard(user) {
  document.getElementById("loginView").classList.add("hidden");
  document.getElementById("dashboardView").classList.remove("hidden");
  document.getElementById("adminUserEmail").textContent = user.email || "Admin";
  await loadWatches();
}

async function loadWatches() {
  const tbody = document.getElementById("adminTableBody");
  const setupAlert = document.getElementById("setupAlert");
  tbody.innerHTML = `<tr><td colspan="7" class="table-empty">Cargando catálogo desde Supabase...</td></tr>`;

  const { data, error } = await sb
    .from("watches")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    setupAlert.classList.remove("hidden");
    tbody.innerHTML = `<tr><td colspan="7" class="table-empty">Error al leer tabla watches: ${error.message}</td></tr>`;
    return;
  }

  setupAlert.classList.add("hidden");
  adminWatches = data || [];
  await loadBrands();
  updateKPIs();
  renderTable();
}

async function loadBrands() {
  const brandSet = new Set(DEFAULT_BRANDS);
  adminWatches.forEach((w) => {
    if (w.brand) brandSet.add(w.brand.toUpperCase());
  });

  const { data, error } = await sb.from("brands").select("*").order("name", { ascending: true });
  if (!error && Array.isArray(data)) {
    data.forEach((b) => {
      if (b.name) brandSet.add(b.name.toUpperCase());
    });
  }

  adminBrands = Array.from(brandSet).sort();
  syncBrandSelects();
}

function syncBrandSelects() {
  const filterSel = document.getElementById("adminBrandFilter");
  const formSel = document.getElementById("fBrand");
  const prevFilter = filterSel?.value || "ALL";
  const prevForm = formSel?.value || adminBrands[0];

  if (filterSel) {
    filterSel.innerHTML =
      `<option value="ALL">Todas las marcas</option>` +
      adminBrands.map((b) => `<option value="${b}">${b}</option>`).join("");
    filterSel.value = adminBrands.includes(prevFilter) ? prevFilter : "ALL";
  }

  if (formSel) {
    formSel.innerHTML = adminBrands.map((b) => `<option value="${b}">${b}</option>`).join("");
    formSel.value = adminBrands.includes(prevForm) ? prevForm : adminBrands[0];
  }
}

function updateKPIs() {
  const total = adminWatches.length;
  const active = adminWatches.filter((w) => w.active).length;
  const offers = adminWatches.filter((w) => w.offer).length;
  const avg = total
    ? Math.round(adminWatches.reduce((acc, w) => acc + Number(w.price || 0), 0) / total)
    : 0;

  document.getElementById("kpiTotal").textContent = total;
  document.getElementById("kpiActive").textContent = active;
  document.getElementById("kpiOffers").textContent = offers;
  document.getElementById("kpiAvgPrice").textContent = formatCOP(avg);
}

function renderTable() {
  const tbody = document.getElementById("adminTableBody");
  const q = document.getElementById("adminSearch").value.toLowerCase().trim();
  const brand = document.getElementById("adminBrandFilter").value;

  const filtered = adminWatches.filter((w) => {
    const matchBrand = brand === "ALL" || w.brand === brand;
    const matchSearch =
      !q ||
      w.name.toLowerCase().includes(q) ||
      w.brand.toLowerCase().includes(q) ||
      (w.stock || "").toLowerCase().includes(q);
    return matchBrand && matchSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="table-empty">No hay relojes registrados con este filtro.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (w) => `
      <tr>
        <td>
          <div class="watch-cell">
            <img src="${w.image_url}" alt="${w.name}" />
            <div>
              <strong>${w.name}</strong>
              <small>${w.brand}</small>
            </div>
          </div>
        </td>
        <td><span class="brand-pill">${w.brand}</span></td>
        <td>
          <strong>${formatCOP(w.price)}</strong>
          ${w.old_price ? `<br><small style="text-decoration:line-through;color:var(--muted)">${formatCOP(w.old_price)}</small>` : ""}
        </td>
        <td>
          <strong>${w.stock_qty ?? 5} uds.</strong>
          ${(w.stock_qty ?? 5) === 0 ? '<br><small style="color:#b42318;font-weight:700;">Agotado</small>' : ""}
        </td>
        <td>
          <button class="status-btn ${w.offer ? "is-on" : ""}" data-toggle-offer="${w.id}">
            ${w.offer ? `-${w.discount || 0}% VIP` : "Normal"}
          </button>
        </td>
        <td>
          <button class="status-btn ${w.active ? "is-on" : ""}" data-toggle-active="${w.id}">
            ${w.active ? "Visible" : "Oculto"}
          </button>
        </td>
        <td class="text-right">
          <div class="row-actions">
            <button class="btn btn-outline-dark btn-sm" data-edit="${w.id}">Editar</button>
            <button class="btn btn-delete btn-sm" data-delete="${w.id}">Eliminar</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function openWatchModal(watch = null) {
  const modal = document.getElementById("watchModal");
  document.getElementById("watchModalTitle").textContent = watch ? "Editar Reloj" : "Nuevo Reloj";
  document.getElementById("watchId").value = watch?.id || "";
  document.getElementById("fBrand").value = watch?.brand || "ROLEX";
  document.getElementById("fName").value = watch?.name || "";
  document.getElementById("fPrice").value = watch?.price ?? "";
  document.getElementById("fOldPrice").value = watch?.old_price ?? "";
  document.getElementById("fDiscount").value = watch?.discount ?? 0;
  document.getElementById("fStockQty").value = watch?.stock_qty ?? 5;

  const img = watch?.image_url || "assets/watch-rolex.svg";
  document.getElementById("fImageUrl").value = img;
  document.getElementById("fImagePreview").src = img;
  document.getElementById("uploadStatus").textContent = "";

  document.getElementById("fDescription").value = watch?.description || "";
  document.getElementById("fOffer").checked = Boolean(watch?.offer);
  document.getElementById("fFeatured").checked = watch ? Boolean(watch.featured) : true;
  document.getElementById("fActive").checked = watch ? Boolean(watch.active) : true;

  modal.classList.remove("hidden");
}

function autoCalculateDiscount() {
  const price = Number(document.getElementById("fPrice").value);
  const oldPrice = Number(document.getElementById("fOldPrice").value);
  if (price > 0 && oldPrice > price) {
    const pct = Math.round(((oldPrice - price) / oldPrice) * 100);
    document.getElementById("fDiscount").value = pct;
  }
}

function bindAdminEvents() {
  // Login
  document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const userInput = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const errEl = document.getElementById("loginError");

    errEl.classList.add("hidden");

    if ((userInput === ADMIN_USER || userInput === "admin@smrelojeria.com") && password === ADMIN_PASS) {
      sessionStorage.setItem(SESSION_KEY, "true");
      await showDashboard({ email: ADMIN_USER });
      return;
    }

    errEl.textContent = "Usuario o contraseña incorrectos.";
    errEl.classList.remove("hidden");
  });

  // Logout
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    showLogin();
  });

  document.getElementById("reloadDataBtn")?.addEventListener("click", loadWatches);

  // Filters
  document.getElementById("adminSearch")?.addEventListener("input", renderTable);
  document.getElementById("adminBrandFilter")?.addEventListener("change", renderTable);

  // Open new watch modal
  document.getElementById("newWatchBtn")?.addEventListener("click", () => openWatchModal());
  document.getElementById("closeWatchModalBtn")?.addEventListener("click", () => {
    document.getElementById("watchModal").classList.add("hidden");
  });
  document.getElementById("cancelWatchBtn")?.addEventListener("click", () => {
    document.getElementById("watchModal").classList.add("hidden");
  });

  // New brand modal
  document.getElementById("newBrandBtn")?.addEventListener("click", () => {
    document.getElementById("bName").value = "";
    document.getElementById("bSubtitle").value = "";
    document.getElementById("brandModal").classList.remove("hidden");
  });
  document.getElementById("closeBrandModalBtn")?.addEventListener("click", () => {
    document.getElementById("brandModal").classList.add("hidden");
  });
  document.getElementById("cancelBrandBtn")?.addEventListener("click", () => {
    document.getElementById("brandModal").classList.add("hidden");
  });

  document.getElementById("brandForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("bName").value.trim().toUpperCase();
    const subtitle = document.getElementById("bSubtitle").value.trim() || "Colección exclusiva";
    if (!name) return;

    const btn = document.getElementById("saveBrandBtn");
    btn.disabled = true;
    btn.textContent = "Guardando...";

    const { error } = await sb.from("brands").insert({ name, subtitle });

    btn.disabled = false;
    btn.textContent = "Guardar Marca";

    if (error && !error.message.includes("duplicate")) {
      showAdminToast(`⚠ ${error.message}`);
      return;
    }

    if (!adminBrands.includes(name)) {
      adminBrands.push(name);
      adminBrands.sort();
      syncBrandSelects();
    }

    document.getElementById("brandModal").classList.add("hidden");
    showAdminToast(`✦ Marca "${name}" agregada`);
  });

  // Auto discount
  document.getElementById("fPrice")?.addEventListener("input", autoCalculateDiscount);
  document.getElementById("fOldPrice")?.addEventListener("input", autoCalculateDiscount);

  // Image preview
  document.getElementById("fImageUrl")?.addEventListener("input", (e) => {
    document.getElementById("fImagePreview").src = e.target.value || "assets/watch-rolex.svg";
  });

  // Upload real photo to Supabase Storage
  document.getElementById("fImageFile")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const status = document.getElementById("uploadStatus");
    status.textContent = "Subiendo foto a Supabase...";

    const ext = file.name.split(".").pop();
    const filePath = `relojes/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error } = await sb.storage.from("watch-images").upload(filePath, file, { upsert: true });
    if (error) {
      status.textContent = `Error al subir: ${error.message}`;
      return;
    }

    const { data: pub } = sb.storage.from("watch-images").getPublicUrl(filePath);
    document.getElementById("fImageUrl").value = pub.publicUrl;
    document.getElementById("fImagePreview").src = pub.publicUrl;
    status.textContent = "✓ Foto subida correctamente";
  });

  // Save (Create or Update)
  document.getElementById("watchForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("watchId").value;
    const oldVal = document.getElementById("fOldPrice").value;

    const payload = {
      brand: document.getElementById("fBrand").value,
      name: document.getElementById("fName").value.trim(),
      price: Number(document.getElementById("fPrice").value),
      old_price: oldVal ? Number(oldVal) : null,
      discount: Number(document.getElementById("fDiscount").value || 0),
      stock_qty: Math.max(0, parseInt(document.getElementById("fStockQty").value || "0", 10)),
      stock: `${Math.max(0, parseInt(document.getElementById("fStockQty").value || "0", 10))} uds.`,
      image_url: document.getElementById("fImageUrl").value.trim(),
      description: document.getElementById("fDescription").value.trim(),
      offer: document.getElementById("fOffer").checked,
      featured: document.getElementById("fFeatured").checked,
      active: document.getElementById("fActive").checked
    };

    const btn = document.getElementById("saveWatchBtn");
    btn.disabled = true;
    btn.textContent = "Guardando...";

    let error;
    if (id) {
      ({ error } = await sb.from("watches").update(payload).eq("id", id));
    } else {
      ({ error } = await sb.from("watches").insert(payload));
    }

    btn.disabled = false;
    btn.textContent = "Guardar Reloj";

    if (error) {
      showAdminToast(`Error: ${error.message}`);
      return;
    }

    document.getElementById("watchModal").classList.add("hidden");
    showAdminToast(id ? "✦ Reloj actualizado en vivo" : "✦ Nuevo reloj publicado");
    await loadWatches();
  });

  // Table row actions
  document.getElementById("adminTableBody")?.addEventListener("click", async (e) => {
    const editId = e.target.closest("[data-edit]")?.dataset.edit;
    if (editId) {
      const watch = adminWatches.find((w) => w.id === editId);
      if (watch) openWatchModal(watch);
      return;
    }

    const delId = e.target.closest("[data-delete]")?.dataset.delete;
    if (delId) {
      const watch = adminWatches.find((w) => w.id === delId);
      if (!confirm(`¿Eliminar "${watch?.name || "este reloj"}" del catálogo?`)) return;
      const { error } = await sb.from("watches").delete().eq("id", delId);
      if (error) {
        showAdminToast(`Error al eliminar: ${error.message}`);
        return;
      }
      showAdminToast("✦ Reloj eliminado");
      await loadWatches();
      return;
    }

    const toggleOfferId = e.target.closest("[data-toggle-offer]")?.dataset.toggleOffer;
    if (toggleOfferId) {
      const watch = adminWatches.find((w) => w.id === toggleOfferId);
      if (!watch) return;
      const { error } = await sb.from("watches").update({ offer: !watch.offer }).eq("id", toggleOfferId);
      if (!error) {
        showAdminToast("✦ Estado de oferta actualizado");
        await loadWatches();
      }
      return;
    }

    const toggleActiveId = e.target.closest("[data-toggle-active]")?.dataset.toggleActive;
    if (toggleActiveId) {
      const watch = adminWatches.find((w) => w.id === toggleActiveId);
      if (!watch) return;
      const { error } = await sb.from("watches").update({ active: !watch.active }).eq("id", toggleActiveId);
      if (!error) {
        showAdminToast("✦ Visibilidad actualizada");
        await loadWatches();
      }
    }
  });
}

let adminToastTimer;
function showAdminToast(msg) {
  const el = document.getElementById("adminToast");
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(adminToastTimer);
  adminToastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
}
