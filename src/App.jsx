import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  LayoutDashboard, Package, ShoppingCart, TrendingUp, Truck, Users,
  Sparkles, Plus, Trash2, Pencil, Search, X, Calculator, CheckCircle2,
  XCircle, Clock, ChevronRight, Save, AlertCircle, Boxes, Wallet,
  ArrowUpRight, ArrowDownRight, Instagram, Link as LinkIcon, Menu,
  Lock, LogOut, Image as ImageIcon, Upload, Settings as SettingsIcon, Eye, EyeOff
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from "recharts";

/* ---------------------------------------------------------------------- */
/* Sabitler                                                                */
/* ---------------------------------------------------------------------- */

const PLATFORMS = ["Trendyol", "Hepsiburada", "N11", "Amazon", "Kendi Sitem", "Diğer"];
const ORDER_STATUS = ["Beklemede", "Hazırlanıyor", "Kargoya Verildi", "Teslim Edildi", "İptal"];
const STATUS_COLOR = {
  "Beklemede": "#A79FAE",
  "Hazırlanıyor": "#D9A066",
  "Kargoya Verildi": "#7FA7D9",
  "Teslim Edildi": "#6FAFA0",
  "İptal": "#D98080",
};
const UGC_STATUS = ["Beklemede", "Onaylandı", "Reddedildi"];
const UGC_STATUS_COLOR = { "Beklemede": "#D9A066", "Onaylandı": "#6FAFA0", "Reddedildi": "#D98080" };
const CHART_COLORS = ["#8E7CC3", "#6FAFA0", "#D9A066", "#D98080", "#7FA7D9", "#A79FAE"];

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const tl = (n) => (Number(n) || 0).toLocaleString("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 2 });
const num = (n, d = 2) => (Number(n) || 0).toLocaleString("tr-TR", { maximumFractionDigits: d });

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Dosya okunamadı"));
    reader.readAsDataURL(file);
  });
}

const DEFAULT_LOGO = "data:image/png;base64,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";

const seedProducts = () => ([
  { id: uid(), sku: "AKS-1023", name: "Krom Menteşe Seti", category: "Mobilya Aksesuarı", desi: 1.4, parts: 4, stock: 320, cost: 18.5, price: 34.9, supplier: "Metal Form Ltd." },
  { id: uid(), sku: "AKS-2044", name: "Çekmece Rayı 45cm", category: "Mobilya Aksesuarı", desi: 3.2, parts: 2, stock: 140, cost: 62, price: 109, supplier: "Metal Form Ltd." },
  { id: uid(), sku: "YP-3390", name: "Blender Bıçak Grubu", category: "Yedek Parça", desi: 0.6, parts: 3, stock: 85, cost: 27, price: 54.9, supplier: "Ege Elektronik" },
  { id: uid(), sku: "YP-3391", name: "Blender Conta Seti", category: "Yedek Parça", desi: 0.2, parts: 6, stock: 410, cost: 4.2, price: 12.9, supplier: "Ege Elektronik" },
]);

const seedOrders = () => ([
  { id: uid(), no: "SP-100231", date: "2026-08-18", customer: "Aylin K.", platform: "Trendyol", status: "Teslim Edildi", items: [{ sku: "AKS-1023", qty: 6 }, { sku: "YP-3391", qty: 12 }] },
  { id: uid(), no: "SP-100232", date: "2026-08-21", customer: "Barış T.", platform: "Hepsiburada", status: "Kargoya Verildi", items: [{ sku: "AKS-2044", qty: 2 }] },
  { id: uid(), no: "SP-100233", date: "2026-08-24", customer: "Nur D.", platform: "N11", status: "Hazırlanıyor", items: [{ sku: "YP-3390", qty: 3 }] },
  { id: uid(), no: "SP-100234", date: "2026-08-25", customer: "Selim A.", platform: "Kendi Sitem", status: "Beklemede", items: [{ sku: "AKS-1023", qty: 20 }, { sku: "AKS-2044", qty: 4 }] },
]);

const seedSuppliers = () => ([
  { id: uid(), name: "Metal Form Ltd.", contact: "0212 555 12 34", city: "İstanbul", leadtime: 5, note: "Menteşe ve ray grubu ana tedarikçisi." },
  { id: uid(), name: "Ege Elektronik", contact: "0232 444 98 12", city: "İzmir", leadtime: 3, note: "Küçük ev aleti yedek parçaları." },
]);

/* ---------------------------------------------------------------------- */
/* Storage yardımcıları                                                    */
/* ---------------------------------------------------------------------- */
/* Bu bağımsız (standalone) sürümde veriler tarayıcının localStorage'ında  */
/* saklanır. Bu SADECE aynı tarayıcı/cihazda kalıcıdır — ortağınızla ya da */
/* başka bir cihazla otomatik senkronize OLMAZ. Birden çok kullanıcının   */
/* aynı verileri görmesi için gerçek bir veritabanına (ör. Supabase)      */
/* bağlanmanız gerekir — bkz. README.md "Sonraki Adım" bölümü.            */

const STORAGE_PREFIX = "gnh_panel_";

async function loadKey(key, fallback) {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (raw) return JSON.parse(raw);
    return fallback;
  } catch {
    return fallback;
  }
}
async function saveKey(key, value) {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    /* sessizce yut - localStorage dolu/erişilemez olsa da oturum içinde çalışmaya devam eder */
  }
}

/* ---------------------------------------------------------------------- */
/* Küçük UI parçaları                                                       */
/* ---------------------------------------------------------------------- */

function Field({ label, children }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 12.5, color: "var(--muted)" }}>
      <span style={{ letterSpacing: ".03em", textTransform: "uppercase", fontWeight: 600 }}>{label}</span>
      {children}
    </label>
  );
}

const inputStyle = {
  background: "var(--panel-2)",
  border: "1px solid var(--border)",
  borderRadius: 8,
  padding: "9px 11px",
  color: "var(--text)",
  fontSize: 14,
  fontFamily: "inherit",
  outline: "none",
};

function TextInput(props) {
  return <input {...props} style={{ ...inputStyle, ...(props.style || {}) }} onFocus={(e) => (e.target.style.borderColor = "var(--accent)")} onBlur={(e) => { e.target.style.borderColor = "var(--border)"; props.onBlur && props.onBlur(e); }} />;
}
function Select(props) {
  return (
    <select {...props} style={{ ...inputStyle, ...(props.style || {}) }}>
      {props.children}
    </select>
  );
}

function Badge({ children, color }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 9px",
      borderRadius: 999, fontSize: 11.5, fontWeight: 700, letterSpacing: ".02em",
      color, background: color + "22", border: `1px solid ${color}55`, whiteSpace: "nowrap",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 99, background: color }} />
      {children}
    </span>
  );
}

function Btn({ children, onClick, variant = "primary", style, type = "button", disabled }) {
  const variants = {
    primary: { background: "var(--accent)", color: "#FFFFFF", border: "1px solid var(--accent)" },
    ghost: { background: "transparent", color: "var(--text)", border: "1px solid var(--border)" },
    danger: { background: "transparent", color: "var(--danger)", border: "1px solid #D9808055" },
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{
      display: "inline-flex", alignItems: "center", gap: 7, padding: "9px 14px",
      borderRadius: 8, fontSize: 13.5, fontWeight: 700, cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1, transition: "transform .12s ease, opacity .12s ease",
      fontFamily: "inherit", ...variants[variant], ...style,
    }}
      onMouseDown={(e) => !disabled && (e.currentTarget.style.transform = "scale(.97)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {children}
    </button>
  );
}

function Panel({ children, style }) {
  return <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 14, padding: 20, ...style }}>{children}</div>;
}

function StatCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <Panel style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: ".05em", color: "var(--muted)", fontWeight: 700 }}>{label}</span>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: (accent || "#8E7CC3") + "20", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={15} color={accent || "#8E7CC3"} />
        </div>
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 24, fontWeight: 700, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "var(--muted)" }}>{sub}</div>}
    </Panel>
  );
}

/* Kargo etiketi tarzı imza kart - desi rozeti */
function DesiStamp({ desi }) {
  return (
    <div style={{
      position: "relative", display: "inline-flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", width: 52, height: 52, borderRadius: "50%",
      border: "2px dashed #8E7CC399", transform: "rotate(-8deg)", flexShrink: 0,
      background: "#8E7CC30F",
    }}>
      <span style={{ fontFamily: "var(--font-mono)", fontWeight: 800, fontSize: 14, color: "var(--accent)", lineHeight: 1 }}>{num(desi, 1)}</span>
      <span style={{ fontSize: 7.5, letterSpacing: ".08em", color: "var(--accent)", fontWeight: 700 }}>DESİ</span>
    </div>
  );
}

function EmptyState({ icon: Icon, title, sub }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 20px", color: "var(--muted)", gap: 8, textAlign: "center" }}>
      <Icon size={28} strokeWidth={1.5} />
      <div style={{ fontWeight: 700, color: "var(--text)", fontSize: 14.5 }}>{title}</div>
      {sub && <div style={{ fontSize: 13 }}>{sub}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* DASHBOARD                                                                */
/* ---------------------------------------------------------------------- */

function Dashboard({ products, orders, ugc, setTab }) {
  const stockValue = products.reduce((s, p) => s + p.stock * p.cost, 0);
  const openOrders = orders.filter((o) => !["Teslim Edildi", "İptal"].includes(o.status)).length;
  const revenue = orders.reduce((sum, o) => {
    const isCancelled = o.status === "İptal";
    if (isCancelled) return sum;
    return sum + o.items.reduce((s, it) => {
      const p = products.find((pp) => pp.sku === it.sku);
      return s + (p ? p.price * it.qty : 0);
    }, 0);
  }, 0);
  const pendingUgc = ugc.filter((u) => u.status === "Beklemede").length;

  const platformData = PLATFORMS.map((pl) => ({
    name: pl,
    adet: orders.filter((o) => o.platform === pl).length,
  })).filter((d) => d.adet > 0);

  const statusData = ORDER_STATUS.map((s) => ({ name: s, value: orders.filter((o) => o.status === s).length })).filter((d) => d.value > 0);

  const lowStock = products.filter((p) => p.stock < 50).sort((a, b) => a.stock - b.stock).slice(0, 5);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700 }}>Operasyon Özeti</h1>
        <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: 13.5 }}>Depo, stok ve satış durumunuzun anlık görünümü.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 14 }}>
        <StatCard icon={Boxes} label="Ürün Çeşidi" value={products.length} sub={`Toplam ${num(products.reduce((s, p) => s + p.stock, 0), 0)} adet stok`} />
        <StatCard icon={Wallet} label="Stok Değeri (Maliyet)" value={tl(stockValue)} sub="Depodaki toplam maliyet" accent="#6FAFA0" />
        <StatCard icon={ShoppingCart} label="Açık Sipariş" value={openOrders} sub={`${orders.length} toplam sipariş`} accent="#7FA7D9" />
        <StatCard icon={TrendingUp} label="Tahmini Ciro" value={tl(revenue)} sub="İptaller hariç, satış fiyatı üzerinden" />
        <StatCard icon={Sparkles} label="Bekleyen UGC Başvurusu" value={pendingUgc} sub={`${ugc.length} toplam başvuru`} accent="#D9A066" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 16 }}>
        <Panel>
          <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 14.5 }}>Platforma Göre Sipariş Sayısı</div>
          {platformData.length ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={platformData}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={{ stroke: "var(--border)" }} tickLine={false} />
                <YAxis tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={{ background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13 }} cursor={{ fill: "var(--border)", opacity: 0.3 }} />
                <Bar dataKey="adet" fill="var(--accent)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <EmptyState icon={ShoppingCart} title="Henüz sipariş yok" />}
        </Panel>

        <Panel>
          <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 14.5 }}>Sipariş Durum Dağılımı</div>
          {statusData.length ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3}>
                  {statusData.map((d, i) => <Cell key={i} fill={STATUS_COLOR[d.name] || CHART_COLORS[i % CHART_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13 }} />
                <Legend wrapperStyle={{ fontSize: 11.5 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : <EmptyState icon={ShoppingCart} title="Henüz sipariş yok" />}
        </Panel>
      </div>

      <Panel>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div style={{ fontWeight: 700, fontSize: 14.5, display: "flex", alignItems: "center", gap: 8 }}>
            <AlertCircle size={16} color="var(--danger)" /> Kritik Stok Seviyesi (&lt; 50 adet)
          </div>
          <button onClick={() => setTab("urunler")} style={{ background: "none", border: "none", color: "var(--accent)", fontSize: 12.5, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
            Tümünü gör <ChevronRight size={13} />
          </button>
        </div>
        {lowStock.length ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {lowStock.map((p) => (
              <div key={p.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", background: "var(--panel-2)", borderRadius: 8, fontSize: 13 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent)", fontWeight: 700 }}>{p.sku}</span>
                  <span style={{ color: "var(--muted)" }}>{p.name}</span>
                </span>
                <Badge color={p.stock === 0 ? "#D98080" : "#D9A066"}>{p.stock} adet</Badge>
              </div>
            ))}
          </div>
        ) : <EmptyState icon={CheckCircle2} title="Kritik stokta ürün yok" sub="Tüm ürünler güvenli seviyede." />}
      </Panel>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* ÜRÜNLER                                                                  */
/* ---------------------------------------------------------------------- */

function emptyProduct() {
  return { id: null, sku: "", name: "", category: "", desi: "", parts: "", stock: "", cost: "", price: "", supplier: "", image: "" };
}

function ImageUploader({ value, onChange, size = 64, rounded = 10, fit = "cover", width }) {
  const [busy, setBusy] = useState(false);
  const inputId = useMemo(() => "img-" + uid(), []);
  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const b64 = await fileToBase64(file);
      onChange(b64);
    } catch {
      /* dosya okunamadı, sessizce geç */
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{
        width: width || size, height: size, borderRadius: rounded, background: "var(--panel-2)",
        border: "1px dashed var(--border)", display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden", flexShrink: 0, padding: fit === "contain" ? 8 : 0,
      }}>
        {value ? <img src={value} alt="" style={{ width: "100%", height: "100%", objectFit: fit }} /> : <ImageIcon size={18} color="var(--muted)" />}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label htmlFor={inputId} style={{
          display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 12px", borderRadius: 8,
          border: "1px solid var(--border)", background: "var(--panel-2)", color: "var(--text)",
          fontSize: 12.5, fontWeight: 700, cursor: "pointer", width: "fit-content",
        }}>
          <Upload size={13} /> {busy ? "Yükleniyor..." : value ? "Görseli Değiştir" : "Görsel Yükle"}
        </label>
        <input id={inputId} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
        {value && <button onClick={() => onChange("")} style={{ background: "none", border: "none", color: "var(--danger)", fontSize: 11.5, cursor: "pointer", textAlign: "left", padding: 0 }}>Görseli kaldır</button>}
      </div>
    </div>
  );
}

function ProductForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(initial);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const valid = f.sku.trim() && f.name.trim();
  return (
    <Panel style={{ marginBottom: 16 }}>
      <div style={{ fontWeight: 700, marginBottom: 14 }}>{initial.id ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}</div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 12.5, color: "var(--muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".03em", marginBottom: 8 }}>Ürün Görseli</div>
        <ImageUploader value={f.image} onChange={(img) => setF({ ...f, image: img })} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
        <Field label="Stok Kodu (SKU)"><TextInput value={f.sku} onChange={set("sku")} placeholder="AKS-1023" /></Field>
        <Field label="Ürün Adı"><TextInput value={f.name} onChange={set("name")} placeholder="Krom Menteşe Seti" /></Field>
        <Field label="Kategori"><TextInput value={f.category} onChange={set("category")} placeholder="Mobilya Aksesuarı" /></Field>
        <Field label="Desi"><TextInput type="number" step="0.1" value={f.desi} onChange={set("desi")} placeholder="1.4" /></Field>
        <Field label="Parça Sayısı"><TextInput type="number" value={f.parts} onChange={set("parts")} placeholder="4" /></Field>
        <Field label="Stok Adedi"><TextInput type="number" value={f.stock} onChange={set("stock")} placeholder="320" /></Field>
        <Field label="Maliyet (₺)"><TextInput type="number" step="0.01" value={f.cost} onChange={set("cost")} placeholder="18.50" /></Field>
        <Field label="Satış Fiyatı (₺)"><TextInput type="number" step="0.01" value={f.price} onChange={set("price")} placeholder="34.90" /></Field>
        <Field label="Tedarikçi"><TextInput value={f.supplier} onChange={set("supplier")} placeholder="Metal Form Ltd." /></Field>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        <Btn onClick={() => valid && onSave(f)} disabled={!valid}><Save size={14} /> Kaydet</Btn>
        <Btn variant="ghost" onClick={onCancel}><X size={14} /> Vazgeç</Btn>
      </div>
    </Panel>
  );
}

