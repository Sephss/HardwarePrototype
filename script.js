/* ============================================================
   GT METAL CORPORATION – ERP SYSTEM SCRIPT
   Pure Vanilla JS, no frameworks, localStorage persistence
   ============================================================ */

"use strict";

// ============================================================
// SAMPLE DATA
// ============================================================
const SEED = {
  settings: {
    companyName: "GT Metal Corporation",
    companyAddress: "Balintawak, Caloocan City, Metro Manila, Philippines",
    taxRate: 12,
    currency: "PHP",
    logo: "",
  },
  products: [
    {
      id: "P001",
      sku: "EM-1X20B",
      name: "Expanded Metal 3mm x 1x2x4x8",
      category: "Expanded Metal",
      unit: "PC",
      cost: 2200,
      price: 3000,
      stock: 42,
      reorder: 10,
    },
    {
      id: "P002",
      sku: "EM-2X30B",
      name: "Expanded Metal 5mm x 2x3x8",
      category: "Expanded Metal",
      unit: "PC",
      cost: 3100,
      price: 4200,
      stock: 7,
      reorder: 15,
    },
    {
      id: "P003",
      sku: "GI-W10",
      name: "GI Wire #10 x 25kg",
      category: "GI Wire",
      unit: "ROLL",
      cost: 1800,
      price: 2400,
      stock: 30,
      reorder: 20,
    },
    {
      id: "P004",
      sku: "GI-W16",
      name: "GI Wire #16 x 50kg",
      category: "GI Wire",
      unit: "ROLL",
      cost: 3400,
      price: 4600,
      stock: 3,
      reorder: 10,
    },
    {
      id: "P005",
      sku: "CHK-P14",
      name: "Checkered Plate 1/4 x 4x8",
      category: "Checkered Plate",
      unit: "PC",
      cost: 4500,
      price: 6200,
      stock: 18,
      reorder: 8,
    },
    {
      id: "P006",
      sku: "CHK-P316",
      name: "Checkered Plate 3/16 x 4x8",
      category: "Checkered Plate",
      unit: "PC",
      cost: 3600,
      price: 4900,
      stock: 24,
      reorder: 8,
    },
    {
      id: "P007",
      sku: "MS-HR-3",
      name: "MS Sheet Hot Rolled 3mm x 4x8",
      category: "Mild Steel Sheet",
      unit: "PC",
      cost: 2800,
      price: 3800,
      stock: 11,
      reorder: 12,
    },
    {
      id: "P008",
      sku: "MS-HR-6",
      name: "MS Sheet Hot Rolled 6mm x 4x8",
      category: "Mild Steel Sheet",
      unit: "PC",
      cost: 5200,
      price: 7100,
      stock: 6,
      reorder: 10,
    },
    {
      id: "P009",
      sku: "ANGLE-2",
      name: "Angle Bar 2x2x1/4 x 6m",
      category: "Angle Bar",
      unit: "LGT",
      cost: 680,
      price: 940,
      stock: 60,
      reorder: 30,
    },
    {
      id: "P010",
      sku: "ANGLE-3",
      name: "Angle Bar 3x3x1/4 x 6m",
      category: "Angle Bar",
      unit: "LGT",
      cost: 980,
      price: 1350,
      stock: 45,
      reorder: 25,
    },
  ],
  customers: [
    {
      id: "C001",
      code: "XYZ-999",
      name: "XYZ Builders Inc.",
      contact: "Peter Parker",
      email: "peter@xyzbuilders.com",
      phone: "0919-555-4444",
      address: "123 Quezon Ave, Quezon City",
    },
    {
      id: "C002",
      code: "ABC-101",
      name: "ABC Construction Corp.",
      contact: "Maria Santos",
      email: "maria@abccc.com",
      phone: "0918-222-3333",
      address: "45 Rizal St, Makati City",
    },
    {
      id: "C003",
      code: "LMN-202",
      name: "LMN Hardware Trading",
      contact: "Jose Reyes",
      email: "jose@lmnhardware.com",
      phone: "0917-888-7777",
      address: "78 Shaw Blvd, Mandaluyong",
    },
    {
      id: "C004",
      code: "PQR-303",
      name: "PQR Steel Works",
      contact: "Ana Cruz",
      email: "ana@pqrsteel.com",
      phone: "0916-444-5555",
      address: "56 EDSA, Pasay City",
    },
  ],
  suppliers: [
    {
      id: "S001",
      code: "SUP-001",
      name: "Manila Steel Inc.",
      contact: "Ben Tan",
      email: "ben@manilasteel.com",
      phone: "0922-111-2222",
      address: "Caloocan City",
    },
    {
      id: "S002",
      code: "SUP-002",
      name: "PhilMetal Corp",
      contact: "Cathy Go",
      email: "cathy@philmetal.com",
      phone: "0933-444-5555",
      address: "Valenzuela City",
    },
    {
      id: "S003",
      code: "SUP-003",
      name: "SteelPlus Trading",
      contact: "Dan Lim",
      email: "dan@steelplus.com",
      phone: "0944-777-8888",
      address: "Malabon City",
    },
  ],
  purchases: [
    {
      id: "PO001",
      supplier: "Manila Steel Inc.",
      date: "2026-06-01",
      items: [
        { product: "P001", qty: 50, cost: 2200 },
        { product: "P003", qty: 20, cost: 1800 },
      ],
      status: "Posted",
      total: 146000,
    },
    {
      id: "PO002",
      supplier: "PhilMetal Corp",
      date: "2026-06-08",
      items: [
        { product: "P005", qty: 30, cost: 4500 },
        { product: "P006", qty: 20, cost: 3600 },
      ],
      status: "Open",
      total: 207000,
    },
    {
      id: "PO003",
      supplier: "SteelPlus Trading",
      date: "2026-06-12",
      items: [{ product: "P009", qty: 100, cost: 680 }],
      status: "Posted",
      total: 68000,
    },
  ],
  sales: [
    {
      id: "SI001",
      customer: "C001",
      date: "2026-06-02",
      items: [{ product: "P001", qty: 20, price: 3000 }],
      discount: 0,
      tax: 12,
      total: 67200,
      status: "Posted",
    },
    {
      id: "SI002",
      customer: "C002",
      date: "2026-06-05",
      items: [
        { product: "P005", qty: 10, price: 6200 },
        { product: "P009", qty: 20, price: 940 },
      ],
      discount: 500,
      tax: 12,
      total: 80304,
      status: "Posted",
    },
    {
      id: "SI003",
      customer: "C003",
      date: "2026-06-10",
      items: [{ product: "P003", qty: 15, price: 2400 }],
      discount: 0,
      tax: 12,
      total: 40320,
      status: "Open",
    },
    {
      id: "SI004",
      customer: "C004",
      date: "2026-06-15",
      items: [{ product: "P007", qty: 8, price: 3800 }],
      discount: 0,
      tax: 12,
      total: 34048,
      status: "Open",
    },
  ],
  quotations: [
    {
      id: "Q001",
      customer: "C001",
      date: "2026-05-28",
      validUntil: "2026-06-28",
      items: [
        { product: "P001", qty: 30, price: 3000 },
        { product: "P002", qty: 10, price: 4200 },
      ],
      total: 132000,
      status: "Open",
    },
    {
      id: "Q002",
      customer: "C002",
      date: "2026-06-01",
      validUntil: "2026-07-01",
      items: [{ product: "P005", qty: 15, price: 6200 }],
      total: 93000,
      status: "Pending",
    },
  ],
  deliveries: [
    {
      id: "DR001",
      customer: "C001",
      saleId: "SI001",
      date: "2026-06-04",
      driver: "Rodrigo Cruz",
      plate: "ABD-1234",
      status: "Delivered",
      remarks: "",
    },
    {
      id: "DR002",
      customer: "C002",
      saleId: "SI002",
      date: "2026-06-07",
      driver: "Carlo Bautista",
      plate: "XYZ-9876",
      status: "Delivered",
      remarks: "",
    },
    {
      id: "DR003",
      customer: "C003",
      saleId: "SI003",
      date: "2026-06-14",
      driver: "Mark Santos",
      plate: "LMN-5555",
      status: "In Transit",
      remarks: "",
    },
    {
      id: "DR004",
      customer: "C004",
      saleId: "SI004",
      date: "2026-06-20",
      driver: "Jun Rivera",
      plate: "PQR-3030",
      status: "Pending",
      remarks: "",
    },
  ],
};

// ============================================================
// STATE
// ============================================================
let DB = {};
let currentPage = "dashboard";

// ============================================================
// INIT
// ============================================================
function init() {
  // Load or seed data
  const saved = localStorage.getItem("gtmc_db");
  if (saved) {
    try {
      DB = JSON.parse(saved);
    } catch (e) {
      DB = deepClone(SEED);
    }
  } else {
    DB = deepClone(SEED);
    saveDB();
  }
  navigate("dashboard");
  openFirstGroups();
}

function openFirstGroups() {
  document.querySelectorAll(".nav-group-header").forEach((h, i) => {
    if (i === 0) toggleGroup(h);
  });
}

