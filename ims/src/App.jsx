import { useState, useEffect, useCallback } from "react";

const BASE_URL = "/api";

const api = {
  // Products
  getProducts:   () => fetch(`${BASE_URL}/products`)
                       .then(r => { if (!r.ok) throw new Error("Failed"); return r.json(); }),
  getProduct:    (id) => fetch(`${BASE_URL}/products/${id}`)
                         .then(r => { if (!r.ok) throw new Error("Not found"); return r.json(); }),
  createProduct: (data) => fetch(`${BASE_URL}/products`, {
                           method: "POST",
                           headers: { "Content-Type": "application/json" },
                           body: JSON.stringify(data)
                         }).then(r => { if (!r.ok) throw new Error("Failed"); return r.json(); }),
  updateProduct: (id, data) => fetch(`${BASE_URL}/products/${id}`, {
                               method: "PUT",
                               headers: { "Content-Type": "application/json" },
                               body: JSON.stringify(data)
                             }).then(r => { if (!r.ok) throw new Error("Failed"); return r.json(); }),
  deleteProduct: (id) => fetch(`${BASE_URL}/products/${id}`, { method: "DELETE" })
                         .then(r => { if (!r.ok) throw new Error("Failed"); return r.text(); }),
  // Orders ✅ Fixed URL
  getOrders: () => fetch(`${BASE_URL}/orders`)
                   .then(r => { if (!r.ok) throw new Error("Failed"); return r.json(); }),
  getOrder:  (id) => fetch(`${BASE_URL}/orders/${id}`)   // ✅ fixed
                     .then(r => { if (!r.ok) throw new Error("Not found"); return r.json(); }),
  // Users ✅ Fixed URL
  getUsers: () => fetch(`${BASE_URL}/users`)
                  .then(r => { if (!r.ok) throw new Error("Failed"); return r.json(); }),
  getUser:  (id) => fetch(`${BASE_URL}/users/${id}`)     // ✅ fixed
                    .then(r => { if (!r.ok) throw new Error("Not found"); return r.json(); }),
};

const getDisplayValue = (value, fallback = "—") => {
  if (value == null || value === "") return fallback;
  if (typeof value !== "object") return String(value);
  if (Array.isArray(value)) return value.map(item => getDisplayValue(item)).join(", ");

  return (
    value.category_type ||
    value.name ||
    value.username ||
    value.email ||
    value.product_name ||
    value.status ||
    value.type ||
    value.id ||
    value.category_id ||
    JSON.stringify(value)
  );
};

const getCategoryName = (category) => getDisplayValue(category, "Uncategorized");

const getProductName = (product, fallback = "—") => {
  if (!product) return fallback;
  return product.productName || product.product_name || fallback;
};

const getCategoryLabel = (product, fallback = "Uncategorized") => {
  if (!product) return fallback;
  return product.categoryType || product.category_type || product.category || fallback;
};

const getProductImageUrl = (product) => {
  if (!product) return "";
  return product.imgUrl || product.img_url || "";
};

const formatCurrency = (value) => {
  const amount = typeof value === "object" ? value?.amount ?? value?.price ?? value?.total : value;
  const parsed = parseFloat(amount);
  return Number.isFinite(parsed) ? `₹${parsed.toLocaleString()}` : "—";
};



// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ toasts }) {
  return (
    <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          display: "flex", alignItems: "center", gap: 10,
          background: t.type === "success" ? "#0F6E56" : t.type === "error" ? "#A32D2D" : "#185FA5",
          color: "#fff", borderRadius: 10, padding: "12px 16px", fontSize: 13,
          boxShadow: "0 4px 20px rgba(0,0,0,0.18)", minWidth: 260, animation: "slideIn 0.2s ease",
        }}>
          <span style={{ fontSize: 16 }}>{t.type === "success" ? "✓" : t.type === "error" ? "✕" : "ℹ"}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function Modal({ title, onClose, children, footer }) {
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: 14,
        width: 480, maxWidth: "100%", maxHeight: "90vh", display: "flex", flexDirection: "column",
        boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "0.5px solid var(--border)" }}>
          <span style={{ fontWeight: 600, fontSize: 15, color: "var(--text-primary)" }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "var(--text-muted)", lineHeight: 1, padding: "0 2px" }}>×</button>
        </div>
        <div style={{ padding: "20px", overflowY: "auto", flex: 1 }}>{children}</div>
        {footer && <div style={{ padding: "14px 20px", borderTop: "0.5px solid var(--border)", display: "flex", justifyContent: "flex-end", gap: 8 }}>{footer}</div>}
      </div>
    </div>
  );
}