function Urunler({ products, setProducts }) {
  const [editing, setEditing] = useState(null); // null | 'new' | product
  const [query, setQuery] = useState("");

  const filtered = products.filter((p) =>
    (p.sku + p.name + p.category + p.supplier).toLowerCase().includes(query.toLowerCase())
  );

  const save = (f) => {
    const clean = {
      ...f,
      desi: parseFloat(f.desi) || 0,
      parts: parseInt(f.parts) || 0,
      stock: parseInt(f.stock) || 0,
      cost: parseFloat(f.cost) || 0,
      price: parseFloat(f.price) || 0,
    };
    if (clean.id) {
      setProducts(products.map((p) => (p.id === clean.id ? clean : p)));
    } else {
      setProducts([...products, { ...clean, id: uid() }]);
    }
    setEditing(null);
  };
  const remove = (id) => setProducts(products.filter((p) => p.id !== id));

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, gap: 12, flexWrap: "wrap" }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700 }}>Ürün &amp; Stok Yönetimi</h1>
          <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: 13.5 }}>SKU, desi, parça sayısı ve stok bilgilerini yönetin.</p>
        </div>
        {!editing && <Btn onClick={() => setEditing(emptyProduct())}><Plus size={15} /> Yeni Ürün</Btn>}
      </div>

      {editing && <ProductForm initial={editing.id ? editing : emptyProduct()} onSave={save} onCancel={() => setEditing(null)} />}

      {!editing && (
        <div style={{ position: "relative", marginBottom: 14, maxWidth: 340 }}>
          <Search size={15} style={{ position: "absolute", left: 11, top: 11, color: "var(--muted)" }} />
          <TextInput value={query} onChange={(e) => setQuery(e.target.value)} placeholder="SKU, ürün adı, tedarikçi ara..." style={{ paddingLeft: 32, width: "100%" }} />
        </div>
      )}

      {filtered.length === 0 ? (
        <Panel><EmptyState icon={Package} title="Ürün bulunamadı" sub="Yeni ürün ekleyerek başlayın." /></Panel>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map((p) => {
            const margin = p.price ? (((p.price - p.cost) / p.price) * 100) : 0;
            return (
              <Panel key={p.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: 16 }}>
                {p.image ? (
                  <img src={p.image} alt={p.name} style={{ width: 52, height: 52, borderRadius: 10, objectFit: "cover", flexShrink: 0, border: "1px solid var(--border)" }} />
                ) : (
                  <div style={{ width: 52, height: 52, borderRadius: 10, background: "var(--panel-2)", border: "1px dashed var(--border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <ImageIcon size={16} color="var(--muted)" />
                  </div>
                )}
                <DesiStamp desi={p.desi} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--accent)", fontSize: 13.5 }}>{p.sku}</span>
                    <span style={{ fontWeight: 700, fontSize: 14.5 }}>{p.name}</span>
                    {p.category && <Badge color="#7FA7D9">{p.category}</Badge>}
                  </div>
                  <div style={{ display: "flex", gap: 18, marginTop: 8, flexWrap: "wrap", fontSize: 12.5, color: "var(--muted)" }}>
                    <span><b style={{ color: "var(--text)" }}>{p.parts}</b> parça</span>
                    <span><b style={{ color: p.stock < 50 ? "var(--danger)" : "var(--text)" }}>{num(p.stock, 0)}</b> stokta</span>
                    <span>Maliyet <b style={{ color: "var(--text)" }}>{tl(p.cost)}</b></span>
                    <span>Satış <b style={{ color: "var(--text)" }}>{tl(p.price)}</b></span>
                    <span>Marj <b style={{ color: margin > 25 ? "#6FAFA0" : "#D9A066" }}>%{num(margin, 1)}</b></span>
                    {p.supplier && <span>Tedarikçi: <b style={{ color: "var(--text)" }}>{p.supplier}</b></span>}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                  <button onClick={() => setEditing(p)} title="Düzenle" style={{ background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text)" }}><Pencil size={14} /></button>
                  <button onClick={() => remove(p.id)} title="Sil" style={{ background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--danger)" }}><Trash2 size={14} /></button>
                </div>
              </Panel>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* SİPARİŞLER                                                               */
/* ---------------------------------------------------------------------- */

function emptyOrder() {
  return { id: null, no: "", date: new Date().toISOString().slice(0, 10), customer: "", platform: PLATFORMS[0], status: "Beklemede", items: [] };
}

function OrderForm({ initial, products, onSave, onCancel }) {
  const [f, setF] = useState(initial);
  const [line, setLine] = useState({ sku: products[0]?.sku || "", qty: 1 });

  const addLine = () => {
    if (!line.sku) return;
    setF({ ...f, items: [...f.items, { sku: line.sku, qty: parseInt(line.qty) || 1 }] });
  };
  const removeLine = (i) => setF({ ...f, items: f.items.filter((_, idx) => idx !== i) });
  const totalDesi = f.items.reduce((s, it) => { const p = products.find((pp) => pp.sku === it.sku); return s + (p ? p.desi * it.qty : 0); }, 0);
  const valid = f.no.trim() && f.customer.trim() && f.items.length > 0;

  return (
    <Panel style={{ marginBottom: 16 }}>
      <div style={{ fontWeight: 700, marginBottom: 14 }}>{initial.id ? "Siparişi Düzenle" : "Yeni Sipariş"}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 16 }}>
        <Field label="Sipariş No"><TextInput value={f.no} onChange={(e) => setF({ ...f, no: e.target.value })} placeholder="SP-100235" /></Field>
        <Field label="Müşteri"><TextInput value={f.customer} onChange={(e) => setF({ ...f, customer: e.target.value })} placeholder="Ad Soyad" /></Field>
        <Field label="Tarih"><TextInput type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
        <Field label="Platform">
          <Select value={f.platform} onChange={(e) => setF({ ...f, platform: e.target.value })}>
            {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
          </Select>
        </Field>
        <Field label="Durum">
          <Select value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>
            {ORDER_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
        </Field>
      </div>

      <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".03em", marginBottom: 8 }}>Sipariş Kalemleri</div>
      {f.items.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 10 }}>
          {f.items.map((it, i) => {
            const p = products.find((pp) => pp.sku === it.sku);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--panel-2)", borderRadius: 8, padding: "7px 11px", fontSize: 13 }}>
                <span><span style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}>{it.sku}</span> — {p?.name || "Bilinmeyen ürün"} × {it.qty}</span>
                <button onClick={() => removeLine(i)} style={{ background: "none", border: "none", color: "var(--danger)", cursor: "pointer" }}><Trash2 size={13} /></button>
              </div>
            );
          })}
        </div>
      )}
      <div style={{ display: "flex", gap: 8, alignItems: "flex-end", flexWrap: "wrap" }}>
        <Field label="Ürün (SKU)">
          <Select value={line.sku} onChange={(e) => setLine({ ...line, sku: e.target.value })} style={{ minWidth: 200 }}>
            {products.map((p) => <option key={p.sku} value={p.sku}>{p.sku} — {p.name}</option>)}
          </Select>
        </Field>
        <Field label="Adet"><TextInput type="number" min="1" value={line.qty} onChange={(e) => setLine({ ...line, qty: e.target.value })} style={{ width: 90 }} /></Field>
        <Btn variant="ghost" onClick={addLine}><Plus size={14} /> Kalem Ekle</Btn>
      </div>

      <div style={{ marginTop: 14, fontSize: 13, color: "var(--muted)" }}>Toplam desi: <b style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}>{num(totalDesi, 1)}</b></div>

      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        <Btn onClick={() => valid && onSave(f)} disabled={!valid}><Save size={14} /> Kaydet</Btn>
        <Btn variant="ghost" onClick={onCancel}><X size={14} /> Vazgeç</Btn>
      </div>
    </Panel>
  );
}