function saveDB() {
  localStorage.setItem("gtmc_db", JSON.stringify(DB));
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// ============================================================
// NAVIGATION
// ============================================================
function navigate(page) {
  currentPage = page;
  document.querySelectorAll(".nav-item").forEach((el) => {
    el.classList.toggle("active", el.dataset.page === page);
  });
  const titles = {
    dashboard: "Dashboard",
    sales: "Sales Orders",
    quotations: "Quotations",
    customers: "Customers",
    accounting: "Accounting Overview",
    receivables: "Accounts Receivable",
    payables: "Accounts Payable",
    inventory: "Inventory – Products",
    pricelist: "Price Lists",
    purchasing: "Purchase Orders",
    suppliers: "Suppliers",
    deliveries: "Deliveries",
    reports: "Reports",
    settings: "Settings",
  };
  document.getElementById("pageTitle").textContent = titles[page] || page;
  renderPage(page);
}

function toggleGroup(header) {
  header.classList.toggle("open");
  const items = header.nextElementSibling;
  if (items) items.classList.toggle("open");
}

function toggleSidebar() {
  const sb = document.getElementById("sidebar");
  sb.classList.toggle("collapsed");
}

// ============================================================
// PAGE RENDERER
// ============================================================
function renderPage(page) {
  const content = document.getElementById("pageContent");
  const renderers = {
    dashboard: renderDashboard,
    inventory: renderInventory,
    purchasing: renderPurchasing,
    sales: renderSales,
    quotations: renderQuotations,
    customers: renderCustomers,
    suppliers: renderSuppliers,
    pricelist: renderPricelist,
    deliveries: renderDeliveries,
    accounting: renderAccounting,
    receivables: renderReceivables,
    payables: renderPayables,
    reports: renderReports,
    settings: renderSettings,
  };
  if (renderers[page]) {
    content.innerHTML = renderers[page]();
    attachPageEvents(page);
  } else {
    content.innerHTML = `<div class="empty-state"><div class="empty-icon">🔧</div><div class="empty-title">Page Under Construction</div></div>`;
  }
}

// ============================================================
// HELPERS
// ============================================================
function fmt(n) {
  return Number(n).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
function fmtDate(d) {
  if (!d) return "";
  const dt = new Date(d);
  if (isNaN(dt)) return d;
  return dt.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}
function genId(prefix, list) {
  const n = (list.length + 1).toString().padStart(3, "0");
  return prefix + n;
}
function getCustomer(id) {
  return DB.customers.find((c) => c.id === id) || {};
}
function getProduct(id) {
  return DB.products.find((p) => p.id === id) || {};
}
function calcSaleTotal(items, discount, tax) {
  const sub = items.reduce((s, i) => s + i.qty * i.price, 0);
  const taxAmt = (sub - discount) * (tax / 100);
  return sub - discount + taxAmt;
}

// ============================================================
// DASHBOARD
// ============================================================
function renderDashboard() {
  const totalProducts = DB.products.length;
  const totalInvValue = DB.products.reduce((s, p) => s + p.stock * p.cost, 0);
  const pendingQuotes = DB.quotations.filter(
    (q) => q.status === "Open" || q.status === "Pending",
  ).length;
  const monthlySales = DB.sales.reduce((s, i) => s + i.total, 0);
  const outDeliveries = DB.deliveries.filter(
    (d) => d.status !== "Delivered",
  ).length;
  const ar = DB.sales
    .filter((s) => s.status === "Open")
    .reduce((s, i) => s + i.total, 0);
  const lowStock = DB.products.filter((p) => p.stock <= p.reorder);

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const salesData = [82000, 126000, 94000, 155000, 178000, monthlySales];
  const maxVal = Math.max(...salesData);

  return `
  <div class="kpi-grid">
    <div class="kpi-card kpi-accent">
      <div class="kpi-label">Total Products</div>
      <div class="kpi-value">${totalProducts}</div>
      <div class="kpi-sub">Active SKUs in stock</div>
    </div>
    <div class="kpi-card kpi-green">
      <div class="kpi-label">Inventory Value</div>
      <div class="kpi-value">₱${fmt(totalInvValue)}</div>
      <div class="kpi-sub">At cost price</div>
    </div>
    <div class="kpi-card kpi-yellow">
      <div class="kpi-label">Pending Quotations</div>
      <div class="kpi-value">${pendingQuotes}</div>
      <div class="kpi-sub">Awaiting approval</div>
    </div>
    <div class="kpi-card kpi-accent">
      <div class="kpi-label">Monthly Sales</div>
      <div class="kpi-value">₱${fmt(monthlySales)}</div>
      <div class="kpi-sub">June 2026</div>
    </div>
    <div class="kpi-card kpi-blue">
      <div class="kpi-label">Outstanding Deliveries</div>
      <div class="kpi-value">${outDeliveries}</div>
      <div class="kpi-sub">Pending / In Transit</div>
    </div>
    <div class="kpi-card kpi-yellow">
      <div class="kpi-label">Accounts Receivable</div>
      <div class="kpi-value">₱${fmt(ar)}</div>
      <div class="kpi-sub">Open invoices</div>
    </div>
  </div>

  <div class="dash-grid">
    <div class="card">
      <div class="card-header">
        <span class="card-title"><span class="ct-icon">📊</span> Monthly Sales Chart (2026)</span>
      </div>
      <div class="card-body">
        <div class="chart-bars">
          ${salesData
            .map(
              (v, i) => `
            <div class="chart-bar-wrap">
              <div class="chart-bar${i === 5 ? " alt" : ""}" style="height:${Math.round((v / maxVal) * 110)}px" title="₱${fmt(v)}"></div>
              <span class="chart-month">${months[i]}</span>
            </div>
          `,
            )
            .join("")}
        </div>
        <div style="margin-top:12px; display:flex; gap:14px; font-size:11px; color:var(--text-muted);">
          <span><span style="display:inline-block;width:10px;height:10px;background:var(--accent);border-radius:2px;margin-right:4px;"></span>Prior Months</span>
          <span><span style="display:inline-block;width:10px;height:10px;background:var(--blue);border-radius:2px;margin-right:4px;"></span>Current Month</span>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header">
        <span class="card-title"><span class="ct-icon">⚠️</span> Low Stock Alerts</span>
        <span class="badge-status badge-overdue">${lowStock.length}</span>
      </div>
      <div class="card-body" style="padding:8px 16px;">
        <div class="low-stock-list">
          ${
            lowStock.length
              ? lowStock
                  .map(
                    (p) => `
            <div class="low-stock-item">
              <div>
                <div class="ls-name">${p.name}</div>
                <div class="ls-qty">${p.sku} · Reorder: ${p.reorder}</div>
              </div>
              <span class="badge-status badge-low">${p.stock} left</span>
            </div>
          `,
                  )
                  .join("")
              : '<div class="empty-state" style="padding:24px;"><div class="empty-icon">✅</div><div class="empty-title">All items are well-stocked</div></div>'
          }
        </div>
      </div>
    </div>
  </div>

  <div class="card" style="margin-top:16px;">
    <div class="card-header">
      <span class="card-title"><span class="ct-icon">🧾</span> Recent Transactions</span>
      <button class="btn btn-sm btn-secondary" onclick="navigate('sales')">View All</button>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Invoice #</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
        <tbody>
          ${DB.sales
            .slice()
            .reverse()
            .map(
              (s) => `
            <tr>
              <td><strong>${s.id}</strong></td>
              <td>${getCustomer(s.customer).name || "-"}</td>
              <td>${fmtDate(s.date)}</td>
              <td class="num">₱${fmt(s.total)}</td>
              <td><span class="badge-status badge-${s.status.toLowerCase()}">${s.status}</span></td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

// ============================================================
// INVENTORY
// ============================================================
function renderInventory(filter = "") {
  let products = DB.products;
  if (filter) {
    const q = filter.toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }
  return `
  <div class="page-header">
    <div><div class="page-header-title">Products</div><div class="page-header-sub">${DB.products.length} SKUs · ${DB.products.reduce((s, p) => s + p.stock, 0)} total units in stock</div></div>
    <div class="page-header-actions">
      <button class="btn btn-primary" onclick="openProductModal()">+ Add Product</button>
    </div>
  </div>
  <div class="toolbar">
    <div class="search-box">
      <span class="search-icon">🔍</span>
      <input type="text" id="invSearch" placeholder="Search SKU, name, category…" value="${filter}" oninput="debounceSearch(this.value,'inventory')">
    </div>
  </div>
  <div class="card">
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>SKU</th><th>Product Name</th><th>Category</th><th>Unit</th>
            <th class="num">Cost</th><th class="num">Price</th><th class="num">Stock</th><th>Reorder</th><th>Stock Value</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${
            products.length
              ? products
                  .map(
                    (p) => `
            <tr>
              <td><code style="font-size:11px;background:#f3f4f6;padding:2px 5px;border-radius:3px;">${p.sku}</code></td>
              <td><strong>${p.name}</strong></td>
              <td>${p.category}</td>
              <td>${p.unit}</td>
              <td class="num">₱${fmt(p.cost)}</td>
              <td class="num">₱${fmt(p.price)}</td>
              <td class="num"><strong>${p.stock}</strong></td>
              <td class="num">${p.reorder}</td>
              <td class="num">₱${fmt(p.stock * p.cost)}</td>
              <td><span class="badge-status ${p.stock <= p.reorder ? "badge-low" : "badge-ok"}">${p.stock <= p.reorder ? "Low Stock" : "In Stock"}</span></td>
              <td>
                <button class="action-btn edit" title="Edit" onclick="openProductModal('${p.id}')">✏️</button>
                <button class="action-btn delete" title="Delete" onclick="deleteProduct('${p.id}')">🗑️</button>
              </td>
            </tr>
          `,
                  )
                  .join("")
              : '<tr><td colspan="11"><div class="empty-state"><div class="empty-icon">📦</div><div class="empty-title">No products found</div></div></td></tr>'
          }
        </tbody>
      </table>
    </div>
  </div>`;
}

function attachPageEvents(page) {
  // All event binding is inline via onclick; nothing extra needed here for most pages.
  // Search debounce is handled globally.
}

let searchTimer = null;
function debounceSearch(val, page) {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    if (page === "inventory")
      document.getElementById("pageContent").innerHTML = renderInventory(val);
    if (page === "customers")
      document.getElementById("pageContent").innerHTML = renderCustomers(val);
    if (page === "suppliers")
      document.getElementById("pageContent").innerHTML = renderSuppliers(val);
    if (page === "pricelist")
      document.getElementById("pageContent").innerHTML = renderPricelist(val);
  }, 250);
}

function openProductModal(id) {
  const product = id ? DB.products.find((p) => p.id === id) : null;
  const title = product ? "Edit Product" : "Add Product";
  const html = `
    <div class="form-grid cols-3">
      <div class="form-group">
        <label>SKU *</label>
        <input id="f-sku" value="${product ? product.sku : ""}" placeholder="EM-1X20B">
      </div>
      <div class="form-group span-2">
        <label>Product Name *</label>
        <input id="f-name" value="${product ? product.name : ""}" placeholder="Expanded Metal 3mm…">
      </div>
      <div class="form-group">
        <label>Category</label>
        <input id="f-cat" value="${product ? product.category : ""}" placeholder="Expanded Metal">
      </div>
      <div class="form-group">
        <label>Unit</label>
        <select id="f-unit">
          ${["PC", "ROLL", "LGT", "BUNDLE", "KG", "BOX", "SET"].map((u) => `<option ${product && product.unit === u ? "selected" : ""}>${u}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label>Cost Price (₱)</label>
        <input id="f-cost" type="number" value="${product ? product.cost : ""}" placeholder="0.00">
      </div>
      <div class="form-group">
        <label>Selling Price (₱)</label>
        <input id="f-price" type="number" value="${product ? product.price : ""}" placeholder="0.00">
      </div>
      <div class="form-group">
        <label>Stock Quantity</label>
        <input id="f-stock" type="number" value="${product ? product.stock : ""}" placeholder="0">
      </div>
      <div class="form-group">
        <label>Reorder Level</label>
        <input id="f-reorder" type="number" value="${product ? product.reorder : ""}" placeholder="10">
      </div>
    </div>`;
  openModal(title, html, [
    {
      label: product ? "Save Changes" : "Add Product",
      cls: "btn-primary",
      action: () => saveProduct(id),
    },
    { label: "Cancel", cls: "btn-secondary", action: closeModal },
  ]);
}

function saveProduct(id) {
  const sku = v("f-sku"),
    name = v("f-name"),
    cat = v("f-cat"),
    unit = v("f-unit");
  const cost = parseFloat(v("f-cost")) || 0,
    price = parseFloat(v("f-price")) || 0;
  const stock = parseInt(v("f-stock")) || 0,
    reorder = parseInt(v("f-reorder")) || 0;
  if (!sku || !name) {
    toast("SKU and name are required", "error");
    return;
  }
  if (id) {
    const idx = DB.products.findIndex((p) => p.id === id);
    DB.products[idx] = {
      ...DB.products[idx],
      sku,
      name,
      category: cat,
      unit,
      cost,
      price,
      stock,
      reorder,
    };
    toast("Product updated", "success");
  } else {
    DB.products.push({
      id: genId("P", DB.products),
      sku,
      name,
      category: cat,
      unit,
      cost,
      price,
      stock,
      reorder,
    });
    toast("Product added", "success");
  }
  saveDB();
  closeModal();
  renderPage("inventory");
}

function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;
  DB.products = DB.products.filter((p) => p.id !== id);
  saveDB();
  toast("Product deleted", "info");
  renderPage("inventory");
}

// ============================================================
// PURCHASING
// ============================================================
function renderPurchasing() {
  const total = DB.purchases.reduce((s, p) => s + p.total, 0);
  return `
  <div class="page-header">
    <div><div class="page-header-title">Purchase Orders</div><div class="page-header-sub">${DB.purchases.length} orders · ₱${fmt(total)} total value</div></div>
    <div class="page-header-actions">
      <button class="btn btn-primary" onclick="openPOModal()">+ Create PO</button>
    </div>
  </div>
  <div class="kpi-grid" style="grid-template-columns:repeat(3,1fr);">
    <div class="kpi-card kpi-accent"><div class="kpi-label">Total POs</div><div class="kpi-value">${DB.purchases.length}</div></div>
    <div class="kpi-card kpi-green"><div class="kpi-label">Posted</div><div class="kpi-value">${DB.purchases.filter((p) => p.status === "Posted").length}</div></div>
    <div class="kpi-card kpi-blue"><div class="kpi-label">Open</div><div class="kpi-value">${DB.purchases.filter((p) => p.status === "Open").length}</div></div>
  </div>
  <div class="card">
    <div class="table-wrap">
      <table>
        <thead><tr><th>PO #</th><th>Supplier</th><th>Date</th><th>Items</th><th class="num">Total Amount</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${DB.purchases
            .map(
              (po) => `
            <tr>
              <td><strong>${po.id}</strong></td>
              <td>${po.supplier}</td>
              <td>${fmtDate(po.date)}</td>
              <td>${po.items.length} item(s)</td>
              <td class="num">₱${fmt(po.total)}</td>
              <td><span class="badge-status badge-${po.status.toLowerCase()}">${po.status}</span></td>
              <td>
                <button class="action-btn view" title="View" onclick="viewPO('${po.id}')">👁️</button>
                <button class="action-btn print" title="Print" onclick="printPO('${po.id}')">🖨️</button>
                <button class="action-btn delete" title="Delete" onclick="deletePO('${po.id}')">🗑️</button>
              </td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

function openPOModal() {
  const supplierOpts = DB.suppliers
    .map((s) => `<option value="${s.name}">${s.name}</option>`)
    .join("");
  const productOpts = DB.products
    .map(
      (p) =>
        `<option value="${p.id}" data-cost="${p.cost}">${p.sku} – ${p.name}</option>`,
    )
    .join("");
  const html = `
    <div class="form-grid">
      <div class="form-group">
        <label>PO Number</label>
        <input id="po-num" value="${genId("PO", DB.purchases)}" readonly>
      </div>
      <div class="form-group">
        <label>Date</label>
        <input id="po-date" type="date" value="${new Date().toISOString().split("T")[0]}">
      </div>
      <div class="form-group span-2">
        <label>Supplier *</label>
        <select id="po-supplier">${supplierOpts}</select>
      </div>
    </div>
    <div class="divider"></div>
    <div style="font-weight:700;font-size:12px;margin-bottom:10px;color:var(--text-secondary);">ORDER ITEMS</div>
    <div id="po-items-wrap"></div>
    <button class="btn btn-secondary btn-sm" style="margin-top:8px;" onclick="addPOItem('${productOpts.replace(/'/g, "\\'")}')">+ Add Item</button>
    <div class="divider"></div>
    <div style="text-align:right;font-weight:800;font-size:14px;" id="po-total-disp">Total: ₱0.00</div>`;
  openModal(
    "Create Purchase Order",
    html,
    [
      { label: "Save PO", cls: "btn-primary", action: savePO },
      { label: "Cancel", cls: "btn-secondary", action: closeModal },
    ],
    "modal-lg",
  );
  addPOItem(productOpts);
}

let poItemCount = 0;
function addPOItem(productOpts) {
  poItemCount++;
  const row = document.createElement("div");
  row.id = `po-item-${poItemCount}`;
  row.style.cssText =
    "display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:8px;margin-bottom:8px;align-items:center;";
  row.innerHTML = `
    <select class="po-product" onchange="updatePOTotal()">${productOpts}</select>
    <input type="number" class="po-qty" placeholder="Qty" value="1" min="1" oninput="updatePOTotal()">
    <input type="number" class="po-cost" placeholder="Unit Cost" oninput="updatePOTotal()">
    <button class="btn btn-danger btn-icon" onclick="this.parentElement.remove();updatePOTotal();">✕</button>`;
  document.getElementById("po-items-wrap").appendChild(row);
  // Auto-fill cost
  row.querySelector(".po-product").addEventListener("change", function () {
    const cost = this.selectedOptions[0].dataset.cost;
    row.querySelector(".po-cost").value = cost;
    updatePOTotal();
  });
  const firstOpt = row.querySelector(".po-product").selectedOptions[0];
  if (firstOpt)
    row.querySelector(".po-cost").value = firstOpt.dataset.cost || "";
  updatePOTotal();
}

function updatePOTotal() {
  let total = 0;
  document.querySelectorAll("#po-items-wrap > div").forEach((row) => {
    const qty = parseFloat(row.querySelector(".po-qty")?.value) || 0;
    const cost = parseFloat(row.querySelector(".po-cost")?.value) || 0;
    total += qty * cost;
  });
  const disp = document.getElementById("po-total-disp");
  if (disp) disp.textContent = `Total: ₱${fmt(total)}`;
}

function savePO() {
  const num = v("po-num"),
    supplier = v("po-supplier"),
    date = v("po-date");
  const items = [];
  let total = 0;
  document.querySelectorAll("#po-items-wrap > div").forEach((row) => {
    const product = row.querySelector(".po-product")?.value;
    const qty = parseFloat(row.querySelector(".po-qty")?.value) || 0;
    const cost = parseFloat(row.querySelector(".po-cost")?.value) || 0;
    if (product && qty > 0) {
      items.push({ product, qty, cost });
      total += qty * cost;
    }
  });
  if (!supplier || items.length === 0) {
    toast("Fill in supplier and at least one item", "error");
    return;
  }
  DB.purchases.push({ id: num, supplier, date, items, total, status: "Open" });
  saveDB();
  closeModal();
  toast("Purchase Order created", "success");
  renderPage("purchasing");
}

function viewPO(id) {
  const po = DB.purchases.find((p) => p.id === id);
  if (!po) return;
  const html = `
    <div class="meta-pair"><span class="lbl">PO Number:</span><strong>${po.id}</strong></div>
    <div class="meta-pair"><span class="lbl">Supplier:</span>${po.supplier}</div>
    <div class="meta-pair"><span class="lbl">Date:</span>${fmtDate(po.date)}</div>
    <div class="meta-pair"><span class="lbl">Status:</span><span class="badge-status badge-${po.status.toLowerCase()}">${po.status}</span></div>
    <div class="divider"></div>
    <table><thead><tr><th>Product</th><th class="num">Qty</th><th class="num">Unit Cost</th><th class="num">Total</th></tr></thead>
    <tbody>${po.items
      .map((i) => {
        const p = getProduct(i.product);
        return `<tr><td>${p.name || i.product}</td><td class="num">${i.qty}</td><td class="num">₱${fmt(i.cost)}</td><td class="num">₱${fmt(i.qty * i.cost)}</td></tr>`;
      })
      .join("")}</tbody></table>
    <div class="doc-totals" style="margin-top:12px;"><div class="doc-totals-block">
      <div class="doc-total-row grand"><span>Grand Total</span><span>₱${fmt(po.total)}</span></div>
    </div></div>`;
  openModal(`Purchase Order – ${po.id}`, html, [
    {
      label: "Post PO",
      cls: "btn-primary",
      action: () => {
        po.status = "Posted";
        saveDB();
        closeModal();
        renderPage("purchasing");
        toast("PO posted", "success");
      },
    },
    { label: "Close", cls: "btn-secondary", action: closeModal },
  ]);
}

function printPO(id) {
  const po = DB.purchases.find((p) => p.id === id);
  if (!po) return;
  const rows = po.items
    .map((i) => {
      const p = getProduct(i.product);
      return `<tr><td>${p.sku || i.product}</td><td>${p.name || ""}</td><td style="text-align:right">${i.qty}</td><td style="text-align:right">₱${fmt(i.cost)}</td><td style="text-align:right">₱${fmt(i.qty * i.cost)}</td></tr>`;
    })
    .join("");
  const w = window.open("", "_blank");
  w.document
    .write(`<html><head><title>PO ${po.id}</title><style>body{font-family:sans-serif;padding:32px;font-size:13px}table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #eee}th{background:#1f2937;color:white}h1{color:#dc2626}</style></head><body>
    <h1>${DB.settings.companyName}</h1><p>${DB.settings.companyAddress}</p><hr>
    <h2>PURCHASE ORDER – ${po.id}</h2><p><b>Supplier:</b> ${po.supplier} &nbsp;&nbsp; <b>Date:</b> ${fmtDate(po.date)} &nbsp;&nbsp; <b>Status:</b> ${po.status}</p>
    <table><thead><tr><th>SKU</th><th>Description</th><th>Qty</th><th>Unit Cost</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table>
    <p style="text-align:right;font-size:16px;font-weight:bold;margin-top:16px;">Grand Total: ₱${fmt(po.total)}</p>
    <script>window.print();<\/script></body></html>`);
}

function deletePO(id) {
  if (!confirm("Delete this purchase order?")) return;
  DB.purchases = DB.purchases.filter((p) => p.id !== id);
  saveDB();
  toast("PO deleted", "info");
  renderPage("purchasing");
}

// ============================================================
// SALES
// ============================================================
function renderSales() {
  const total = DB.sales.reduce((s, i) => s + i.total, 0);
  return `
  <div class="page-header">
    <div><div class="page-header-title">Sales Orders</div><div class="page-header-sub">${DB.sales.length} invoices · ₱${fmt(total)} total</div></div>
    <div class="page-header-actions">
      <button class="btn btn-primary" onclick="openSaleModal()">+ Create Invoice</button>
    </div>
  </div>
  <div class="card">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Invoice #</th><th>Customer</th><th>Date</th><th>Items</th><th class="num">Discount</th><th class="num">Tax</th><th class="num">Total</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${DB.sales
            .map(
              (s) => `
            <tr>
              <td><strong>${s.id}</strong></td>
              <td>${getCustomer(s.customer).name || s.customer}</td>
              <td>${fmtDate(s.date)}</td>
              <td>${s.items.length} item(s)</td>
              <td class="num">₱${fmt(s.discount || 0)}</td>
              <td class="num">${s.tax}%</td>
              <td class="num"><strong>₱${fmt(s.total)}</strong></td>
              <td><span class="badge-status badge-${s.status.toLowerCase()}">${s.status}</span></td>
              <td>
                <button class="action-btn view" onclick="printInvoice('${s.id}')">🖨️</button>
                <button class="action-btn delete" onclick="deleteSale('${s.id}')">🗑️</button>
              </td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

function openSaleModal() {
  const custOpts = DB.customers
    .map((c) => `<option value="${c.id}">${c.name}</option>`)
    .join("");
  const productOpts = DB.products
    .map(
      (p) =>
        `<option value="${p.id}" data-price="${p.price}">${p.sku} – ${p.name}</option>`,
    )
    .join("");
  const taxRate = DB.settings.taxRate;
  const html = `
    <div class="form-grid">
      <div class="form-group"><label>Invoice #</label><input id="si-num" value="${genId("SI", DB.sales)}" readonly></div>
      <div class="form-group"><label>Date</label><input id="si-date" type="date" value="${new Date().toISOString().split("T")[0]}"></div>
      <div class="form-group span-2"><label>Customer *</label><select id="si-cust">${custOpts}</select></div>
      <div class="form-group"><label>Discount (₱)</label><input id="si-disc" type="number" value="0" oninput="updateSaleTotal()"></div>
      <div class="form-group"><label>Tax Rate (%)</label><input id="si-tax" type="number" value="${taxRate}" oninput="updateSaleTotal()"></div>
    </div>
    <div class="divider"></div>
    <div style="font-weight:700;font-size:12px;margin-bottom:10px;color:var(--text-secondary);">SALE ITEMS</div>
    <div id="si-items-wrap"></div>
    <button class="btn btn-secondary btn-sm" style="margin-top:8px;" onclick="addSaleItem('${productOpts.replace(/'/g, "\\'")}')">+ Add Item</button>
    <div class="divider"></div>
    <div id="si-total-disp" style="text-align:right;font-weight:800;font-size:14px;">Total: ₱0.00</div>`;
  openModal(
    "Create Sales Invoice",
    html,
    [
      { label: "Save Invoice", cls: "btn-primary", action: saveSale },
      { label: "Cancel", cls: "btn-secondary", action: closeModal },
    ],
    "modal-lg",
  );
  addSaleItem(productOpts);
}

function addSaleItem(productOpts) {
  const row = document.createElement("div");
  row.style.cssText =
    "display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:8px;margin-bottom:8px;align-items:center;";
  row.innerHTML = `
    <select class="si-product" onchange="updateSaleTotal()">${productOpts}</select>
    <input type="number" class="si-qty" placeholder="Qty" value="1" min="1" oninput="updateSaleTotal()">
    <input type="number" class="si-price" placeholder="Unit Price" oninput="updateSaleTotal()">
    <button class="btn btn-danger btn-icon" onclick="this.parentElement.remove();updateSaleTotal();">✕</button>`;
  document.getElementById("si-items-wrap").appendChild(row);
  row.querySelector(".si-product").addEventListener("change", function () {
    row.querySelector(".si-price").value =
      this.selectedOptions[0].dataset.price || "";
    updateSaleTotal();
  });
  const firstOpt = row.querySelector(".si-product").selectedOptions[0];
  if (firstOpt)
    row.querySelector(".si-price").value = firstOpt.dataset.price || "";
  updateSaleTotal();
}

function updateSaleTotal() {
  let sub = 0;
  document.querySelectorAll("#si-items-wrap > div").forEach((row) => {
    const qty = parseFloat(row.querySelector(".si-qty")?.value) || 0;
    const price = parseFloat(row.querySelector(".si-price")?.value) || 0;
    sub += qty * price;
  });
  const disc = parseFloat(v("si-disc")) || 0;
  const tax = parseFloat(v("si-tax")) || 0;
  const total = (sub - disc) * (1 + tax / 100);
  const el = document.getElementById("si-total-disp");
  if (el)
    el.textContent = `Subtotal: ₱${fmt(sub)} | Discount: ₱${fmt(disc)} | Tax: ₱${fmt(((sub - disc) * tax) / 100)} | Total: ₱${fmt(total)}`;
}

function saveSale() {
  const num = v("si-num"),
    cust = v("si-cust"),
    date = v("si-date");
  const disc = parseFloat(v("si-disc")) || 0;
  const tax = parseFloat(v("si-tax")) || 0;
  const items = [];
  let sub = 0;
  document.querySelectorAll("#si-items-wrap > div").forEach((row) => {
    const product = row.querySelector(".si-product")?.value;
    const qty = parseFloat(row.querySelector(".si-qty")?.value) || 0;
    const price = parseFloat(row.querySelector(".si-price")?.value) || 0;
    if (product && qty > 0) {
      items.push({ product, qty, price });
      sub += qty * price;
    }
  });
  if (!cust || items.length === 0) {
    toast("Fill in customer and items", "error");
    return;
  }
  const total = (sub - disc) * (1 + tax / 100);
  DB.sales.push({
    id: num,
    customer: cust,
    date,
    items,
    discount: disc,
    tax,
    total,
    status: "Open",
  });
  saveDB();
  closeModal();
  toast("Invoice created", "success");
  renderPage("sales");
}

function printInvoice(id) {
  const s = DB.sales.find((x) => x.id === id);
  if (!s) return;
  const cust = getCustomer(s.customer);
  const sub = s.items.reduce((a, i) => a + i.qty * i.price, 0);
  const taxAmt = (sub - (s.discount || 0)) * (s.tax / 100);
  const rows = s.items
    .map((i) => {
      const p = getProduct(i.product);
      return `<tr><td>${p.sku}</td><td>${p.name}</td><td style="text-align:right">${i.qty}</td><td style="text-align:right">₱${fmt(i.price)}</td><td style="text-align:right">₱${fmt(i.qty * i.price)}</td></tr>`;
    })
    .join("");
  const w = window.open("", "_blank");
  w.document
    .write(`<html><head><title>Invoice ${s.id}</title><style>body{font-family:sans-serif;padding:32px;font-size:13px}table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #eee}th{background:#1f2937;color:white}h1{color:#dc2626}.total-block{float:right;min-width:220px;margin-top:16px}tr.grand{font-weight:bold;font-size:15px;color:#dc2626}</style></head><body>
    <h1>${DB.settings.companyName}</h1><p>${DB.settings.companyAddress}</p><hr>
    <div style="display:flex;justify-content:space-between;margin-bottom:20px;">
      <div><h2>SALES INVOICE</h2><p><b>Invoice #:</b> ${s.id}</p><p><b>Date:</b> ${fmtDate(s.date)}</p></div>
      <div><p><b>Bill To:</b></p><p>${cust.name || ""}</p><p>${cust.address || ""}</p><p>${cust.phone || ""}</p></div>
    </div>
    <table><thead><tr><th>SKU</th><th>Description</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table>
    <div class="total-block">
      <p>Subtotal: ₱${fmt(sub)}</p>
      <p>Discount: ₱${fmt(s.discount || 0)}</p>
      <p>Tax (${s.tax}%): ₱${fmt(taxAmt)}</p>
      <hr><p style="font-weight:bold;font-size:16px;color:#dc2626;">TOTAL: ₱${fmt(s.total)}</p>
    </div>
    <script>window.print();<\/script></body></html>`);
}

function deleteSale(id) {
  if (!confirm("Delete this invoice?")) return;
  DB.sales = DB.sales.filter((s) => s.id !== id);
  saveDB();
  toast("Invoice deleted", "info");
  renderPage("sales");
}

// ============================================================
// QUOTATIONS
// ============================================================
function renderQuotations() {
  return `
  <div class="page-header">
    <div><div class="page-header-title">Quotations</div><div class="page-header-sub">${DB.quotations.length} quotations on file</div></div>
    <div class="page-header-actions">
      <button class="btn btn-primary" onclick="openQuoteModal()">+ New Quotation</button>
    </div>
  </div>
  <div class="card">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Quote #</th><th>Customer</th><th>Date</th><th>Valid Until</th><th class="num">Total</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${DB.quotations
            .map(
              (q) => `
            <tr>
              <td><strong>${q.id}</strong></td>
              <td>${getCustomer(q.customer).name || q.customer}</td>
              <td>${fmtDate(q.date)}</td>
              <td>${fmtDate(q.validUntil)}</td>
              <td class="num">₱${fmt(q.total)}</td>
              <td><span class="badge-status badge-${q.status.toLowerCase()}">${q.status}</span></td>
              <td>
                <button class="action-btn print" onclick="printQuote('${q.id}')">🖨️</button>
                <button class="action-btn delete" onclick="deleteQuote('${q.id}')">🗑️</button>
              </td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

function openQuoteModal() {
  const custOpts = DB.customers
    .map((c) => `<option value="${c.id}">${c.name}</option>`)
    .join("");
  const productOpts = DB.products
    .map(
      (p) =>
        `<option value="${p.id}" data-price="${p.price}">${p.sku} – ${p.name}</option>`,
    )
    .join("");
  const today = new Date().toISOString().split("T")[0];
  const valid = new Date(Date.now() + 30 * 86400000)
    .toISOString()
    .split("T")[0];
  const html = `
    <div class="form-grid">
      <div class="form-group"><label>Quote #</label><input id="q-num" value="${genId("Q", DB.quotations)}" readonly></div>
      <div class="form-group"><label>Date</label><input id="q-date" type="date" value="${today}"></div>
      <div class="form-group span-2"><label>Customer *</label><select id="q-cust">${custOpts}</select></div>
      <div class="form-group"><label>Valid Until</label><input id="q-valid" type="date" value="${valid}"></div>
    </div>
    <div class="divider"></div>
    <div style="font-weight:700;font-size:12px;margin-bottom:10px;color:var(--text-secondary);">QUOTE ITEMS</div>
    <div id="q-items-wrap"></div>
    <button class="btn btn-secondary btn-sm" style="margin-top:8px;" onclick="addQuoteItem('${productOpts.replace(/'/g, "\\'")}')">+ Add Item</button>
    <div class="divider"></div>
    <div id="q-total-disp" style="text-align:right;font-weight:800;font-size:14px;">Total: ₱0.00</div>`;
  openModal(
    "New Quotation",
    html,
    [
      { label: "Save Quotation", cls: "btn-primary", action: saveQuote },
      { label: "Cancel", cls: "btn-secondary", action: closeModal },
    ],
    "modal-lg",
  );
  addQuoteItem(productOpts);
}

function addQuoteItem(productOpts) {
  const row = document.createElement("div");
  row.style.cssText =
    "display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:8px;margin-bottom:8px;align-items:center;";
  row.innerHTML = `
    <select class="q-product" onchange="updateQTotal()">${productOpts}</select>
    <input type="number" class="q-qty" placeholder="Qty" value="1" oninput="updateQTotal()">
    <input type="number" class="q-price" placeholder="Unit Price" oninput="updateQTotal()">
    <button class="btn btn-danger btn-icon" onclick="this.parentElement.remove();updateQTotal();">✕</button>`;
  document.getElementById("q-items-wrap").appendChild(row);
  row.querySelector(".q-product").addEventListener("change", function () {
    row.querySelector(".q-price").value =
      this.selectedOptions[0].dataset.price || "";
    updateQTotal();
  });
  const first = row.querySelector(".q-product").selectedOptions[0];
  if (first) row.querySelector(".q-price").value = first.dataset.price || "";
  updateQTotal();
}

function updateQTotal() {
  let total = 0;
  document.querySelectorAll("#q-items-wrap > div").forEach((row) => {
    total +=
      (parseFloat(row.querySelector(".q-qty")?.value) || 0) *
      (parseFloat(row.querySelector(".q-price")?.value) || 0);
  });
  const el = document.getElementById("q-total-disp");
  if (el) el.textContent = `Total: ₱${fmt(total)}`;
}

function saveQuote() {
  const num = v("q-num"),
    cust = v("q-cust"),
    date = v("q-date"),
    validUntil = v("q-valid");
  const items = [];
  let total = 0;
  document.querySelectorAll("#q-items-wrap > div").forEach((row) => {
    const product = row.querySelector(".q-product")?.value;
    const qty = parseFloat(row.querySelector(".q-qty")?.value) || 0;
    const price = parseFloat(row.querySelector(".q-price")?.value) || 0;
    if (product && qty > 0) {
      items.push({ product, qty, price });
      total += qty * price;
    }
  });
  if (!cust || items.length === 0) {
    toast("Fill in customer and items", "error");
    return;
  }
  DB.quotations.push({
    id: num,
    customer: cust,
    date,
    validUntil,
    items,
    total,
    status: "Open",
  });
  saveDB();
  closeModal();
  toast("Quotation saved", "success");
  renderPage("quotations");
}

function printQuote(id) {
  const q = DB.quotations.find((x) => x.id === id);
  if (!q) return;
  const cust = getCustomer(q.customer);
  const rows = q.items
    .map((i) => {
      const p = getProduct(i.product);
      return `<tr><td>${p.sku}</td><td>${p.name}</td><td style="text-align:right">${i.qty}</td><td style="text-align:right">₱${fmt(i.price)}</td><td style="text-align:right">₱${fmt(i.qty * i.price)}</td></tr>`;
    })
    .join("");
  const w = window.open("", "_blank");
  w.document
    .write(`<html><head><title>Quotation ${q.id}</title><style>body{font-family:sans-serif;padding:40px;font-size:13px}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{padding:10px;border:1px solid #ddd}th{background:#1f2937;color:white}.header{display:flex;justify-content:space-between;margin-bottom:30px}.co-name{font-size:22px;font-weight:900;color:#dc2626}.doc-type{font-size:26px;font-weight:900;text-align:right}.validity{background:#fff3cd;padding:8px;border-radius:4px;font-size:12px;margin-bottom:16px}</style></head><body>
    <div class="header">
      <div><div class="co-name">${DB.settings.companyName}</div><p>${DB.settings.companyAddress}</p></div>
      <div><div class="doc-type">QUOTATION</div><p style="text-align:right"><b>${q.id}</b></p></div>
    </div>
    <div class="validity">📅 Date: ${fmtDate(q.date)} &nbsp;&nbsp; Valid Until: <b>${fmtDate(q.validUntil)}</b></div>
    <p><b>Customer:</b> ${cust.name || ""}</p><p><b>Address:</b> ${cust.address || ""}</p><p><b>Contact:</b> ${cust.contact || ""} · ${cust.phone || ""}</p>
    <table><thead><tr><th>SKU</th><th>Description</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table>
    <p style="text-align:right;margin-top:20px;font-size:18px;font-weight:bold;color:#dc2626;">TOTAL: ₱${fmt(q.total)}</p>
    <hr><p style="font-size:11px;color:#888;">This quotation is valid for 30 days from the date of issue. Prices are subject to change without prior notice.</p>
    <script>window.print();<\/script></body></html>`);
}

function deleteQuote(id) {
  if (!confirm("Delete this quotation?")) return;
  DB.quotations = DB.quotations.filter((q) => q.id !== id);
  saveDB();
  toast("Quotation deleted", "info");
  renderPage("quotations");
}

// ============================================================
// CUSTOMERS
// ============================================================
function renderCustomers(filter = "") {
  let customers = DB.customers;
  if (filter) {
    const q = filter.toLowerCase();
    customers = customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.contact.toLowerCase().includes(q),
    );
  }
  return `
  <div class="page-header">
    <div><div class="page-header-title">Customers</div><div class="page-header-sub">${DB.customers.length} registered customers</div></div>
    <div class="page-header-actions"><button class="btn btn-primary" onclick="openCustomerModal()">+ Add Customer</button></div>
  </div>
  <div class="toolbar">
    <div class="search-box">
      <span class="search-icon">🔍</span>
      <input type="text" placeholder="Search name, code…" value="${filter}" oninput="debounceSearch(this.value,'customers')">
    </div>
  </div>
  <div class="card">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Code</th><th>Customer Name</th><th>Contact Person</th><th>Email</th><th>Phone</th><th>Address</th><th>Actions</th></tr></thead>
        <tbody>
          ${customers
            .map(
              (c) => `
            <tr>
              <td><code style="font-size:11px;background:#f3f4f6;padding:2px 5px;border-radius:3px;">${c.code}</code></td>
              <td><strong>${c.name}</strong></td>
              <td>${c.contact}</td>
              <td>${c.email}</td>
              <td>${c.phone}</td>
              <td>${c.address}</td>
              <td>
                <button class="action-btn edit" onclick="openCustomerModal('${c.id}')">✏️</button>
                <button class="action-btn delete" onclick="deleteCustomer('${c.id}')">🗑️</button>
              </td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

function openCustomerModal(id) {
  const c = id ? DB.customers.find((x) => x.id === id) : null;
  const html = `
    <div class="form-grid">
      <div class="form-group"><label>Customer Code *</label><input id="fc-code" value="${c ? c.code : ""}"></div>
      <div class="form-group"><label>Customer Name *</label><input id="fc-name" value="${c ? c.name : ""}"></div>
      <div class="form-group"><label>Contact Person</label><input id="fc-contact" value="${c ? c.contact : ""}"></div>
      <div class="form-group"><label>Phone</label><input id="fc-phone" value="${c ? c.phone : ""}"></div>
      <div class="form-group"><label>Email</label><input id="fc-email" type="email" value="${c ? c.email : ""}"></div>
      <div class="form-group"><label>Address</label><input id="fc-address" value="${c ? c.address : ""}"></div>
    </div>`;
  openModal(c ? "Edit Customer" : "Add Customer", html, [
    {
      label: c ? "Save Changes" : "Add Customer",
      cls: "btn-primary",
      action: () => saveCustomer(id),
    },
    { label: "Cancel", cls: "btn-secondary", action: closeModal },
  ]);
}

function saveCustomer(id) {
  const code = v("fc-code"),
    name = v("fc-name"),
    contact = v("fc-contact"),
    phone = v("fc-phone"),
    email = v("fc-email"),
    address = v("fc-address");
  if (!code || !name) {
    toast("Code and name required", "error");
    return;
  }
  if (id) {
    const idx = DB.customers.findIndex((c) => c.id === id);
    DB.customers[idx] = {
      ...DB.customers[idx],
      code,
      name,
      contact,
      phone,
      email,
      address,
    };
    toast("Customer updated", "success");
  } else {
    DB.customers.push({
      id: genId("C", DB.customers),
      code,
      name,
      contact,
      phone,
      email,
      address,
    });
    toast("Customer added", "success");
  }
  saveDB();
  closeModal();
  renderPage("customers");
}

function deleteCustomer(id) {
  if (!confirm("Delete this customer?")) return;
  DB.customers = DB.customers.filter((c) => c.id !== id);
  saveDB();
  toast("Customer deleted", "info");
  renderPage("customers");
}

// ============================================================
// SUPPLIERS
// ============================================================
function renderSuppliers(filter = "") {
  let suppliers = DB.suppliers;
  if (filter) {
    const q = filter.toLowerCase();
    suppliers = suppliers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q),
    );
  }
  return `
  <div class="page-header">
    <div><div class="page-header-title">Suppliers</div><div class="page-header-sub">${DB.suppliers.length} registered suppliers</div></div>
    <div class="page-header-actions"><button class="btn btn-primary" onclick="openSupplierModal()">+ Add Supplier</button></div>
  </div>
  <div class="toolbar">
    <div class="search-box"><span class="search-icon">🔍</span><input type="text" placeholder="Search supplier…" value="${filter}" oninput="debounceSearch(this.value,'suppliers')"></div>
  </div>
  <div class="card">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Code</th><th>Supplier Name</th><th>Contact</th><th>Email</th><th>Phone</th><th>Address</th><th>Actions</th></tr></thead>
        <tbody>
          ${suppliers
            .map(
              (s) => `
            <tr>
              <td><code style="font-size:11px;background:#f3f4f6;padding:2px 5px;border-radius:3px;">${s.code}</code></td>
              <td><strong>${s.name}</strong></td><td>${s.contact}</td><td>${s.email}</td><td>${s.phone}</td><td>${s.address}</td>
              <td>
                <button class="action-btn edit" onclick="openSupplierModal('${s.id}')">✏️</button>
                <button class="action-btn delete" onclick="deleteSupplier('${s.id}')">🗑️</button>
              </td>
            </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

function openSupplierModal(id) {
  const s = id ? DB.suppliers.find((x) => x.id === id) : null;
  const html = `
    <div class="form-grid">
      <div class="form-group"><label>Supplier Code *</label><input id="fs-code" value="${s ? s.code : ""}"></div>
      <div class="form-group"><label>Supplier Name *</label><input id="fs-name" value="${s ? s.name : ""}"></div>
      <div class="form-group"><label>Contact Person</label><input id="fs-contact" value="${s ? s.contact : ""}"></div>
      <div class="form-group"><label>Phone</label><input id="fs-phone" value="${s ? s.phone : ""}"></div>
      <div class="form-group"><label>Email</label><input id="fs-email" value="${s ? s.email : ""}"></div>
      <div class="form-group"><label>Address</label><input id="fs-address" value="${s ? s.address : ""}"></div>
    </div>`;
  openModal(s ? "Edit Supplier" : "Add Supplier", html, [
    {
      label: s ? "Save Changes" : "Add Supplier",
      cls: "btn-primary",
      action: () => saveSupplier(id),
    },
    { label: "Cancel", cls: "btn-secondary", action: closeModal },
  ]);
}

function saveSupplier(id) {
  const code = v("fs-code"),
    name = v("fs-name"),
    contact = v("fs-contact"),
    phone = v("fs-phone"),
    email = v("fs-email"),
    address = v("fs-address");
  if (!code || !name) {
    toast("Code and name required", "error");
    return;
  }
  if (id) {
    const idx = DB.suppliers.findIndex((s) => s.id === id);
    DB.suppliers[idx] = {
      ...DB.suppliers[idx],
      code,
      name,
      contact,
      phone,
      email,
      address,
    };
    toast("Supplier updated", "success");
  } else {
    DB.suppliers.push({
      id: genId("S", DB.suppliers),
      code,
      name,
      contact,
      phone,
      email,
      address,
    });
    toast("Supplier added", "success");
  }
  saveDB();
  closeModal();
  renderPage("suppliers");
}

function deleteSupplier(id) {
  if (!confirm("Delete this supplier?")) return;
  DB.suppliers = DB.suppliers.filter((s) => s.id !== id);
  saveDB();
  toast("Supplier deleted", "info");
  renderPage("suppliers");
}

// ============================================================
// PRICE LIST
// ============================================================
function renderPricelist(filter = "") {
  let products = DB.products;
  if (filter) {
    const q = filter.toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q),
    );
  }
  return `
  <div class="page-header">
    <div><div class="page-header-title">Price Lists</div><div class="page-header-sub">Company price catalog</div></div>
    <div class="page-header-actions">
      <button class="btn btn-secondary" onclick="window.print()">🖨️ Export / Print</button>
    </div>
  </div>
  <div class="toolbar">
    <div class="search-box"><span class="search-icon">🔍</span><input type="text" placeholder="Search product, category…" value="${filter}" oninput="debounceSearch(this.value,'pricelist')"></div>
  </div>
  <div class="card">
    <div class="table-wrap">
      <table>
        <thead><tr><th>SKU</th><th>Product Name</th><th>Category</th><th>Unit</th><th class="num">Cost Price</th><th class="num">Selling Price</th><th class="num">Margin</th></tr></thead>
        <tbody>
          ${products
            .map((p) => {
              const margin =
                p.price > 0
                  ? (((p.price - p.cost) / p.price) * 100).toFixed(1)
                  : "0.0";
              return `<tr>
              <td><code style="font-size:11px;background:#f3f4f6;padding:2px 5px;border-radius:3px;">${p.sku}</code></td>
              <td><strong>${p.name}</strong></td>
              <td>${p.category}</td>
              <td>${p.unit}</td>
              <td class="num">₱${fmt(p.cost)}</td>
              <td class="num"><strong>₱${fmt(p.price)}</strong></td>
              <td class="num"><span class="badge-status ${parseFloat(margin) >= 20 ? "badge-ok" : "badge-pending"}">${margin}%</span></td>
            </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

// ============================================================
// DELIVERIES
// ============================================================
function renderDeliveries() {
  const tabs = ["All", "Pending", "In Transit", "Delivered"];
  return `
  <div class="page-header">
    <div><div class="page-header-title">Deliveries</div><div class="page-header-sub">${DB.deliveries.length} total deliveries</div></div>
    <div class="page-header-actions"><button class="btn btn-primary" onclick="openDeliveryModal()">+ New Delivery</button></div>
  </div>
  <div class="kpi-grid" style="grid-template-columns:repeat(3,1fr);">
    <div class="kpi-card kpi-yellow"><div class="kpi-label">Pending</div><div class="kpi-value">${DB.deliveries.filter((d) => d.status === "Pending").length}</div></div>
    <div class="kpi-card" style="border-top:3px solid #7c3aed;"><div class="kpi-label">In Transit</div><div class="kpi-value">${DB.deliveries.filter((d) => d.status === "In Transit").length}</div></div>
    <div class="kpi-card kpi-green"><div class="kpi-label">Delivered</div><div class="kpi-value">${DB.deliveries.filter((d) => d.status === "Delivered").length}</div></div>
  </div>
  <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px;">
    <div class="card">
      <div class="card-header"><span class="card-title"><span class="ct-icon">🚚</span> Delivery Records</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>DR #</th><th>Customer</th><th>Date</th><th>Driver</th><th>Plate</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${DB.deliveries
              .map((d) => {
                const statusCls =
                  d.status === "Delivered"
                    ? "badge-delivered"
                    : d.status === "In Transit"
                      ? "badge-intransit"
                      : "badge-pending";
                return `<tr>
                <td><strong>${d.id}</strong></td>
                <td>${getCustomer(d.customer).name || d.customer}</td>
                <td>${fmtDate(d.date)}</td>
                <td>${d.driver}</td>
                <td>${d.plate}</td>
                <td><span class="badge-status ${statusCls}">${d.status}</span></td>
                <td>
                  <button class="action-btn print" onclick="printDR('${d.id}')">🖨️</button>
                  <button class="action-btn edit" onclick="updateDeliveryStatus('${d.id}')">🔄</button>
                  <button class="action-btn delete" onclick="deleteDelivery('${d.id}')">🗑️</button>
                </td>
              </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><span class="card-title"><span class="ct-icon">📍</span> Timeline</span></div>
      <div class="card-body">
        <div class="delivery-timeline">
          ${DB.deliveries
            .slice()
            .reverse()
            .map((d) => {
              const cls =
                d.status === "Delivered"
                  ? "delivered"
                  : d.status === "In Transit"
                    ? "intransit"
                    : "pending";
              const icon =
                d.status === "Delivered"
                  ? "✓"
                  : d.status === "In Transit"
                    ? "→"
                    : "⏳";
              return `<div class="timeline-item">
              <div class="timeline-dot ${cls}">${icon}</div>
              <div class="timeline-text">
                <div class="timeline-title">${d.id} – ${getCustomer(d.customer).name || d.customer}</div>
                <div class="timeline-sub">${d.driver} · ${fmtDate(d.date)} · ${d.status}</div>
              </div>
            </div>`;
            })
            .join("")}
        </div>
      </div>
    </div>
  </div>`;
}

function openDeliveryModal() {
  const custOpts = DB.customers
    .map((c) => `<option value="${c.id}">${c.name}</option>`)
    .join("");
  const html = `
    <div class="form-grid">
      <div class="form-group"><label>DR Number</label><input id="dr-num" value="${genId("DR", DB.deliveries)}" readonly></div>
      <div class="form-group"><label>Date</label><input id="dr-date" type="date" value="${new Date().toISOString().split("T")[0]}"></div>
      <div class="form-group span-2"><label>Customer *</label><select id="dr-cust">${custOpts}</select></div>
      <div class="form-group"><label>Driver Name *</label><input id="dr-driver" placeholder="Juan Cruz"></div>
      <div class="form-group"><label>Plate Number</label><input id="dr-plate" placeholder="ABC-1234"></div>
      <div class="form-group"><label>Remarks</label><textarea id="dr-remarks" rows="2"></textarea></div>
    </div>`;
  openModal("New Delivery Receipt", html, [
    { label: "Save Delivery", cls: "btn-primary", action: saveDelivery },
    { label: "Cancel", cls: "btn-secondary", action: closeModal },
  ]);
}

function saveDelivery() {
  const num = v("dr-num"),
    cust = v("dr-cust"),
    date = v("dr-date"),
    driver = v("dr-driver"),
    plate = v("dr-plate"),
    remarks = v("dr-remarks");
  if (!cust || !driver) {
    toast("Customer and driver required", "error");
    return;
  }
  DB.deliveries.push({
    id: num,
    customer: cust,
    date,
    driver,
    plate,
    remarks,
    status: "Pending",
    saleId: "",
  });
  saveDB();
  closeModal();
  toast("Delivery created", "success");
  renderPage("deliveries");
}

function updateDeliveryStatus(id) {
  const d = DB.deliveries.find((x) => x.id === id);
  if (!d) return;
  const statuses = ["Pending", "In Transit", "Delivered"];
  const html = `
    <div class="form-group">
      <label>Update Status for ${d.id}</label>
      <select id="ds-status">${statuses.map((s) => `<option ${d.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
    </div>`;
  openModal(
    "Update Delivery Status",
    html,
    [
      {
        label: "Update",
        cls: "btn-primary",
        action: () => {
          d.status = v("ds-status");
          saveDB();
          closeModal();
          toast("Status updated", "success");
          renderPage("deliveries");
        },
      },
      { label: "Cancel", cls: "btn-secondary", action: closeModal },
    ],
    "modal-sm",
  );
}

function printDR(id) {
  const d = DB.deliveries.find((x) => x.id === id);
  if (!d) return;
  const cust = getCustomer(d.customer);
  const w = window.open("", "_blank");
  w.document
    .write(`<html><head><title>DR ${d.id}</title><style>body{font-family:sans-serif;padding:40px;font-size:13px}h1{color:#dc2626}.info{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:20px 0}.field{border-bottom:1px solid #ccc;padding:4px 0;margin-top:8px}.label{font-size:11px;color:#888;font-weight:600;text-transform:uppercase}.sign-area{display:grid;grid-template-columns:1fr 1fr 1fr;gap:30px;margin-top:60px}.sign-line{border-top:1px solid #333;padding-top:8px;text-align:center;font-size:11px;color:#888}</style></head><body>
    <h1>${DB.settings.companyName}</h1><p>${DB.settings.companyAddress}</p><hr>
    <h2>DELIVERY RECEIPT – ${d.id}</h2>
    <div class="info">
      <div>
        <div class="label">Customer</div><div class="field">${cust.name || ""}</div>
        <div class="label">Address</div><div class="field">${cust.address || ""}</div>
        <div class="label">Contact</div><div class="field">${cust.phone || ""}</div>
      </div>
      <div>
        <div class="label">Delivery Date</div><div class="field">${fmtDate(d.date)}</div>
        <div class="label">Driver</div><div class="field">${d.driver}</div>
        <div class="label">Plate No.</div><div class="field">${d.plate}</div>
        <div class="label">Status</div><div class="field">${d.status}</div>
        ${d.remarks ? `<div class="label">Remarks</div><div class="field">${d.remarks}</div>` : ""}
      </div>
    </div>
    <div class="sign-area">
      <div class="sign-line">Prepared By</div>
      <div class="sign-line">Checked By</div>
      <div class="sign-line">Received By</div>
    </div>
    <script>window.print();<\/script></body></html>`);
}

function deleteDelivery(id) {
  if (!confirm("Delete this delivery?")) return;
  DB.deliveries = DB.deliveries.filter((d) => d.id !== id);
  saveDB();
  toast("Delivery deleted", "info");
  renderPage("deliveries");
}

// ============================================================
// ACCOUNTING
// ============================================================
function renderAccounting() {
  const revenue = DB.sales.reduce((s, i) => s + i.total, 0);
  const expenses = DB.purchases.reduce((s, p) => s + p.total, 0);
  const profit = revenue - expenses;
  const ar = DB.sales
    .filter((s) => s.status === "Open")
    .reduce((s, i) => s + i.total, 0);
  return `
  <div class="page-header">
    <div><div class="page-header-title">Accounting Overview</div><div class="page-header-sub">Financial summary</div></div>
  </div>
  <div class="fin-summary">
    <div class="kpi-card kpi-green"><div class="kpi-label">Revenue</div><div class="kpi-value" style="font-size:18px;">₱${fmt(revenue)}</div><div class="kpi-sub">All sales</div></div>
    <div class="kpi-card kpi-accent"><div class="kpi-label">Expenses</div><div class="kpi-value" style="font-size:18px;">₱${fmt(expenses)}</div><div class="kpi-sub">All POs</div></div>
    <div class="kpi-card kpi-blue"><div class="kpi-label">Gross Profit</div><div class="kpi-value" style="font-size:18px;color:${profit >= 0 ? "var(--green)" : "var(--red)"};">₱${fmt(profit)}</div><div class="kpi-sub">${profit >= 0 ? "Profit" : "Loss"}</div></div>
    <div class="kpi-card kpi-yellow"><div class="kpi-label">Outstanding AR</div><div class="kpi-value" style="font-size:18px;">₱${fmt(ar)}</div><div class="kpi-sub">Open invoices</div></div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
    <div class="card">
      <div class="card-header"><span class="card-title"><span class="ct-icon">📥</span> Accounts Receivable</span><button class="btn btn-sm btn-secondary" onclick="navigate('receivables')">View All</button></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Invoice</th><th>Customer</th><th class="num">Amount</th><th>Status</th></tr></thead>
          <tbody>
            ${
              DB.sales
                .filter((s) => s.status === "Open")
                .map(
                  (s) => `
              <tr>
                <td>${s.id}</td>
                <td>${getCustomer(s.customer).name || s.customer}</td>
                <td class="num">₱${fmt(s.total)}</td>
                <td><span class="badge-status badge-open">Open</span></td>
              </tr>`,
                )
                .join("") ||
              '<tr><td colspan="4"><div class="empty-state" style="padding:16px;"><div class="empty-icon">✅</div><div class="empty-title">No outstanding AR</div></div></td></tr>'
            }
          </tbody>
        </table>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><span class="card-title"><span class="ct-icon">📤</span> Accounts Payable</span><button class="btn btn-sm btn-secondary" onclick="navigate('payables')">View All</button></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>PO</th><th>Supplier</th><th class="num">Amount</th><th>Status</th></tr></thead>
          <tbody>
            ${
              DB.purchases
                .filter((p) => p.status === "Open")
                .map(
                  (p) => `
              <tr>
                <td>${p.id}</td>
                <td>${p.supplier}</td>
                <td class="num">₱${fmt(p.total)}</td>
                <td><span class="badge-status badge-open">Open</span></td>
              </tr>`,
                )
                .join("") ||
              '<tr><td colspan="4"><div class="empty-state" style="padding:16px;"><div class="empty-icon">✅</div><div class="empty-title">No outstanding AP</div></div></td></tr>'
            }
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function renderReceivables() {
  return `
  <div class="page-header">
    <div><div class="page-header-title">Accounts Receivable</div><div class="page-header-sub">Open customer invoices</div></div>
  </div>
  <div class="card">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Invoice #</th><th>Customer</th><th>Date</th><th class="num">Amount</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${DB.sales
            .map(
              (s) => `
            <tr>
              <td><strong>${s.id}</strong></td>
              <td>${getCustomer(s.customer).name || s.customer}</td>
              <td>${fmtDate(s.date)}</td>
              <td class="num">₱${fmt(s.total)}</td>
              <td><span class="badge-status badge-${s.status.toLowerCase()}">${s.status}</span></td>
              <td>
                ${s.status === "Open" ? `<button class="btn btn-sm btn-primary" onclick="markPaid('${s.id}')">Mark Paid</button>` : '<span class="badge-status badge-posted">Paid</span>'}
              </td>
            </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

function markPaid(id) {
  const s = DB.sales.find((x) => x.id === id);
  if (!s) return;
  s.status = "Posted";
  saveDB();
  toast("Invoice marked as paid", "success");
  renderPage("receivables");
}

function renderPayables() {
  return `
  <div class="page-header">
    <div><div class="page-header-title">Accounts Payable</div><div class="page-header-sub">Open purchase orders</div></div>
  </div>
  <div class="card">
    <div class="table-wrap">
      <table>
        <thead><tr><th>PO #</th><th>Supplier</th><th>Date</th><th class="num">Amount</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${DB.purchases
            .map(
              (p) => `
            <tr>
              <td><strong>${p.id}</strong></td>
              <td>${p.supplier}</td>
              <td>${fmtDate(p.date)}</td>
              <td class="num">₱${fmt(p.total)}</td>
              <td><span class="badge-status badge-${p.status.toLowerCase()}">${p.status}</span></td>
              <td>
                ${p.status === "Open" ? `<button class="btn btn-sm btn-primary" onclick="markPOPaid('${p.id}')">Mark Paid</button>` : '<span class="badge-status badge-posted">Paid</span>'}
              </td>
            </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

function markPOPaid(id) {
  const p = DB.purchases.find((x) => x.id === id);
  if (!p) return;
  p.status = "Posted";
  saveDB();
  toast("PO marked as paid", "success");
  renderPage("payables");
}

// ============================================================
// REPORTS
// ============================================================
function renderReports() {
  return `
  <div class="page-header">
    <div><div class="page-header-title">Reports</div><div class="page-header-sub">Generate and export business reports</div></div>
  </div>
  <div class="tabs">
    <button class="tab-btn active" onclick="switchReportTab(this,'sales-rpt')">Sales Report</button>
    <button class="tab-btn" onclick="switchReportTab(this,'inv-rpt')">Inventory Report</button>
    <button class="tab-btn" onclick="switchReportTab(this,'pur-rpt')">Purchasing Report</button>
  </div>
  <div id="sales-rpt" class="report-tab">
    <div class="toolbar" style="margin-bottom:14px;">
      <div class="form-group" style="flex-direction:row;align-items:center;gap:8px;">
        <label>From:</label><input type="date" id="rpt-from" style="width:auto;">
        <label>To:</label><input type="date" id="rpt-to" style="width:auto;">
      </div>
      <button class="btn btn-secondary" onclick="window.print()">🖨️ Print Report</button>
    </div>
    <div class="card">
      <div class="card-header"><span class="card-title">Sales Summary</span><span class="badge-status badge-ok">All Invoices</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Invoice #</th><th>Customer</th><th>Date</th><th class="num">Subtotal</th><th class="num">Discount</th><th class="num">Tax</th><th class="num">Total</th><th>Status</th></tr></thead>
          <tbody>
            ${DB.sales
              .map((s) => {
                const sub = s.items.reduce((a, i) => a + i.qty * i.price, 0);
                const taxAmt = ((sub - (s.discount || 0)) * s.tax) / 100;
                return `<tr>
                <td>${s.id}</td>
                <td>${getCustomer(s.customer).name || s.customer}</td>
                <td>${fmtDate(s.date)}</td>
                <td class="num">₱${fmt(sub)}</td>
                <td class="num">₱${fmt(s.discount || 0)}</td>
                <td class="num">₱${fmt(taxAmt)}</td>
                <td class="num"><strong>₱${fmt(s.total)}</strong></td>
                <td><span class="badge-status badge-${s.status.toLowerCase()}">${s.status}</span></td>
              </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
      <div style="padding:12px 16px;text-align:right;font-weight:800;font-size:14px;border-top:1px solid var(--card-border);">
        Total Revenue: ₱${fmt(DB.sales.reduce((s, i) => s + i.total, 0))}
      </div>
    </div>
  </div>
  <div id="inv-rpt" class="report-tab" style="display:none;">
    <div class="card">
      <div class="card-header"><span class="card-title">Inventory Status Report</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>SKU</th><th>Product</th><th>Category</th><th class="num">Stock</th><th class="num">Cost</th><th class="num">Price</th><th class="num">Stock Value</th><th>Status</th></tr></thead>
          <tbody>
            ${DB.products
              .map(
                (p) => `
              <tr>
                <td>${p.sku}</td><td>${p.name}</td><td>${p.category}</td>
                <td class="num">${p.stock}</td>
                <td class="num">₱${fmt(p.cost)}</td>
                <td class="num">₱${fmt(p.price)}</td>
                <td class="num">₱${fmt(p.stock * p.cost)}</td>
                <td><span class="badge-status ${p.stock <= p.reorder ? "badge-low" : "badge-ok"}">${p.stock <= p.reorder ? "Low" : "OK"}</span></td>
              </tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div style="padding:12px 16px;text-align:right;font-weight:800;font-size:14px;border-top:1px solid var(--card-border);">
        Total Inventory Value: ₱${fmt(DB.products.reduce((s, p) => s + p.stock * p.cost, 0))}
      </div>
    </div>
  </div>
  <div id="pur-rpt" class="report-tab" style="display:none;">
    <div class="card">
      <div class="card-header"><span class="card-title">Purchasing Report</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>PO #</th><th>Supplier</th><th>Date</th><th class="num">Total</th><th>Status</th></tr></thead>
          <tbody>
            ${DB.purchases
              .map(
                (p) => `
              <tr>
                <td>${p.id}</td><td>${p.supplier}</td><td>${fmtDate(p.date)}</td>
                <td class="num">₱${fmt(p.total)}</td>
                <td><span class="badge-status badge-${p.status.toLowerCase()}">${p.status}</span></td>
              </tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div style="padding:12px 16px;text-align:right;font-weight:800;font-size:14px;border-top:1px solid var(--card-border);">
        Total Purchases: ₱${fmt(DB.purchases.reduce((s, p) => s + p.total, 0))}
      </div>
    </div>
  </div>`;
}

function switchReportTab(btn, tabId) {
  document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
  document
    .querySelectorAll(".report-tab")
    .forEach((t) => (t.style.display = "none"));
  btn.classList.add("active");
  document.getElementById(tabId).style.display = "block";
}

// ============================================================
// SETTINGS
// ============================================================
function renderSettings() {
  const s = DB.settings;
  return `
  <div class="page-header">
    <div><div class="page-header-title">Settings</div><div class="page-header-sub">Company and system configuration</div></div>
  </div>
  <div class="card" style="max-width:600px;">
    <div class="card-header"><span class="card-title">⚙️ Company Settings</span></div>
    <div class="card-body">
      <div class="form-grid cols-1">
        <div class="form-group">
          <label>Company Name</label>
          <input id="cfg-name" value="${s.companyName}">
        </div>
        <div class="form-group">
          <label>Company Address</label>
          <textarea id="cfg-address" rows="2">${s.companyAddress}</textarea>
        </div>
        <div class="form-group">
          <label>Tax Rate (%)</label>
          <input id="cfg-tax" type="number" value="${s.taxRate}">
        </div>
        <div class="form-group">
          <label>Currency</label>
          <select id="cfg-currency">
            <option ${s.currency === "PHP" ? "selected" : ""}>PHP</option>
            <option ${s.currency === "USD" ? "selected" : ""}>USD</option>
            <option ${s.currency === "EUR" ? "selected" : ""}>EUR</option>
          </select>
        </div>
        <div class="form-group">
          <label>Logo Upload (UI preview only)</label>
          <input type="file" accept="image/*" id="cfg-logo">
        </div>
      </div>
      <div style="margin-top:16px;">
        <button class="btn btn-primary" onclick="saveSettings()">💾 Save Settings</button>
        <button class="btn btn-danger" style="margin-left:8px;" onclick="resetData()">⚠️ Reset All Data</button>
      </div>
    </div>
  </div>`;
}

function saveSettings() {
  DB.settings.companyName = v("cfg-name");
  DB.settings.companyAddress = v("cfg-address");
  DB.settings.taxRate = parseFloat(v("cfg-tax")) || 12;
  DB.settings.currency = v("cfg-currency");
  saveDB();
  toast("Settings saved", "success");
}

function resetData() {
  if (!confirm("This will reset ALL data to defaults. Are you sure?")) return;
  DB = deepClone(SEED);
  saveDB();
  toast("Data reset to defaults", "info");
  renderPage("dashboard");
}

// ============================================================
// MODAL SYSTEM
// ============================================================
function openModal(title, bodyHtml, buttons = [], size = "") {
  const modal = document.getElementById("modal");
  const overlay = document.getElementById("modalOverlay");
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = bodyHtml;
  const footer = document.getElementById("modalFooter");
  footer.innerHTML = "";
  buttons.forEach((b) => {
    const btn = document.createElement("button");
    btn.className = `btn ${b.cls}`;
    btn.textContent = b.label;
    btn.onclick = b.action;
    footer.appendChild(btn);
  });
  modal.className = `modal open ${size}`;
  overlay.className = "modal-overlay open";
}

function closeModal() {
  document.getElementById("modal").className = "modal";
  document.getElementById("modalOverlay").className = "modal-overlay";
}

// ============================================================
// TOAST SYSTEM
// ============================================================
function toast(msg, type = "info") {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  const icons = { success: "✅", error: "❌", info: "ℹ️", warning: "⚠️" };
  el.className = `toast toast-${type}`;
  el.innerHTML = `<span>${icons[type] || "💬"}</span><span>${msg}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add("toast-fade");
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

// ============================================================
// UTILITIES
// ============================================================
function v(id) {
  const el = document.getElementById(id);
  return el ? el.value : "";
}

// ============================================================
// BOOTSTRAP
// ============================================================
window.addEventListener("DOMContentLoaded", init);