// ─── Form Field ───────────────────────────────────────────────────────────────
function Field({ label, name, value, onChange, type = "text", placeholder, required, list }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-muted)", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
        {label}{required && <span style={{ color: "#E24B4A", marginLeft: 3 }}>*</span>}
      </label>
      <input
        type={type} name={name} value={value} onChange={onChange}
        placeholder={placeholder}
        list={list}
        style={{
          width: "100%", padding: "9px 12px", fontSize: 13.5,
          border: "1px solid var(--border)", borderRadius: 8,
          background: "var(--bg-input)", color: "var(--text-primary)",
          outline: "none", transition: "border 0.15s",
        }}
        onFocus={e => e.target.style.borderColor = "#378ADD"}
        onBlur={e => e.target.style.borderColor = "var(--border)"}
      />
    </div>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────
function Badge({ label, color = "blue" }) {
  const colors = {
    blue: { bg: "#E6F1FB", text: "#0C447C" },
    green: { bg: "#EAF3DE", text: "#27500A" },
    amber: { bg: "#FAEEDA", text: "#633806" },
    red: { bg: "#FCEBEB", text: "#A32D2D" },
    teal: { bg: "#E1F5EE", text: "#085041" },
    purple: { bg: "#EEEDFE", text: "#26215C" },
  };
  const c = colors[color] || colors.blue;
  return (
    <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 99, fontSize: 11.5, fontWeight: 500, background: c.bg, color: c.text }}>
      {getDisplayValue(label)}
    </span>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ label, value, icon, accent }) {
  return (
    <div style={{
      background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: 12,
      padding: "18px 20px", display: "flex", alignItems: "center", gap: 14,
    }}>
      <div style={{ width: 44, height: 44, borderRadius: 10, background: accent + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 26, fontWeight: 700, color: accent }}>{value}</div>
      </div>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function Empty({ icon, message }) {
  return (
    <div style={{ textAlign: "center", padding: "48px 24px", color: "var(--text-muted)" }}>
      <div style={{ fontSize: 40, marginBottom: 10, opacity: 0.5 }}>{icon}</div>
      <div style={{ fontSize: 14 }}>{message}</div>
    </div>
  );
}

// ─── Loader ───────────────────────────────────────────────────────────────────
function Loader() {
  return (
    <div style={{ textAlign: "center", padding: 40 }}>
      <div style={{ width: 32, height: 32, border: "3px solid var(--border)", borderTopColor: "#378ADD", borderRadius: "50%", animation: "spin 0.7s linear infinite", margin: "0 auto" }} />
    </div>
  );
}

// ─── Search Bar ───────────────────────────────────────────────────────────────
function SearchBar({ value, onChange, placeholder, onSearch, searchId, onSearchIdChange }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
      <input
        value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1, minWidth: 180, padding: "8px 12px", fontSize: 13.5,
          border: "1px solid var(--border)", borderRadius: 8,
          background: "var(--bg-input)", color: "var(--text-primary)", outline: "none",
        }}
        onFocus={e => e.target.style.borderColor = "#378ADD"}
        onBlur={e => e.target.style.borderColor = "var(--border)"}
      />
      {onSearch && (
        <>
          <input
            type="number" value={searchId} onChange={e => onSearchIdChange(e.target.value)}
            placeholder="Search by ID…"
            style={{
              width: 140, padding: "8px 12px", fontSize: 13.5,
              border: "1px solid var(--border)", borderRadius: 8,
              background: "var(--bg-input)", color: "var(--text-primary)", outline: "none",
            }}
            onFocus={e => e.target.style.borderColor = "#378ADD"}
            onBlur={e => e.target.style.borderColor = "var(--border)"}
          />
          <button onClick={onSearch} style={{
            padding: "8px 16px", background: "#185FA5", color: "#fff",
            border: "none", borderRadius: 8, fontSize: 13, cursor: "pointer", fontWeight: 500,
          }}>
            Search
          </button>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PRODUCTS PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function ProductsPage({ toast }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [searchId, setSearchId] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [imageProduct, setImageProduct] = useState(null); // ← NEW for image popup
  const [form, setForm] = useState({ productId: "", productName: "", description: "", price: "", imgUrl: "", categoryType: "", stockQuantity: 0 });
  const [saving, setSaving] = useState(false);
  

  const categoryOptions = Array.from(new Set(products.map(p => p.categoryType || p.category_type).filter(Boolean))).sort();

  const load = useCallback(async () => {
    setLoading(true);
    try { setProducts(await api.getProducts()); }
    catch { toast("Failed to load products", "error"); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openCreate = () => {
    setEditProduct(null);
    setForm({ productId: "", productName: "", description: "", price: "", imgUrl: "", categoryType: "", stockQuantity: 0 });
    setShowModal(true);
  };

  const openEdit = (p) => {
    setEditProduct(p);
    setForm({
      productId: p.productId || p.id || "",
      productName: p.productName || p.product_name || "",
      description: p.description || "",
      price: p.price ?? "",
      imgUrl: p.imgUrl || p.img_url || "",
      categoryType: p.categoryType || p.category_type || "",
      stockQuantity: p.stockQuantity ?? p.stock_quantity ?? 0
    });
    setShowModal(true);
  };

  const handleFormChange = e => {
    const { name, value } = e.target;
    setForm(f => ({
      ...f,
      [name]: name === "stockQuantity" ? (value === "" ? "" : parseInt(value, 10)) : value
    }));
  };

  const handleSave = async () => {
    if (!form.productName.trim()) { toast("Product name is required", "error"); return; }
    setSaving(true);
    const payload = Object.fromEntries(Object.entries({
      ...form,
      product_name: form.productName,
      category_type: form.categoryType,
      img_url: form.imgUrl,
      stock_quantity: form.stockQuantity,
    }).filter(([_, value]) => value !== ""));

    try {
      if (editProduct) {
        await api.updateProduct(editProduct.productId || editProduct.id, payload);
        toast("Product updated successfully", "success");
      } else {
        await api.createProduct(payload);
        toast("Product created successfully", "success");
      }
      setShowModal(false);
      load();
    } catch { toast("Operation failed", "error"); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.deleteProduct(deleteTarget.productId || deleteTarget.id);
      toast("Product deleted", "success");
      setDeleteTarget(null);
      load();
    } catch { toast("Delete failed", "error"); }
  };

  const handleSearchById = async () => {
    if (!searchId) { load(); return; }
    setLoading(true);
    try {
      const p = await api.getProduct(parseInt(searchId));
      setProducts([p]);
    } catch { toast("Product not found", "error"); setProducts([]); }
    finally { setLoading(false); }
  };

  const resolveImgUrl = (url) => {
    if (!url) return null;
    try {
      if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) return url;
    } catch (e) { /* fallthrough */ }
    const base = import.meta?.env?.BASE_URL || "/";
    return `${base}${url}`;
  };

  const filtered = products.filter(p =>
    !filter || getProductName(p).toLowerCase().includes(filter.toLowerCase()) ||
    getCategoryLabel(p).toLowerCase().includes(filter.toLowerCase())
  );

  const categoryColors = { Electronics: "blue", Clothing: "purple", Food: "green", Books: "amber", Other: "teal" };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Products</h2>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>{products.length} items in inventory</p>
        </div>
        <button onClick={openCreate} style={{
          display: "flex", alignItems: "center", gap: 6,
          background: "#185FA5", color: "#fff", border: "none",
          borderRadius: 8, padding: "9px 16px", fontSize: 13.5, cursor: "pointer", fontWeight: 500,
        }}>
          <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Add Product
        </button>
      </div>

      <SearchBar
        value={filter} onChange={setFilter} placeholder="Filter by name or category…"
        searchId={searchId} onSearchIdChange={setSearchId} onSearch={handleSearchById}
      />

      <div style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        {loading ? <Loader /> : filtered.length === 0 ? <Empty icon="📦" message="No products found" /> : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--bg-surface)" }}>
                  {["ID", "Image", "Name", "Category", "Price", "Stock", "Description", "Actions"].map(h => (
                    <th key={h} style={{ padding: "11px 16px", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textAlign: "left", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "0.5px solid var(--border)", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr key={p.productId || p.id || i} style={{ borderBottom: "0.5px solid var(--border)" }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--bg-hover)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "var(--text-muted)" }}>#{p.productId || p.id || i + 1}</td>
                    <td style={{ padding: "12px 16px" }}>
                      {getProductImageUrl(p) ? (
                        <img
                          src={`/images/${getProductImageUrl(p)}`}
                          alt={getProductName(p)}
                          onClick={() => setImageProduct(p)}
                          style={{
                            width:        "55px",
                            height:       "55px",
                            objectFit:    "contain",
                            cursor:       "pointer",
                            borderRadius: "8px",
                            border:       "1px solid var(--border)",
                            padding:      "4px",
                            transition:   "transform 0.2s",
                          }}
                          onMouseEnter={e => e.target.style.transform = "scale(1.15)"}
                          onMouseLeave={e => e.target.style.transform = "scale(1)"}
                          onError={e => {
                            e.target.style.display = "none";
                            e.target.nextSibling.style.display = "flex";
                          }}
                        />
                      ) : null}
                      <div style={{
                        display:         "none",
                        width:           "55px",
                        height:          "55px",
                        alignItems:      "center",
                        justifyContent:  "center",
                        fontSize:        "28px",
                        background:      "var(--bg-surface)",
                        borderRadius:    "8px",
                        border:          "1px solid var(--border)",
                      }}>
                        📦
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 13.5, fontWeight: 600, color: "var(--text-primary)" }}>{getProductName(p)}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <Badge label={getCategoryLabel(p)} color={categoryColors[getCategoryLabel(p)] || "teal"} />
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 13.5, fontWeight: 600, color: "#0F6E56" }}>
                      {formatCurrency(p.price)}
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "var(--text-primary)" }}>{p.stockQuantity ?? p.stock_quantity ?? "—"}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "var(--text-muted)", maxWidth: 250 }}>
                      <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.description || "—"}</div>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button onClick={() => openEdit(p)} style={{ padding: "5px 12px", fontSize: 12.5, border: "1px solid var(--border)", borderRadius: 7, background: "none", cursor: "pointer", color: "var(--text-primary)", fontWeight: 500 }}>Edit</button>
                        <button onClick={() => setDeleteTarget(p)} style={{ padding: "5px 12px", fontSize: 12.5, border: "1px solid #F09595", borderRadius: 7, background: "none", cursor: "pointer", color: "#A32D2D", fontWeight: 500 }}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {imageProduct && (
        <div
          onClick={() => setImageProduct(null)}
          style={{
            position:        "fixed",
            inset:           0,
            background:      "rgba(0,0,0,0.6)",
            zIndex:          2000,
            display:         "flex",
            alignItems:      "center",
            justifyContent:  "center",
            padding:         16,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background:   "var(--bg-card)",
              borderRadius: "16px",
              padding:      "30px",
              maxWidth:     "420px",
              width:        "90%",
              textAlign:    "center",
              position:     "relative",
              boxShadow:    "0 20px 60px rgba(0,0,0,0.3)",
            }}
          >
            <button
              onClick={() => setImageProduct(null)}
              style={{
                position:   "absolute",
                top:        "12px",
                right:      "15px",
                background: "none",
                border:     "none",
                fontSize:   "22px",
                cursor:     "pointer",
                color:      "var(--text-muted)",
                lineHeight: 1,
              }}
            >×</button>

            <h3 style={{
              margin:     "0 0 20px 0",
              fontSize:   "18px",
              fontWeight: "700",
              color:      "var(--text-primary)",
            }}>
              {getProductName(imageProduct)}
            </h3>

            <img
              src={`/images/${getProductImageUrl(imageProduct)}`}
              alt={getProductName(imageProduct)}
              style={{
                width:        "220px",
                height:       "220px",
                objectFit:    "contain",
                borderRadius: "12px",
                border:       "1px solid var(--border)",
                padding:      "10px",
              }}
              onError={e => {
                e.target.src = "";
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "block";
              }}
            />
            <div style={{ display: "none", fontSize: "80px" }}>📦</div>

            <div style={{
              marginTop:  "20px",
              textAlign:  "left",
              fontSize:   "13px",
              color:      "var(--text-muted)",
              borderTop:  "0.5px solid var(--border)",
              paddingTop: "15px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontWeight: 600 }}>ID</span>
                <span>#{imageProduct.productId}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontWeight: 600 }}>Price</span>
                <span style={{ color: "#0F6E56", fontWeight: 600 }}>{formatCurrency(imageProduct.price)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontWeight: 600 }}>Category</span>
                <span>{getCategoryLabel(imageProduct)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 600 }}>Stock</span>
                <span>{imageProduct.stockQuantity ?? "—"}</span>
              </div>
            </div>

            <button
              onClick={() => setImageProduct(null)}
              style={{
                marginTop:       "20px",
                padding:         "9px 28px",
                backgroundColor: "#185FA5",
                color:           "white",
                border:          "none",
                borderRadius:    "8px",
                cursor:          "pointer",
                fontSize:        "13px",
                fontWeight:      "500",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showModal && (
        <Modal
          title={editProduct ? "Edit Product" : "Add New Product"}
          onClose={() => setShowModal(false)}
          footer={<>
            <button onClick={() => setShowModal(false)} style={{ padding: "8px 16px", border: "1px solid var(--border)", borderRadius: 8, background: "none", cursor: "pointer", color: "var(--text-primary)", fontSize: 13 }}>Cancel</button>
            <button onClick={handleSave} disabled={saving} style={{ padding: "8px 20px", background: "#185FA5", color: "#fff", border: "none", borderRadius: 8, cursor: saving ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 500, opacity: saving ? 0.7 : 1 }}>
              {saving ? "Saving…" : editProduct ? "Update" : "Create"}
            </button>
          </>}
        >
          <Field label="Product Name" name="productName" value={form.productName} onChange={handleFormChange} placeholder="Product name" required />
          <Field label="Category" name="categoryType" value={form.categoryType} onChange={handleFormChange} placeholder="Select or type a category…" list="category-options" />
          <datalist id="category-options">
            {categoryOptions.map(category => (
              <option key={category} value={category} />
            ))}
          </datalist>
          <Field label="Price" name="price" type="number" value={form.price} onChange={handleFormChange} placeholder="0.00" />
          <Field label="Stock Quantity" name="stockQuantity" type="number" value={form.stockQuantity} onChange={handleFormChange} placeholder="0" />
          <Field label="Image URL" name="imgUrl" value={form.imgUrl} onChange={handleFormChange} placeholder="https://…" />
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-muted)", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Description</label>
            <textarea name="description" value={form.description} onChange={handleFormChange} placeholder="Product description…" rows={3}
              style={{ width: "100%", padding: "9px 12px", fontSize: 13.5, border: "1px solid var(--border)", borderRadius: 8, background: "var(--bg-input)", color: "var(--text-primary)", outline: "none", resize: "vertical", fontFamily: "inherit" }}
              onFocus={e => e.target.style.borderColor = "#378ADD"} onBlur={e => e.target.style.borderColor = "var(--border)"} />
          </div>

          {form.imgUrl && (
            <div style={{ textAlign: "center", marginTop: "10px" }}>
              <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>
                Image Preview:
              </p>
              <img
                src={`/images/${form.imgUrl}`}
                alt="preview"
                style={{
                  width:        "100px",
                  height:       "100px",
                  objectFit:    "contain",
                  border:       "1px solid var(--border)",
                  borderRadius: "8px",
                  padding:      "5px",
                }}
                onError={e => e.target.style.display = "none"}
              />
            </div>
          )}
        </Modal>
      )}

      {deleteTarget && (
        <Modal title="Delete Product" onClose={() => setDeleteTarget(null)}
          footer={<>
            <button onClick={() => setDeleteTarget(null)} style={{ padding: "8px 16px", border: "1px solid var(--border)", borderRadius: 8, background: "none", cursor: "pointer", color: "var(--text-primary)", fontSize: 13 }}>Cancel</button>
            <button onClick={handleDelete} style={{ padding: "8px 20px", background: "#A32D2D", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Delete</button>
          </>}>
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Are you sure you want to delete <strong style={{ color: "var(--text-primary)" }}>{getProductName(deleteTarget)}</strong>? This action cannot be undone.</p>
        </Modal>
      )}
      
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ORDERS PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function OrdersPage({ toast }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [searchId, setSearchId] = useState("");
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try { setOrders(await api.getOrders()); }
    catch { toast("Failed to load orders", "error"); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSearchById = async () => {
    if (!searchId) { load(); return; }
    setLoading(true);
    try {
      const o = await api.getOrder(parseInt(searchId));
      setOrders([o]);
    } catch { toast("Order not found", "error"); setOrders([]); }
    finally { setLoading(false); }
  };

  const filtered = orders.filter(o => !filter || JSON.stringify(o).toLowerCase().includes(filter.toLowerCase()));

  const statusColor = (s) => {
    const m = { PENDING: "amber", DELIVERED: "green", CANCELLED: "red", PROCESSING: "blue", SHIPPED: "teal" };
    return m[getDisplayValue(s, "").toUpperCase()] || "blue";
  };

  const normalizeKey = (key) => String(key).replace(/[_\s]/g, "").toLowerCase();
  const getOrderKeys = (o) => Object.keys(o).filter(k => {
    const normalized = normalizeKey(k);
    return normalized !== "id" && normalized !== "orderid";
  });
  const getOrderId = (o) => o?.id || o?.order_id || o?.orderId || o?.orderid || o?.order || o?.orderID;
  const getOrderHeaderLabel = (key) => {
    const normalized = normalizeKey(key);
    if (normalized === "quantity" || normalized === "orderquantity") return "Order Quantity";
    return String(key).replace(/_/g, " ");
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Orders</h2>
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>{orders.length} total orders</p>
      </div>

      <SearchBar
        value={filter} onChange={setFilter} placeholder="Filter orders…"
        searchId={searchId} onSearchIdChange={setSearchId} onSearch={handleSearchById}
      />

      <div style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        {loading ? <Loader /> : filtered.length === 0 ? <Empty icon="🧾" message="No orders found" /> : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--bg-surface)" }}>
                  {["Order ID", ...getOrderKeys(filtered[0] || {}), "Actions"].map(h => (
                    <th key={h} style={{ padding: "11px 16px", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textAlign: "left", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "0.5px solid var(--border)", whiteSpace: "nowrap" }}>{h === 'Order ID' ? h : getOrderHeaderLabel(h).toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((o, i) => {
                  const id = o.id || o.order_id || i + 1;
                  const keys = getOrderKeys(o);
                  return (
                    <tr key={id} style={{ borderBottom: "0.5px solid var(--border)" }}
                      onMouseEnter={e => e.currentTarget.style.background = "var(--bg-hover)"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>#{getOrderId(o) || i + 1}</td>
                      {keys.map(k => (
                        <td key={k} style={{ padding: "12px 16px", fontSize: 13, color: "var(--text-primary)" }}>
                          {k.toLowerCase().includes("status") ? (
                            <Badge label={o[k] || "—"} color={statusColor(o[k])} />
                          ) : k.toLowerCase().includes("price") || k.toLowerCase().includes("amount") || k.toLowerCase().includes("total") ? (
                            <span style={{ fontWeight: 600, color: "#0F6E56" }}>{formatCurrency(o[k])}</span>
                          ) : (
                            <span>{getDisplayValue(o[k])}</span>
                          )}
                        </td>
                      ))}
                      <td style={{ padding: "12px 16px" }}>
                        <button onClick={() => setSelected(o)} style={{ padding: "5px 12px", fontSize: 12.5, border: "1px solid var(--border)", borderRadius: 7, background: "none", cursor: "pointer", color: "var(--text-primary)", fontWeight: 500 }}>View</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <Modal title={`Order #${selected.id || selected.order_id}`} onClose={() => setSelected(null)}
          footer={<button onClick={() => setSelected(null)} style={{ padding: "8px 16px", border: "1px solid var(--border)", borderRadius: 8, background: "none", cursor: "pointer", color: "var(--text-primary)", fontSize: 13 }}>Close</button>}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {Object.entries(selected).map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "0.5px solid var(--border)" }}>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{k.replace(/_/g, " ")}</span>
                <span style={{ fontSize: 13.5, color: "var(--text-primary)", fontWeight: 500 }}>{getDisplayValue(v)}</span>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// USERS PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function UsersPage({ toast }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [searchId, setSearchId] = useState("");
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try { setUsers(await api.getUsers()); }
    catch { toast("Failed to load users", "error"); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSearchById = async () => {
    if (!searchId) { load(); return; }
    setLoading(true);
    try {
      const u = await api.getUser(parseInt(searchId));
      setUsers([u]);
    } catch { toast("User not found", "error"); setUsers([]); }
    finally { setLoading(false); }
  };

  const filtered = users.filter(u => !filter || JSON.stringify(u).toLowerCase().includes(filter.toLowerCase()));

  const getInitials = (u) => {
    const name = u.username || u.name || u.email || "U";
    return name.slice(0, 2).toUpperCase();
  };

  const avatarColors = ["#185FA5", "#0F6E56", "#534AB7", "#993556", "#854F0B", "#3B6D11"];
  const getColor = (id) => avatarColors[(id || 0) % avatarColors.length];

  const getDataKeys = (u) => Object.keys(u).filter(k => k !== "id" && k !== "user_id" && !k.toLowerCase().includes("password"));

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Users</h2>
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>{users.length} registered users</p>
      </div>

      <SearchBar
        value={filter} onChange={setFilter} placeholder="Filter users…"
        searchId={searchId} onSearchIdChange={setSearchId} onSearch={handleSearchById}
      />

      <div style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        {loading ? <Loader /> : filtered.length === 0 ? <Empty icon="👥" message="No users found" /> : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--bg-surface)" }}>
                  {["User", "ID", ...(filtered[0] ? getDataKeys(filtered[0]) : []), "Actions"].map(h => (
                    <th key={h} style={{ padding: "11px 16px", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textAlign: "left", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "0.5px solid var(--border)", whiteSpace: "nowrap" }}>{h.replace(/_/g, " ")}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => {
                  const id = u.id || u.user_id || i + 1;
                  const keys = getDataKeys(u);
                  return (
                    <tr key={id} style={{ borderBottom: "0.5px solid var(--border)" }}
                      onMouseEnter={e => e.currentTarget.style.background = "var(--bg-hover)"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ width: 34, height: 34, borderRadius: "50%", background: getColor(id), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12.5, fontWeight: 700, color: "#fff" }}>
                          {getInitials(u)}
                        </div>
                      </td>
                      <td style={{ padding: "12px 16px", fontSize: 13, color: "var(--text-muted)" }}>#{id}</td>
                      {keys.map(k => (
                        <td key={k} style={{ padding: "12px 16px", fontSize: 13.5, color: "var(--text-primary)" }}>
                          {k.toLowerCase().includes("email") ? (
                            <span style={{ color: "#185FA5" }}>{u[k] || "—"}</span>
                          ) : (
                            <span>{getDisplayValue(u[k])}</span>
                          )}
                        </td>
                      ))}
                      <td style={{ padding: "12px 16px" }}>
                        <button onClick={() => setSelected(u)} style={{ padding: "5px 12px", fontSize: 12.5, border: "1px solid var(--border)", borderRadius: 7, background: "none", cursor: "pointer", color: "var(--text-primary)", fontWeight: 500 }}>View</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <Modal title="User Details" onClose={() => setSelected(null)}
          footer={<button onClick={() => setSelected(null)} style={{ padding: "8px 16px", border: "1px solid var(--border)", borderRadius: 8, background: "none", cursor: "pointer", color: "var(--text-primary)", fontSize: 13 }}>Close</button>}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20, padding: "16px", background: "var(--bg-surface)", borderRadius: 10 }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: getColor(selected.id || selected.user_id), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, color: "#fff" }}>
              {getInitials(selected)}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{selected.username || selected.name || "User"}</div>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{selected.email || `ID: ${selected.id || selected.user_id}`}</div>
            </div>
          </div>
          {Object.entries(selected).filter(([k]) => !k.toLowerCase().includes("password")).map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "0.5px solid var(--border)" }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{k.replace(/_/g, " ")}</span>
              <span style={{ fontSize: 13.5, color: "var(--text-primary)", fontWeight: 500 }}>{getDisplayValue(v)}</span>
            </div>
          ))}
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════════
function Dashboard({ toast }) {
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0 });
  const [loading, setLoading] = useState(true);
  const [recentProducts, setRecentProducts] = useState([]);

  useEffect(() => {
    Promise.all([api.getProducts(), api.getOrders(), api.getUsers()])
      .then(([products, orders, users]) => {
        setStats({ products: products.length, orders: orders.length, users: users.length });
        setRecentProducts(products.slice(0, 5));
      })
      .catch(() => toast("Failed to load dashboard data", "error"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Dashboard</h2>
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>Overview of your inventory system</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginBottom: 28 }}>
        <StatCard label="Total Products" value={stats.products} icon="📦" accent="#185FA5" />
        <StatCard label="Total Orders" value={stats.orders} icon="🧾" accent="#0F6E56" />
        <StatCard label="Total Users" value={stats.users} icon="👥" accent="#534AB7" />
      </div>

      <div style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "0.5px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>Recent Products</span>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Last 5 entries</span>
        </div>
        {recentProducts.length === 0 ? <Empty icon="📦" message="No products yet" /> : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--bg-surface)" }}>
                {["Name", "Category", "Price"].map(h => (
                  <th key={h} style={{ padding: "10px 20px", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textAlign: "left", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "0.5px solid var(--border)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentProducts.map((p, i) => (
                <tr key={i} style={{ borderBottom: "0.5px solid var(--border)" }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--bg-hover)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <td style={{ padding: "12px 20px", fontSize: 13.5, fontWeight: 500 }}>{getProductName(p)}</td>
                  <td style={{ padding: "12px 20px" }}><Badge label={getCategoryLabel(p)} color="blue" /></td>
                  <td style={{ padding: "12px 20px", fontWeight: 600, color: "#0F6E56" }}>{formatCurrency(p.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [toasts, setToasts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toast = useCallback((message, type = "info") => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "⊞" },
    { id: "products", label: "Products", icon: "📦" },
    { id: "orders", label: "Orders", icon: "🧾" },
    { id: "users", label: "Users", icon: "👥" },
  ];

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --bg-card: #ffffff;
          --bg-surface: #f8f9fb;
          --bg-input: #ffffff;
          --bg-hover: #f4f6f9;
          --text-primary: #111827;
          --text-muted: #6b7280;
          --border: rgba(0,0,0,0.1);
          --sidebar-bg: #0d1b2e;
          --sidebar-text: rgba(255,255,255,0.7);
          --sidebar-active: #ffffff;
          --sidebar-accent: #378ADD;
        }
        @media (prefers-color-scheme: dark) {
          :root {
            --bg-card: #1a1f2e;
            --bg-surface: #141929;
            --bg-input: #1f2537;
            --bg-hover: #222840;
            --text-primary: #f1f5f9;
            --text-muted: #8b9ab5;
            --border: rgba(255,255,255,0.08);
          }
        }
        body { font-family: 'Segoe UI', system-ui, sans-serif; background: var(--bg-surface); color: var(--text-primary); min-height: 100vh; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.15); border-radius: 3px; }
      `}</style>

      <Toast toasts={toasts} />

      <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
        {/* Sidebar */}
        <div style={{
          width: sidebarOpen ? 230 : 60, background: "var(--sidebar-bg)",
          display: "flex", flexDirection: "column", flexShrink: 0,
          transition: "width 0.2s ease", overflow: "hidden",
        }}>
          <div style={{ padding: "20px 16px 16px", borderBottom: "0.5px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, background: "#378ADD", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>📦</div>
            {sidebarOpen && (
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 13, whiteSpace: "nowrap" }}>Inventory</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10.5, whiteSpace: "nowrap" }}>Management System</div>
              </div>
            )}
          </div>

          <nav style={{ flex: 1, padding: "12px 0" }}>
            {navItems.map(item => (
              <button key={item.id} onClick={() => setPage(item.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 12, width: "100%",
                  padding: "10px 16px", background: page === item.id ? "rgba(55,138,221,0.18)" : "none",
                  border: "none", cursor: "pointer", color: page === item.id ? "#378ADD" : "var(--sidebar-text)",
                  fontSize: 13.5, textAlign: "left", borderLeft: page === item.id ? "3px solid #378ADD" : "3px solid transparent",
                  transition: "all 0.15s", whiteSpace: "nowrap",
                }}>
                <span style={{ fontSize: 17, flexShrink: 0 }}>{item.icon}</span>
                {sidebarOpen && <span style={{ fontWeight: page === item.id ? 600 : 400 }}>{item.label}</span>}
              </button>
            ))}
          </nav>

          <div style={{ padding: "12px 16px", borderTop: "0.5px solid rgba(255,255,255,0.08)" }}>
            <button onClick={() => setSidebarOpen(s => !s)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", fontSize: 18, display: "flex", alignItems: "center" }}>
              {sidebarOpen ? "◀" : "▶"}
            </button>
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Top bar */}
          <div style={{ background: "var(--bg-card)", borderBottom: "0.5px solid var(--border)", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
            <div style={{ fontSize: 14, color: "var(--text-muted)" }}>
              <span style={{ color: "var(--text-muted)" }}>IMS</span>
              <span style={{ margin: "0 6px" }}>/</span>
              <span style={{ color: "var(--text-primary)", fontWeight: 500, textTransform: "capitalize" }}>{page}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ fontSize: 12, color: "var(--text-muted)", background: "var(--bg-surface)", padding: "4px 10px", borderRadius: 6, border: "0.5px solid var(--border)" }}>
                API: <span style={{ color: "#0F6E56", fontWeight: 500 }}>localhost:8080</span>
              </div>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#185FA5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff" }}>A</div>
            </div>
          </div>

          {/* Page content */}
          <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
            {page === "dashboard" && <Dashboard toast={toast} />}
            {page === "products" && <ProductsPage toast={toast} />}
            {page === "orders" && <OrdersPage toast={toast} />}
            {page === "users" && <UsersPage toast={toast} />}
          </div>
        </div>
      </div>
    </>
  );
}