function Siparisler({ orders, setOrders, products }) {
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("Tümü");

  const save = (f) => {
    if (f.id) setOrders(orders.map((o) => (o.id === f.id ? f : o)));
    else setOrders([...orders, { ...f, id: uid() }]);
    setEditing(null);
  };
  const remove = (id) => setOrders(orders.filter((o) => o.id !== id));
  const quickStatus = (o, status) => setOrders(orders.map((x) => (x.id === o.id ? { ...x, status } : x)));

  const visible = orders.filter((o) => filter === "Tümü" || o.status === filter).sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, gap: 12, flexWrap: "wrap" }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700 }}>Sipariş Listesi</h1>
          <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: 13.5 }}>Tüm platformlardaki siparişlerinizi tek yerden takip edin.</p>
        </div>
        {!editing && <Btn onClick={() => setEditing(emptyOrder())}><Plus size={15} /> Yeni Sipariş</Btn>}
      </div>

      {editing && <OrderForm initial={editing.id ? editing : emptyOrder()} products={products} onSave={save} onCancel={() => setEditing(null)} />}

      {!editing && (
        <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
          {["Tümü", ...ORDER_STATUS].map((s) => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: "6px 12px", borderRadius: 999, fontSize: 12.5, fontWeight: 700, cursor: "pointer",
              border: `1px solid ${filter === s ? "var(--accent)" : "var(--border)"}`,
              background: filter === s ? "var(--accent)22" : "transparent",
              color: filter === s ? "var(--accent)" : "var(--muted)",
            }}>{s}</button>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <Panel><EmptyState icon={ShoppingCart} title="Sipariş bulunamadı" sub="Bu filtreye uyan sipariş yok." /></Panel>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {visible.map((o) => {
            const desi = o.items.reduce((s, it) => { const p = products.find((pp) => pp.sku === it.sku); return s + (p ? p.desi * it.qty : 0); }, 0);
            const total = o.items.reduce((s, it) => { const p = products.find((pp) => pp.sku === it.sku); return s + (p ? p.price * it.qty : 0); }, 0);
            return (
              <Panel key={o.id} style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700 }}>{o.no}</span>
                      <Badge color="#7FA7D9">{o.platform}</Badge>
                      <Badge color={STATUS_COLOR[o.status]}>{o.status}</Badge>
                    </div>
                    <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>{o.customer} · {new Date(o.date).toLocaleDateString("tr-TR")}</div>
                    <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 4 }}>
                      {o.items.map((it) => `${it.sku}×${it.qty}`).join(", ")}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 15 }}>{tl(total)}</div>
                    <div style={{ fontSize: 11.5, color: "var(--accent)" }}>{num(desi, 1)} desi</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap", alignItems: "center" }}>
                  <Select value={o.status} onChange={(e) => quickStatus(o, e.target.value)} style={{ fontSize: 12.5, padding: "6px 9px" }}>
                    {ORDER_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </Select>
                  <button onClick={() => setEditing(o)} style={{ background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text)" }}><Pencil size={13} /></button>
                  <button onClick={() => remove(o.id)} style={{ background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--danger)" }}><Trash2 size={13} /></button>
                </div>
              </Panel>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* MALİYET & KÂR RAPORU                                                     */
/* ---------------------------------------------------------------------- */

function MaliyetRaporu({ products, orders }) {
  const rows = useMemo(() => products.map((p) => {
    const soldQty = orders.filter((o) => o.status !== "İptal").reduce((s, o) => s + o.items.filter((it) => it.sku === p.sku).reduce((a, it) => a + it.qty, 0), 0);
    const revenue = soldQty * p.price;
    const costTotal = soldQty * p.cost;
    const profit = revenue - costTotal;
    const margin = p.price ? ((p.price - p.cost) / p.price) * 100 : 0;
    return { ...p, soldQty, revenue, costTotal, profit, margin };
  }).sort((a, b) => b.profit - a.profit), [products, orders]);

  const totals = rows.reduce((acc, r) => ({ revenue: acc.revenue + r.revenue, cost: acc.cost + r.costTotal, profit: acc.profit + r.profit }), { revenue: 0, cost: 0, profit: 0 });
  const overallMargin = totals.revenue ? (totals.profit / totals.revenue) * 100 : 0;

  const top5 = rows.filter((r) => r.soldQty > 0).slice(0, 5);

  return (
    <div>
      <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700 }}>Maliyet &amp; Kâr Raporu</h1>
      <p style={{ margin: "4px 0 18px", color: "var(--muted)", fontSize: 13.5 }}>Ürün bazında maliyet, ciro ve kâr marjı analizi (iptaller hariç).</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 18 }}>
        <StatCard icon={TrendingUp} label="Toplam Ciro" value={tl(totals.revenue)} />
        <StatCard icon={Wallet} label="Toplam Maliyet" value={tl(totals.cost)} accent="#D98080" />
        <StatCard icon={totals.profit >= 0 ? ArrowUpRight : ArrowDownRight} label="Net Kâr" value={tl(totals.profit)} accent="#6FAFA0" />
        <StatCard icon={Calculator} label="Genel Kâr Marjı" value={`%${num(overallMargin, 1)}`} />
      </div>

      {top5.length > 0 && (
        <Panel style={{ marginBottom: 18 }}>
          <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 14.5 }}>En Kârlı 5 Ürün</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={top5} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid stroke="var(--border)" horizontal={false} />
              <XAxis type="number" tick={{ fill: "var(--muted)", fontSize: 11.5 }} axisLine={{ stroke: "var(--border)" }} tickLine={false} />
              <YAxis type="category" dataKey="sku" tick={{ fill: "var(--text)", fontSize: 12, fontFamily: "monospace" }} width={80} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13 }} formatter={(v) => tl(v)} />
              <Bar dataKey="profit" fill="#6FAFA0" radius={[0, 6, 6, 0]} name="Kâr" />
            </BarChart>
          </ResponsiveContainer>
        </Panel>
      )}

      <Panel style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--panel-2)" }}>
                {["SKU", "Ürün", "Satılan", "Maliyet/Br.", "Satış/Br.", "Marj", "Ciro", "Kâr"].map((h) => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "var(--muted)", fontWeight: 700, fontSize: 11.5, textTransform: "uppercase", letterSpacing: ".03em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "10px 14px", fontFamily: "var(--font-mono)", color: "var(--accent)" }}>{r.sku}</td>
                  <td style={{ padding: "10px 14px" }}>{r.name}</td>
                  <td style={{ padding: "10px 14px" }}>{num(r.soldQty, 0)}</td>
                  <td style={{ padding: "10px 14px" }}>{tl(r.cost)}</td>
                  <td style={{ padding: "10px 14px" }}>{tl(r.price)}</td>
                  <td style={{ padding: "10px 14px", color: r.margin > 25 ? "#6FAFA0" : "#D9A066" }}>%{num(r.margin, 1)}</td>
                  <td style={{ padding: "10px 14px" }}>{tl(r.revenue)}</td>
                  <td style={{ padding: "10px 14px", fontWeight: 700, color: r.profit >= 0 ? "#6FAFA0" : "var(--danger)" }}>{tl(r.profit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* KARGO / DESİ HESAPLAYICI                                                 */
/* ---------------------------------------------------------------------- */

function DesiHesaplayici({ products }) {
  const [en, setEn] = useState("");
  const [boy, setBoy] = useState("");
  const [yukseklik, setYukseklik] = useState("");
  const [agirlik, setAgirlik] = useState("");
  const [sku, setSku] = useState("");

  const hesapDesi = en && boy && yukseklik ? (parseFloat(en) * parseFloat(boy) * parseFloat(yukseklik)) / 3000 : 0;
  const kargoBirimi = Math.max(hesapDesi, parseFloat(agirlik) || 0);
  const seciliUrun = products.find((p) => p.sku === sku);

  return (
    <div>
      <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700 }}>Kargo Desi Hesaplayıcı</h1>
      <p style={{ margin: "4px 0 18px", color: "var(--muted)", fontSize: 13.5 }}>Standart formül: (En × Boy × Yükseklik) ÷ 3000. Kargo ücreti, desi ile gerçek ağırlıktan büyük olanı esas alır.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Panel>
          <div style={{ fontWeight: 700, marginBottom: 14 }}>Ölçülerden Hesapla</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Field label="En (cm)"><TextInput type="number" value={en} onChange={(e) => setEn(e.target.value)} placeholder="30" /></Field>
            <Field label="Boy (cm)"><TextInput type="number" value={boy} onChange={(e) => setBoy(e.target.value)} placeholder="40" /></Field>
            <Field label="Yükseklik (cm)"><TextInput type="number" value={yukseklik} onChange={(e) => setYukseklik(e.target.value)} placeholder="20" /></Field>
            <Field label="Gerçek Ağırlık (kg)"><TextInput type="number" value={agirlik} onChange={(e) => setAgirlik(e.target.value)} placeholder="6" /></Field>
          </div>

          <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 18 }}>
            <DesiStamp desi={hesapDesi} />
            <div>
              <div style={{ fontSize: 12.5, color: "var(--muted)" }}>Kargo ücretine esas ağırlık</div>
              <div style={{ fontFamily: "var(--font-mono)", fontWeight: 800, fontSize: 22, color: "var(--text)" }}>{num(kargoBirimi, 2)} <span style={{ fontSize: 13, color: "var(--muted)" }}>kg/desi</span></div>
            </div>
          </div>
        </Panel>

        <Panel>
          <div style={{ fontWeight: 700, marginBottom: 14 }}>Ürün Kartından Desi Görüntüle</div>
          <Field label="SKU seç">
            <Select value={sku} onChange={(e) => setSku(e.target.value)}>
              <option value="">— Seçiniz —</option>
              {products.map((p) => <option key={p.sku} value={p.sku}>{p.sku} — {p.name}</option>)}
            </Select>
          </Field>
          {seciliUrun && (
            <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 18 }}>
              <DesiStamp desi={seciliUrun.desi} />
              <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>
                <div><b style={{ color: "var(--text)" }}>{seciliUrun.name}</b></div>
                <div>{seciliUrun.parts} parça · {num(seciliUrun.stock, 0)} adet stok</div>
                <div>100 adet sevkiyat ≈ <b style={{ color: "var(--accent)" }}>{num(seciliUrun.desi * 100, 0)} desi</b></div>
              </div>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* TEDARİKÇİLER                                                             */
/* ---------------------------------------------------------------------- */

function emptySupplier() { return { id: null, name: "", contact: "", city: "", leadtime: "", note: "" }; }

function Tedarikciler({ suppliers, setSuppliers, products }) {
  const [editing, setEditing] = useState(null);
  const save = (f) => {
    const clean = { ...f, leadtime: parseInt(f.leadtime) || 0 };
    if (clean.id) setSuppliers(suppliers.map((s) => (s.id === clean.id ? clean : s)));
    else setSuppliers([...suppliers, { ...clean, id: uid() }]);
    setEditing(null);
  };
  const remove = (id) => setSuppliers(suppliers.filter((s) => s.id !== id));

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, gap: 12, flexWrap: "wrap" }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700 }}>Tedarikçiler</h1>
          <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: 13.5 }}>Ürünlerinizi tedarik ettiğiniz firmalar.</p>
        </div>
        {!editing && <Btn onClick={() => setEditing(emptySupplier())}><Plus size={15} /> Yeni Tedarikçi</Btn>}
      </div>

      {editing && (
        <Panel style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 14 }}>{editing.id ? "Tedarikçiyi Düzenle" : "Yeni Tedarikçi"}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
            <Field label="Firma Adı"><TextInput value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></Field>
            <Field label="İletişim"><TextInput value={editing.contact} onChange={(e) => setEditing({ ...editing, contact: e.target.value })} /></Field>
            <Field label="Şehir"><TextInput value={editing.city} onChange={(e) => setEditing({ ...editing, city: e.target.value })} /></Field>
            <Field label="Teslim Süresi (gün)"><TextInput type="number" value={editing.leadtime} onChange={(e) => setEditing({ ...editing, leadtime: e.target.value })} /></Field>
          </div>
          <div style={{ marginTop: 12 }}>
            <Field label="Not"><TextInput value={editing.note} onChange={(e) => setEditing({ ...editing, note: e.target.value })} /></Field>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <Btn onClick={() => editing.name.trim() && save(editing)}><Save size={14} /> Kaydet</Btn>
            <Btn variant="ghost" onClick={() => setEditing(null)}><X size={14} /> Vazgeç</Btn>
          </div>
        </Panel>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
        {suppliers.map((s) => {
          const count = products.filter((p) => p.supplier === s.name).length;
          return (
            <Panel key={s.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{s.name}</div>
                  <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 4 }}>{s.city}{s.city && s.contact ? " · " : ""}{s.contact}</div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button onClick={() => setEditing(s)} style={{ background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, width: 30, height: 30, cursor: "pointer", color: "var(--text)" }}><Pencil size={13} /></button>
                  <button onClick={() => remove(s.id)} style={{ background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, width: 30, height: 30, cursor: "pointer", color: "var(--danger)" }}><Trash2 size={13} /></button>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                <Badge color="#7FA7D9">{count} ürün</Badge>
                {s.leadtime ? <Badge color="#D9A066">{s.leadtime} gün teslim</Badge> : null}
              </div>
              {s.note && <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 10, lineHeight: 1.5 }}>{s.note}</div>}
            </Panel>
          );
        })}
        {suppliers.length === 0 && <Panel><EmptyState icon={Truck} title="Tedarikçi eklenmedi" /></Panel>}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* UGC BAŞVURU SİSTEMİ                                                      */
/* ---------------------------------------------------------------------- */

function emptyUgc() {
  return { id: null, name: "", email: "", phone: "", platform: "Instagram", handle: "", followers: "", contentType: "Unboxing / Ürün Tanıtımı", sampleLink: "", note: "", status: "Beklemede" };
}

const UGC_CONTENT_TYPES = ["Unboxing / Ürün Tanıtımı", "Kullanım Videosu (Reels/TikTok)", "Canlı Yayın", "Fotoğraf Çekimi", "Yorum / İnceleme"];
const UGC_PLATFORMS = ["Instagram", "TikTok", "YouTube", "X (Twitter)", "Diğer"];

function UgcBasvuruFormu({ onSubmit }) {
  const [f, setF] = useState(emptyUgc());
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const valid = f.name.trim() && (f.email.trim() || f.phone.trim()) && f.handle.trim();

  const submit = () => {
    if (!valid) return;
    onSubmit({ ...f, id: uid(), followers: parseInt(f.followers) || 0, submittedAt: new Date().toISOString() });
    setF(emptyUgc());
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <Panel style={{ maxWidth: 640 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
        <Sparkles size={18} color="var(--accent)" />
        <div style={{ fontWeight: 700, fontSize: 16 }}>İçerik Üretici (UGC) Başvuru Formu</div>
      </div>
      <p style={{ fontSize: 13, color: "var(--muted)", margin: "4px 0 18px" }}>Ürünlerimizle işbirliği yapmak isteyen içerik üreticileri bu formu doldurabilir.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Field label="Ad Soyad"><TextInput value={f.name} onChange={set("name")} placeholder="Adınız Soyadınız" /></Field>
        <Field label="Telefon"><TextInput value={f.phone} onChange={set("phone")} placeholder="05xx xxx xx xx" /></Field>
        <Field label="E-posta"><TextInput type="email" value={f.email} onChange={set("email")} placeholder="ornek@mail.com" /></Field>
        <Field label="Platform">
          <Select value={f.platform} onChange={set("platform")}>{UGC_PLATFORMS.map((p) => <option key={p}>{p}</option>)}</Select>
        </Field>
        <Field label="Kullanıcı Adı / Hesap"><TextInput value={f.handle} onChange={set("handle")} placeholder="@kullaniciadi" /></Field>
        <Field label="Takipçi Sayısı"><TextInput type="number" value={f.followers} onChange={set("followers")} placeholder="15000" /></Field>
        <Field label="İçerik Türü">
          <Select value={f.contentType} onChange={set("contentType")}>{UGC_CONTENT_TYPES.map((c) => <option key={c}>{c}</option>)}</Select>
        </Field>
        <Field label="Örnek İçerik Linki"><TextInput value={f.sampleLink} onChange={set("sampleLink")} placeholder="https://..." /></Field>
      </div>
      <div style={{ marginTop: 12 }}>
        <Field label="Kısa Not"><TextInput value={f.note} onChange={set("note")} placeholder="Bize kısaca kendinizden bahsedin" /></Field>
      </div>

      <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 12 }}>
        <Btn onClick={submit} disabled={!valid}><Sparkles size={14} /> Başvuruyu Gönder</Btn>
        {sent && <span style={{ color: "#6FAFA0", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}><CheckCircle2 size={15} /> Başvurunuz alındı!</span>}
      </div>
    </Panel>
  );
}

function UgcBasvurulari({ ugc, setUgc }) {
  const [tab, setTab] = useState("liste");
  const [filter, setFilter] = useState("Tümü");

  const addApplication = (app) => setUgc([app, ...ugc]);
  const setStatus = (id, status) => setUgc(ugc.map((u) => (u.id === id ? { ...u, status } : u)));
  const remove = (id) => setUgc(ugc.filter((u) => u.id !== id));

  const visible = ugc.filter((u) => filter === "Tümü" || u.status === filter);

  return (
    <div>
      <div style={{ marginBottom: 18 }}>
        <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700 }}>UGC Başvuruları</h1>
        <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: 13.5 }}>İçerik üretici başvurularını toplayın ve değerlendirin.</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
        <button onClick={() => setTab("liste")} style={{ padding: "8px 16px", borderRadius: 8, border: `1px solid ${tab === "liste" ? "var(--accent)" : "var(--border)"}`, background: tab === "liste" ? "var(--accent)22" : "transparent", color: tab === "liste" ? "var(--accent)" : "var(--muted)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Başvuru Listesi</button>
        <button onClick={() => setTab("form")} style={{ padding: "8px 16px", borderRadius: 8, border: `1px solid ${tab === "form" ? "var(--accent)" : "var(--border)"}`, background: tab === "form" ? "var(--accent)22" : "transparent", color: tab === "form" ? "var(--accent)" : "var(--muted)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Başvuru Formu</button>
      </div>

      {tab === "form" ? (
        <UgcBasvuruFormu onSubmit={addApplication} />
      ) : (
        <>
          <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
            {["Tümü", ...UGC_STATUS].map((s) => (
              <button key={s} onClick={() => setFilter(s)} style={{
                padding: "6px 12px", borderRadius: 999, fontSize: 12.5, fontWeight: 700, cursor: "pointer",
                border: `1px solid ${filter === s ? "var(--accent)" : "var(--border)"}`,
                background: filter === s ? "var(--accent)22" : "transparent",
                color: filter === s ? "var(--accent)" : "var(--muted)",
              }}>{s}</button>
            ))}
          </div>

          {visible.length === 0 ? (
            <Panel><EmptyState icon={Sparkles} title="Başvuru bulunamadı" sub="Başvuru formunu paylaşarak içerik üreticilerden başvuru toplayın." /></Panel>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {visible.map((u) => (
                <Panel key={u.id} style={{ padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                        <span style={{ fontWeight: 700, fontSize: 14.5 }}>{u.name}</span>
                        <Badge color="#7FA7D9"><Instagram size={10} style={{ marginRight: 2 }} />{u.platform} · {u.handle}</Badge>
                        <Badge color={UGC_STATUS_COLOR[u.status]}>{u.status}</Badge>
                      </div>
                      <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 6 }}>
                        {num(u.followers, 0)} takipçi · {u.contentType}
                      </div>
                      {u.note && <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 4, fontStyle: "italic" }}>&ldquo;{u.note}&rdquo;</div>}
                      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 6, display: "flex", gap: 12, flexWrap: "wrap" }}>
                        {u.email && <span>{u.email}</span>}
                        {u.phone && <span>{u.phone}</span>}
                        {u.sampleLink && <a href={u.sampleLink} target="_blank" rel="noreferrer" style={{ color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: 3 }}><LinkIcon size={11} /> Örnek içerik</a>}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
                      {u.status !== "Onaylandı" && <button onClick={() => setStatus(u.id, "Onaylandı")} title="Onayla" style={{ background: "#6FAFA022", border: "1px solid #6FAFA055", borderRadius: 8, width: 32, height: 32, cursor: "pointer", color: "#6FAFA0" }}><CheckCircle2 size={14} /></button>}
                      {u.status !== "Reddedildi" && <button onClick={() => setStatus(u.id, "Reddedildi")} title="Reddet" style={{ background: "#D9808022", border: "1px solid #D9808055", borderRadius: 8, width: 32, height: 32, cursor: "pointer", color: "#D98080" }}><XCircle size={14} /></button>}
                      <button onClick={() => remove(u.id)} title="Sil" style={{ background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, width: 32, height: 32, cursor: "pointer", color: "var(--muted)" }}><Trash2 size={13} /></button>
                    </div>
                  </div>
                </Panel>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* AYARLAR (Logo + Şifre)                                                   */
/* ---------------------------------------------------------------------- */

function Ayarlar({ logo, setLogo, password, setPassword }) {
  const [newPass, setNewPass] = useState("");
  const [newPass2, setNewPass2] = useState("");
  const [msg, setMsg] = useState("");

  const changePassword = () => {
    if (newPass.length < 4) { setMsg("Şifre en az 4 karakter olmalı."); return; }
    if (newPass !== newPass2) { setMsg("Şifreler eşleşmiyor."); return; }
    setPassword(newPass);
    setNewPass(""); setNewPass2("");
    setMsg("Şifre güncellendi.");
    setTimeout(() => setMsg(""), 3000);
  };
  const removePassword = () => {
    setPassword("");
    setMsg("Şifre koruması kaldırıldı.");
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div>
      <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700 }}>Ayarlar</h1>
      <p style={{ margin: "4px 0 18px", color: "var(--muted)", fontSize: 13.5 }}>Firma logonuzu ve panel girişini yönetin.</p>

      <Panel style={{ marginBottom: 16, maxWidth: 480 }}>
        <div style={{ fontWeight: 700, marginBottom: 12 }}>Firma Logosu</div>
        <ImageUploader value={logo} onChange={setLogo} size={64} width={140} rounded={12} fit="contain" />
        <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 10 }}>Kenar çubuğunda ve girişte görünür.</div>
      </Panel>

      <Panel style={{ maxWidth: 480 }}>
        <div style={{ fontWeight: 700, marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}><Lock size={15} /> Giriş Şifresi</div>
        <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14, lineHeight: 1.5 }}>
          {password ? "Panel şu anda şifreyle korunuyor." : "Panel şu anda şifresiz açık. Bir şifre belirleyerek panele erişimi kısıtlayabilirsiniz."}
          {" "}Bu koruma yalnızca tarayıcıdan erişimi kilitler, gerçek bir sunucu güvenliği sağlamaz.
        </div>
        <div style={{ display: "grid", gap: 10, maxWidth: 280 }}>
          <Field label={password ? "Yeni Şifre" : "Şifre Belirle"}><TextInput type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder="••••••" /></Field>
          <Field label="Şifre (Tekrar)"><TextInput type="password" value={newPass2} onChange={(e) => setNewPass2(e.target.value)} placeholder="••••••" /></Field>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 14, alignItems: "center", flexWrap: "wrap" }}>
          <Btn onClick={changePassword}><Save size={14} /> {password ? "Şifreyi Güncelle" : "Şifreyi Etkinleştir"}</Btn>
          {password && <Btn variant="danger" onClick={removePassword}><X size={14} /> Şifreyi Kaldır</Btn>}
          {msg && <span style={{ fontSize: 12.5, color: "#6FAFA0", fontWeight: 700 }}>{msg}</span>}
        </div>
      </Panel>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* GİRİŞ KİLİDİ                                                             */
/* ---------------------------------------------------------------------- */

function LoginGate({ logo, password, onUnlock }) {
  const [input, setInput] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const submit = () => {
    if (input === password) onUnlock();
    else setError("Şifre hatalı, tekrar deneyin.");
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--bg)", color: "var(--text)", fontFamily: "'Inter', system-ui, sans-serif", padding: 20,
    }}>
      <div style={{ width: "100%", maxWidth: 340 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginBottom: 26 }}>
          {logo ? (
            <div style={{ height: 56, maxWidth: 220, display: "flex", alignItems: "center", justifyContent: "center", padding: "8px 16px", background: "var(--panel)", borderRadius: 14, border: "1px solid var(--border)" }}>
              <img src={logo} alt="Logo" style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} />
            </div>
          ) : (
            <div style={{ width: 56, height: 56, borderRadius: 14, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#FFFFFF", fontFamily: "var(--font-display)", fontSize: 22 }}>D</div>
          )}
          <div style={{ textAlign: "center" }}>
            {!logo && <div style={{ fontWeight: 700, fontSize: 16.5, fontFamily: "var(--font-display)", marginBottom: 4 }}>Good Night Home</div>}
            <div style={{ fontSize: 11.5, color: "var(--muted)", letterSpacing: ".04em" }}>DEVAM ETMEK İÇİN ŞİFRENİZİ GİRİN</div>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <TextInput
            type={show ? "text" : "password"}
            value={input}
            onChange={(e) => { setInput(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Şifre"
            autoFocus
            style={{ width: "100%", padding: "12px 40px 12px 14px", fontSize: 14.5 }}
          />
          <button onClick={() => setShow(!show)} style={{ position: "absolute", right: 10, top: 10, background: "none", border: "none", color: "var(--muted)", cursor: "pointer" }}>
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {error && <div style={{ color: "var(--danger)", fontSize: 12.5, marginTop: 8, display: "flex", alignItems: "center", gap: 5 }}><AlertCircle size={13} /> {error}</div>}

        <Btn onClick={submit} style={{ width: "100%", justifyContent: "center", marginTop: 14, padding: "11px 14px" }}><Lock size={14} /> Giriş Yap</Btn>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* ANA UYGULAMA                                                             */
/* ---------------------------------------------------------------------- */

const NAV = [
  { key: "dashboard", label: "Özet", icon: LayoutDashboard },
  { key: "urunler", label: "Ürünler", icon: Package },
  { key: "siparisler", label: "Siparişler", icon: ShoppingCart },
  { key: "maliyet", label: "Maliyet Raporu", icon: TrendingUp },
  { key: "desi", label: "Desi Hesaplayıcı", icon: Calculator },
  { key: "tedarikci", label: "Tedarikçiler", icon: Truck },
  { key: "ugc", label: "UGC Başvuruları", icon: Sparkles },
  { key: "ayarlar", label: "Ayarlar", icon: SettingsIcon },
];

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [loaded, setLoaded] = useState(false);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [ugc, setUgc] = useState([]);
  const [navOpen, setNavOpen] = useState(false);
  const [logo, setLogo] = useState("");
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    (async () => {
      const [p, o, s, u, l, pw] = await Promise.all([
        loadKey("products", null),
        loadKey("orders", null),
        loadKey("suppliers", null),
        loadKey("ugc_applications", null),
        loadKey("app_logo", ""),
        loadKey("app_password", ""),
      ]);
      setProducts(p || seedProducts());
      setOrders(o || seedOrders());
      setSuppliers(s || seedSuppliers());
      setUgc(u || []);
      setLogo(l || DEFAULT_LOGO);
      setPassword(pw || "");
      setUnlocked(!pw);
      setLoaded(true);
    })();
  }, []);

  useEffect(() => { if (loaded) saveKey("products", products); }, [products, loaded]);
  useEffect(() => { if (loaded) saveKey("orders", orders); }, [orders, loaded]);
  useEffect(() => { if (loaded) saveKey("suppliers", suppliers); }, [suppliers, loaded]);
  useEffect(() => { if (loaded) saveKey("ugc_applications", ugc); }, [ugc, loaded]);
  useEffect(() => { if (loaded) saveKey("app_logo", logo); }, [logo, loaded]);
  useEffect(() => { if (loaded) saveKey("app_password", password); }, [password, loaded]);

  const pendingUgc = ugc.filter((u) => u.status === "Beklemede").length;

  if (loaded && password && !unlocked) {
    return <LoginGate logo={logo} password={password} onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div style={{
      "--bg": "#F7F4EF", "--panel": "#FFFFFF", "--panel-2": "#F1ECE3", "--border": "#E4DCCB",
      "--text": "#3D3A34", "--muted": "#948C7D", "--accent": "#8E7CC3", "--danger": "#D98080",
      "--font-display": "'Space Grotesk', 'Inter', sans-serif", "--font-mono": "'IBM Plex Mono', monospace",
      background: "var(--bg)", color: "var(--text)", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif",
      display: "flex", position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 8px; }
        table { font-variant-numeric: tabular-nums; }
        @media (max-width: 860px) {
          .sidebar { position: fixed !important; left: 0; top: 0; bottom: 0; z-index: 40; transform: translateX(-100%); transition: transform .2s ease; }
          .sidebar.open { transform: translateX(0); }
          .main-content { padding: 18px 14px 40px !important; }
        }
      `}</style>

      {navOpen && <div onClick={() => setNavOpen(false)} style={{ position: "fixed", inset: 0, background: "#00000033", zIndex: 30, display: "none" }} className="nav-overlay" />}

      <aside className={`sidebar${navOpen ? " open" : ""}`} style={{
        width: 232, flexShrink: 0, background: "var(--panel)", borderRight: "1px solid var(--border)",
        padding: "22px 14px", display: "flex", flexDirection: "column", gap: 4, height: "100vh",
        position: "sticky", top: 0, overflowY: "auto",
      }}>
        <div style={{ padding: "0 8px", marginBottom: 22 }}>
          {logo ? (
            <div style={{ height: 34, maxWidth: 190, display: "flex", alignItems: "center", marginBottom: 6 }}>
              <img src={logo} alt="Good Night Home" style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} />
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#FFFFFF", fontFamily: "var(--font-display)" }}>D</div>
              <div style={{ fontWeight: 700, fontSize: 14.5, fontFamily: "var(--font-display)", lineHeight: 1.1 }}>Good Night Home</div>
            </div>
          )}
          <div style={{ fontSize: 10.5, color: "var(--muted)", letterSpacing: ".04em" }}>OPERASYON PANELİ</div>
        </div>

        {NAV.map((n) => {
          const Icon = n.icon;
          const active = tab === n.key;
          return (
            <button key={n.key} onClick={() => { setTab(n.key); setNavOpen(false); }} style={{
              display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", borderRadius: 9,
              border: "none", cursor: "pointer", fontSize: 13.5, fontWeight: active ? 700 : 500,
              background: active ? "var(--panel-2)" : "transparent", color: active ? "var(--accent)" : "var(--text)",
              textAlign: "left", position: "relative",
            }}>
              <Icon size={16} />
              {n.label}
              {n.key === "ugc" && pendingUgc > 0 && (
                <span style={{ marginLeft: "auto", background: "var(--accent)", color: "#FFFFFF", fontSize: 10.5, fontWeight: 800, borderRadius: 999, padding: "1px 6px" }}>{pendingUgc}</span>
              )}
            </button>
          );
        })}

        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
          {password && (
            <button onClick={() => setUnlocked(false)} style={{
              display: "flex", alignItems: "center", gap: 9, padding: "9px 12px", borderRadius: 9,
              border: "1px solid var(--border)", background: "transparent", color: "var(--muted)",
              fontSize: 12.5, fontWeight: 700, cursor: "pointer",
            }}>
              <LogOut size={14} /> Çıkış Yap
            </button>
          )}
          <div style={{ padding: "0 8px", fontSize: 11, color: "var(--muted)", lineHeight: 1.5 }}>
            Veriler bu tarayıcıda otomatik olarak saklanır.
          </div>
        </div>
      </aside>

      <main className="main-content" style={{ flex: 1, padding: "28px 34px 60px", minWidth: 0 }}>
        <button onClick={() => setNavOpen(true)} style={{ display: "none", background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 8, width: 36, height: 36, color: "var(--text)", marginBottom: 14 }} className="mobile-nav-btn"><Menu size={16} /></button>
        {!loaded ? (
          <div style={{ color: "var(--muted)", padding: 40, textAlign: "center" }}>Yükleniyor...</div>
        ) : (
          <>
            {tab === "dashboard" && <Dashboard products={products} orders={orders} ugc={ugc} setTab={setTab} />}
            {tab === "urunler" && <Urunler products={products} setProducts={setProducts} />}
            {tab === "siparisler" && <Siparisler orders={orders} setOrders={setOrders} products={products} />}
            {tab === "maliyet" && <MaliyetRaporu products={products} orders={orders} />}
            {tab === "desi" && <DesiHesaplayici products={products} />}
            {tab === "tedarikci" && <Tedarikciler suppliers={suppliers} setSuppliers={setSuppliers} products={products} />}
            {tab === "ugc" && <UgcBasvurulari ugc={ugc} setUgc={setUgc} />}
            {tab === "ayarlar" && <Ayarlar logo={logo} setLogo={setLogo} password={password} setPassword={setPassword} />}
          </>
        )}
      </main>

      <style>{`
        @media (max-width: 860px) {
          .mobile-nav-btn { display: flex !important; align-items: center; justify-content: center; }
          .nav-overlay { display: block !important; }
        }
      `}</style>
    </div>
  );
}
