import { useState, useEffect } from "react";

/* ── DATA ─────────────────────────────────────────── */
const MENU = [
  { id: 1,  category: "จานหลัก",    name: "ข้าวกับไก่เรียบร้อย",      price: 45, emoji: "🍚", desc: "ข้าวหอมมลิ + ไก่ทอดเนยน้ำมันน้อย" },
  { id: 2,  category: "จานหลัก",    name: "ข้าวกับหมูเม็ดมันต้าก",    price: 50, emoji: "🍛", desc: "หมูเม็ดมันต้าก + ข้าวหอมมลิ" },
  { id: 3,  category: "จานหลัก",    name: "ข้าวผัดไก่ น้ำมันน้อย",    price: 40, emoji: "🥘", desc: "ผัดด้วยน้ำมันน้อย หอมหลาย" },
  { id: 4,  category: "จานหลัก",    name: "ข้าวผัดเค็มน้อย",          price: 38, emoji: "🍳", desc: "ผัดเค็มน้อย เหมาะสำหรับเด็ก" },
  { id: 5,  category: "อาหารว่าง",  name: "ขนมปังทอด กับไข่มันต้าก",  price: 25, emoji: "🍞", desc: "กรุบกรับ อร่อยมาก" },
  { id: 6,  category: "อาหารว่าง",  name: "สลัดผักสด",                price: 20, emoji: "🥗", desc: "ผักสดหลายชนิด + น้ำตาลมะลิ" },
  { id: 7,  category: "เครื่องดื่ม", name: "น้ำเสาลี้ เย็นๆ",         price: 10, emoji: "🥤", desc: "เย็นใจ สดชื่น" },
  { id: 8,  category: "เครื่องดื่ม", name: "น้ำมะนาว",                price: 12, emoji: "🍋", desc: "ไม่หวานมาก เปรี้ยวกลมกล่อม" },
  { id: 9,  category: "เครื่องดื่ม", name: "น้ำแม่กลอง",              price: 8,  emoji: "💧", desc: "น้ำแม่กลอง เย็น" },
  { id: 10, category: "ขนม",        name: "ขนมปังไส้ครีม",            price: 15, emoji: "🧁", desc: "หวานน้อย อร่อยหลาย" },
  { id: 11, category: "ขนม",        name: "วุ้นใบเตย",                price: 12, emoji: "🍮", desc: "หอม สดชื่น เย็นใจ" },
];
const CATEGORIES = ["ทั้งหมด", ...new Set(MENU.map((m) => m.category))];

/* ── COLOUR TOKENS ─────────────────────────────────── */
const C = {
  primary: "#FF6B6B", primaryDark: "#EE5A5A", primaryLight: "#FFF5F5", 
  secondary: "#4ECDC4", secondaryDark: "#45B8AF",
  bg: "#F8F9FA", white: "#FFFFFF", border: "#E9ECEF", 
  grey: "#6C757D", greyLight: "#ADB5BD", dark: "#212529",
  green: "#51CF66", greenBg: "#F0FFF4", greenBorder: "#C3FAE8",
  shadow: "rgba(0,0,0,0.08)", shadowHover: "rgba(0,0,0,0.12)",
};

/* ── SHARED STYLES ─────────────────────────────────── */
const S = {
  app: { 
    maxWidth: 440, margin: "0 auto", minHeight: "100vh", 
    background: `linear-gradient(to bottom, ${C.bg} 0%, #ffffff 100%)`,
    display: "flex", flexDirection: "column", 
    fontFamily: "'Inter', 'Noto Sans Thai', -apple-system, sans-serif",
    position: "relative",
  },
  header: { 
    background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`,
    color: "#fff", padding: "24px 20px 20px", 
    borderRadius: "0 0 32px 32px",
    boxShadow: `0 8px 32px rgba(255,107,107,0.25)`,
    position: "relative", zIndex: 2,
  },
  h1: { fontSize: 24, fontWeight: 800, margin: 0, letterSpacing: "-0.5px" },
  headerSub: { fontSize: 14, opacity: 0.9, marginTop: 4, fontWeight: 500 },
  backBtn: { 
    background: "rgba(255,255,255,0.2)", 
    border: "none", color: "#fff", fontSize: 14, 
    cursor: "pointer", padding: "8px 16px", 
    display: "inline-flex", alignItems: "center", gap: 6, 
    fontWeight: 600, borderRadius: 12, marginBottom: 8,
    transition: "all 0.2s",
  },
  cartBadge: { 
    position: "absolute", top: 20, right: 20, 
    width: 48, height: 48, borderRadius: "50%", 
    background: C.white, border: "none",
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", boxShadow: `0 4px 16px ${C.shadow}`,
    fontSize: 22, transition: "all 0.2s",
  },
  badge: { 
    position: "absolute", top: -4, right: -4, 
    background: C.primary, color: "#fff",
    width: 22, height: 22, borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 11, fontWeight: 800, border: "2px solid white",
  },
  catRow: { 
    display: "flex", gap: 10, padding: "18px 16px 8px",
    overflowX: "auto", scrollbarWidth: "none",
  },
  catBtn: (active) => ({ 
    flexShrink: 0, padding: "10px 20px", borderRadius: 24,
    border: "none",
    background: active ? `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})` : C.white,
    color: active ? "#fff" : C.grey,
    fontSize: 14, fontWeight: 600, cursor: "pointer",
    boxShadow: active ? `0 4px 12px rgba(255,107,107,0.3)` : `0 2px 8px ${C.shadow}`,
    transition: "all 0.2s",
  }),
  menuList: { padding: "12px 16px 120px", flex: 1 },
  menuCard: { 
    background: C.white, borderRadius: 20, padding: 16,
    marginBottom: 12, display: "flex", alignItems: "center", gap: 14,
    boxShadow: `0 2px 12px ${C.shadow}`,
    border: `1px solid ${C.border}`,
    transition: "all 0.2s",
  },
  menuEmoji: { fontSize: 40, width: 56, textAlign: "center", flexShrink: 0 },
  menuInfo: { flex: 1, minWidth: 0 },
  menuName: { fontSize: 16, fontWeight: 700, color: C.dark, margin: 0, marginBottom: 4 },
  menuDesc: { fontSize: 13, color: C.grey, margin: 0, lineHeight: 1.4 },
  menuRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10, flexShrink: 0 },
  menuPrice: { fontSize: 16, fontWeight: 800, color: C.primary },
  qtyRow: { display: "flex", alignItems: "center", gap: 8 },
  qtyBtn: (col) => ({ 
    width: 32, height: 32, borderRadius: "50%",
    background: col, border: "none", color: "#fff",
    fontSize: 20, fontWeight: 700, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    transition: "all 0.2s",
  }),
  qtyNum: { fontSize: 16, fontWeight: 800, color: C.dark, minWidth: 24, textAlign: "center" },
  addBtn: { 
    width: 36, height: 36, borderRadius: "50%",
    background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})`,
    color: "#fff", border: "none", fontSize: 24,
    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
    boxShadow: `0 4px 12px rgba(255,107,107,0.3)`,
    transition: "all 0.2s",
  },
  floatCart: { 
    position: "fixed", bottom: 24, left: "50%", 
    transform: "translateX(-50%)", zIndex: 100,
    animation: "slideUp 0.3s ease",
  },
  floatBtn: { 
    background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})`,
    color: "#fff", border: "none", borderRadius: 32,
    padding: "16px 32px", fontSize: 16, fontWeight: 700,
    boxShadow: `0 8px 32px rgba(255,107,107,0.4)`,
    cursor: "pointer", display: "flex", alignItems: "center", gap: 14,
    whiteSpace: "nowrap", transition: "all 0.2s",
  },
  fcQty: { 
    background: "rgba(255,255,255,0.25)", borderRadius: 16,
    padding: "4px 12px", fontSize: 15, fontWeight: 600,
  },
  fcPrice: { fontWeight: 800, fontSize: 17 },
  btnPrimary: (disabled) => ({ 
    width: "100%", padding: 16, borderRadius: 20,
    background: disabled ? C.greyLight : `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})`,
    color: "#fff", border: "none", fontSize: 16, fontWeight: 700,
    cursor: disabled ? "not-allowed" : "pointer",
    boxShadow: disabled ? "none" : `0 6px 20px rgba(255,107,107,0.35)`,
    marginTop: 20, opacity: disabled ? 0.6 : 1,
    transition: "all 0.2s",
  }),
  btnSec: { 
    width: "100%", padding: 15, borderRadius: 20,
    background: C.white, color: C.primary,
    border: `2px solid ${C.primary}`, fontSize: 15, fontWeight: 700,
    cursor: "pointer", marginTop: 12, transition: "all 0.2s",
  },
  cartBody: { padding: "20px 20px 120px", flex: 1 },
  cartItem: { 
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "16px 0", borderBottom: `1px solid ${C.border}`,
  },
  cartEmoji: { fontSize: 28 },
  cartName: { fontSize: 15, fontWeight: 700, color: C.dark },
  cartSub: { fontSize: 13, color: C.grey, marginTop: 2 },
  cartPrice: { fontSize: 15, fontWeight: 800, color: C.primary },
  totalRow: { 
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginTop: 16, paddingTop: 16, borderTop: `2px dashed ${C.border}`,
  },
  totalLabel: { fontSize: 17, fontWeight: 700, color: C.dark },
  totalPrice: { fontSize: 26, fontWeight: 800, color: C.primary },
  summary: { 
    background: C.white, borderRadius: 20, padding: "20px 22px",
    border: `1px solid ${C.border}`, 
    boxShadow: `0 2px 12px ${C.shadow}`,
  },
  payCard: (active) => ({ 
    display: "flex", alignItems: "center", gap: 16,
    border: active ? `3px solid ${C.primary}` : `2px solid ${C.border}`,
    borderRadius: 20, padding: "18px 20px", cursor: "pointer",
    background: active ? C.primaryLight : C.white,
    marginBottom: 12, transition: "all 0.2s",
  }),
  checkmark: (active) => ({ 
    width: 28, height: 28, borderRadius: "50%",
    border: active ? "none" : `2px solid ${C.greyLight}`,
    background: active ? `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})` : "transparent",
    color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 16, fontWeight: 800, transition: "all 0.2s",
  }),
  qrContainer: {
    background: C.white, borderRadius: 24, padding: "32px 24px",
    boxShadow: `0 4px 24px ${C.shadow}`, 
    textAlign: "center", maxWidth: 340, margin: "0 auto",
  },
  qrBox: { 
    width: 260, height: 260, margin: "0 auto 20px",
    background: C.white, borderRadius: 16,
    border: `3px solid ${C.border}`,
    display: "flex", alignItems: "center", justifyContent: "center",
    overflow: "hidden",
  },
  successBody: { 
    flex: 1, display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    padding: "40px 24px", textAlign: "center",
  },
  successIcon: {
    width: 100, height: 100, borderRadius: "50%",
    background: `linear-gradient(135deg, ${C.green}, #40C057)`,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 56, marginBottom: 24,
    boxShadow: `0 8px 32px rgba(81,207,102,0.3)`,
    animation: "scaleIn 0.5s ease",
  },
  receipt: { 
    background: C.white, borderRadius: 20, padding: "20px 24px",
    marginTop: 28, border: `1px solid ${C.border}`,
    width: "100%", textAlign: "left",
    boxShadow: `0 2px 12px ${C.shadow}`,
  },
  receiptRow: {
    display: "flex", justifyContent: "space-between",
    padding: "12px 0", borderBottom: `1px solid ${C.border}`,
  },
  timerBox: {
    display: "inline-flex", alignItems: "center", gap: 8,
    background: "rgba(255,107,107,0.1)", borderRadius: 12,
    padding: "8px 16px", marginTop: 16,
  },
  notesInput: {
    width: "100%", padding: "14px 16px", borderRadius: 16,
    border: `2px solid ${C.border}`, fontSize: 14,
    fontFamily: "'Inter', 'Noto Sans Thai', sans-serif",
    resize: "vertical", minHeight: 80, marginTop: 12,
    outline: "none", transition: "all 0.2s",
  },
};

/* ── Generate QR Code using qrcode library ── */
function QRCodeDisplay({ value, size = 260 }) {
  const [qrDataUrl, setQrDataUrl] = useState("");

  useEffect(() => {
    // Using QRCode library from CDN
    import('https://cdn.jsdelivr.net/npm/qrcode@1.5.3/+esm').then((QRCode) => {
      QRCode.default.toDataURL(value, { 
        width: size, 
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      }).then(url => {
        setQrDataUrl(url);
      });
    }).catch(err => {
      console.error('QR Code generation error:', err);
    });
  }, [value, size]);

  return qrDataUrl ? (
    <img src={qrDataUrl} alt="QR Code" style={{ width: size, height: size, display: "block" }} />
  ) : (
    <div style={{ fontSize: 48, padding: 40 }}>⏳</div>
  );
}

/* ── APP ───────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("menu");
  const [cart, setCart] = useState([]);
  const [selectedCat, setSelectedCat] = useState("ทั้งหมด");
  const [payMethod, setPayMethod] = useState(null);
  const [qrScanned, setQrScanned] = useState(false);
  const [countdown, setCountdown] = useState(300);
  const [orderNumber, setOrderNumber] = useState("");
  const [orderNotes, setOrderNotes] = useState("");

  // Countdown timer
  useEffect(() => {
    if (page !== "qr") {
      setCountdown(300);
      setQrScanned(false);
      return;
    }
    if (countdown <= 0) return;
    const interval = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(interval);
  }, [page, countdown]);

  // Simulate payment verification check (in real app, this would poll backend)
  const qrExpired = page === "qr" && countdown <= 0;
  useEffect(() => {
    if (page !== "qr" || qrScanned || qrExpired) return;
    
    // Simulate checking for payment every 3 seconds
    const checkPayment = setInterval(() => {
      // In production: check backend API for payment confirmation
      // For now: random chance to simulate payment (for demo purposes only)
      // Remove this in production and check real payment status
      const paymentReceived = Math.random() < 0.05; // 5% chance per check (demo only)
      
      if (paymentReceived) {
        handleQRScan();
      }
    }, 3000);

    return () => clearInterval(checkPayment);
  }, [page, qrScanned, qrExpired]);

  const mm = String(Math.floor(countdown / 60)).padStart(2, "0");
  const ss = String(countdown % 60).padStart(2, "0");

  const filteredMenu = selectedCat === "ทั้งหมด" ? MENU : MENU.filter((m) => m.category === selectedCat);
  const totalQty = cart.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cart.reduce((s, c) => s + c.price * c.qty, 0);

  const addToCart = (item) =>
    setCart((prev) => {
      const e = prev.find((c) => c.id === item.id);
      return e ? prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)) : [...prev, { ...item, qty: 1 }];
    });

  const removeFromCart = (id) =>
    setCart((prev) => {
      const e = prev.find((c) => c.id === id);
      return e && e.qty > 1 ? prev.map((c) => (c.id === id ? { ...c, qty: c.qty - 1 } : c)) : prev.filter((c) => c.id !== id);
    });

  const clearCart = () => setCart([]);

  const generateOrderNumber = () => {
    const num = Math.floor(Math.random() * 9000) + 1000;
    return `ORD-${num}`;
  };

  const handleConfirmOrder = () => {
    const order = generateOrderNumber();
    setOrderNumber(order);
    setPage("success");
  };

  // Simulate QR payment
  const handleQRScan = () => {
    setQrScanned(true);
    setTimeout(() => {
      handleConfirmOrder();
    }, 1500);
  };

  /* ── MENU ── */
  if (page === "menu") return (
    <div style={S.app}>
      <style>{`
        @keyframes slideUp {
          from { transform: translateX(-50%) translateY(20px); opacity: 0; }
          to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
        *::-webkit-scrollbar { display: none; }
        * { scrollbar-width: none; }
      `}</style>
      
      <div style={S.header}>
        <p style={S.h1}>🍽️ อาหารโรงเรียน</p>
        <p style={S.headerSub}>สั่งอาหารสดใหม่ ส่งตรงถึงโต๊ะ</p>
        <button style={S.cartBadge} onClick={() => setPage("cart")}>
          🛒{totalQty > 0 && <span style={S.badge}>{totalQty}</span>}
        </button>
      </div>

      <div style={S.catRow}>
        {CATEGORIES.map((cat) => (
          <button key={cat} style={S.catBtn(selectedCat === cat)} onClick={() => setSelectedCat(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div style={S.menuList}>
        {filteredMenu.map((item) => {
          const inCart = cart.find((c) => c.id === item.id);
          return (
            <div key={item.id} style={S.menuCard}>
              <div style={S.menuEmoji}>{item.emoji}</div>
              <div style={S.menuInfo}>
                <p style={S.menuName}>{item.name}</p>
                <p style={S.menuDesc}>{item.desc}</p>
              </div>
              <div style={S.menuRight}>
                <span style={S.menuPrice}>฿{item.price}</span>
                {inCart ? (
                  <div style={S.qtyRow}>
                    <button style={S.qtyBtn(C.greyLight)} onClick={() => removeFromCart(item.id)}>−</button>
                    <span style={S.qtyNum}>{inCart.qty}</span>
                    <button style={S.qtyBtn(C.primary)} onClick={() => addToCart(item)}>+</button>
                  </div>
                ) : (
                  <button style={S.addBtn} onClick={() => addToCart(item)}>+</button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {totalQty > 0 && (
        <div style={S.floatCart}>
          <button style={S.floatBtn} onClick={() => setPage("cart")}>
            <span style={S.fcQty}>🛒 {totalQty} รายการ</span>
            <span style={S.fcPrice}>฿{totalPrice.toLocaleString()} →</span>
          </button>
        </div>
      )}
    </div>
  );

  /* ── CART ── */
  if (page === "cart") return (
    <div style={S.app}>
      <div style={S.header}>
        <button style={S.backBtn} onClick={() => setPage("menu")}>← กลับ</button>
        <p style={S.h1}>🛒 ตะกร้าสินค้า</p>
        <p style={S.headerSub}>{totalQty} รายการในตะกร้า</p>
      </div>
      <div style={S.cartBody}>
        {cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: C.greyLight }}>
            <div style={{ fontSize: 72, marginBottom: 16 }}>🛒</div>
            <p style={{ fontSize: 16, marginTop: 0, color: C.grey }}>ตะกร้าของคุณยังว่างอยู่</p>
            <button 
              style={{ ...S.btnSec, width: "auto", padding: "12px 32px", marginTop: 20 }} 
              onClick={() => setPage("menu")}
            >
              เริ่มสั่งอาหาร →
            </button>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} style={S.cartItem}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={S.cartEmoji}>{item.emoji}</span>
                  <div>
                    <p style={S.cartName}>{item.name}</p>
                    <p style={S.cartSub}>{item.qty} × ฿{item.price}</p>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={S.cartPrice}>฿{(item.price * item.qty).toLocaleString()}</span>
                  <div style={S.qtyRow}>
                    <button style={S.qtyBtn(C.greyLight)} onClick={() => removeFromCart(item.id)}>−</button>
                    <span style={S.qtyNum}>{item.qty}</span>
                    <button style={S.qtyBtn(C.primary)} onClick={() => addToCart(item)}>+</button>
                  </div>
                </div>
              </div>
            ))}
            <div style={S.totalRow}>
              <span style={S.totalLabel}>ยอดรวมทั้งหมด</span>
              <span style={S.totalPrice}>฿{totalPrice.toLocaleString()}</span>
            </div>

            <div style={{ marginTop: 24 }}>
              <label style={{ fontSize: 14, fontWeight: 700, color: C.dark, display: "block", marginBottom: 8 }}>
                📝 หมายเหตุ (ถ้ามี)
              </label>
              <textarea
                style={S.notesInput}
                placeholder="เช่น: ไม่ใส่ผัก, ไม่เอาหัวหอม, แกงไม่เผ็ด..."
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                onFocus={(e) => e.target.style.borderColor = C.primary}
                onBlur={(e) => e.target.style.borderColor = C.border}
              />
            </div>

            <button style={S.btnPrimary(false)} onClick={() => setPage("checkout")}>
              ดำเนินการชำระเงิน →
            </button>
            <button style={S.btnSec} onClick={clearCart}>ล้างตะกร้า</button>
          </>
        )}
      </div>
    </div>
  );

  /* ── CHECKOUT ── */
  if (page === "checkout") return (
    <div style={S.app}>
      <div style={S.header}>
        <button style={S.backBtn} onClick={() => setPage("cart")}>← กลับ</button>
        <p style={S.h1}>💳 ชำระเงิน</p>
        <p style={S.headerSub}>เลือกวิธีการชำระเงิน</p>
      </div>
      <div style={{ padding: "28px 20px" }}>
        <div style={S.summary}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 14, color: C.grey }}>จำนวนรายการ</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: C.dark }}>{totalQty} รายการ</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 17, fontWeight: 700, color: C.dark }}>ยอดรวมทั้งหมด</span>
            <span style={{ fontSize: 24, fontWeight: 800, color: C.primary }}>฿{totalPrice.toLocaleString()}</span>
          </div>
        </div>

        <p style={{ fontSize: 13, fontWeight: 700, color: C.grey, margin: "24px 0 12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
          วิธีการชำระเงิน
        </p>

        {[
          { key: "cash", icon: "💵", title: "จ่ายเงินสด", desc: "ชำระเงินสดเมื่อรับอาหาร" },
          { key: "qr", icon: "📱", title: "สแกน QR Code", desc: "ชำระผ่าน PromptPay ทันที" },
        ].map((m) => (
          <div key={m.key} style={S.payCard(payMethod === m.key)} onClick={() => setPayMethod(m.key)}>
            <span style={{ fontSize: 32, width: 48, textAlign: "center" }}>{m.icon}</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 16, fontWeight: 700, color: C.dark, margin: 0 }}>{m.title}</p>
              <p style={{ fontSize: 13, color: C.grey, margin: "4px 0 0" }}>{m.desc}</p>
            </div>
            <div style={S.checkmark(payMethod === m.key)}>{payMethod === m.key && "✓"}</div>
          </div>
        ))}

        <button 
          style={S.btnPrimary(!payMethod)} 
          disabled={!payMethod} 
          onClick={() => {
            if (payMethod === "qr") {
              setPage("qr");
            } else if (payMethod === "cash") {
              handleConfirmOrder();
            }
          }}
        >
          {payMethod === "cash" ? "ยืนยันคำสั่งซื้อ (เงินสด)" : payMethod === "qr" ? "ไปหน้าชำระเงิน QR →" : "กรุณาเลือกวิธีชำระเงิน"}
        </button>
      </div>
    </div>
  );

  /* ── QR CODE PAGE ── */
  if (page === "qr") return (
    <div style={S.app}>
      <div style={S.header}>
        <button style={S.backBtn} onClick={() => setPage("checkout")}>← กลับ</button>
        <p style={S.h1}>📱 ชำระผ่าน QR Code</p>
        <p style={S.headerSub}>สแกนเพื่อชำระเงิน</p>
      </div>
      
      <div style={{ padding: "32px 20px", textAlign: "center", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={S.qrContainer}>
          <div style={{
            display: "inline-block",
            padding: "10px 20px",
            background: "linear-gradient(135deg, #3B7CB8, #2D5F8D)",
            borderRadius: 12,
            marginBottom: 20,
          }}>
            <p style={{ margin: 0, color: "white", fontSize: 15, fontWeight: 700, letterSpacing: "0.5px" }}>🇹🇭 THAI QR PAYMENT</p>
          </div>

          <div style={{
            background: "#F8F9FA",
            padding: 14,
            borderRadius: 12,
            marginBottom: 20,
            display: "inline-block",
          }}>
            <svg width="150" height="30" viewBox="0 0 150 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="5" y="5" width="140" height="20" rx="4" fill="#2D5F8D"/>
              <text x="75" y="18" fill="white" fontSize="12" fontWeight="600" textAnchor="middle">พร้อมเพย์ PromptPay</text>
            </svg>
          </div>

       <div style={S.qrBox}>
  <img
    src="/qr.png"
    alt="QR PromptPay"
    style={{ width: 240, height: 240 }}
  />
</div>



          <div style={{
            background: qrScanned ? C.greenBg : qrExpired ? "#FFF5F5" : "#F8F9FA",
            border: qrScanned ? `2px solid ${C.green}` : qrExpired ? "2px solid #FFC9C9" : `2px solid ${C.border}`,
            borderRadius: 16,
            padding: "18px 20px",
            marginTop: 20,
          }}>
            {qrScanned ? (
              <div style={{ color: C.green, fontWeight: 700, fontSize: 16 }}>
                ✓ ชำระเงินสำเร็จ กำลังดำเนินการ...
              </div>
            ) : qrExpired ? (
              <div style={{ color: "#FA5252", fontWeight: 700, fontSize: 16 }}>
                ⚠️ QR Code หมดอายุแล้ว
              </div>
            ) : (
              <>
                <p style={{ margin: "0 0 10px", fontSize: 16, fontWeight: 700, color: C.dark }}>
                  กรุณาสแกน QR เพื่อชำระเงิน
                </p>
                <p style={{ margin: 0, fontSize: 14, color: C.grey }}>
                  รอการชำระเงิน...
                </p>
                <p style={{ margin: "6px 0 0", fontSize: 14, color: C.grey }}>
                  จำนวนเงิน: <span style={{ fontWeight: 800, color: C.primary, fontSize: 18 }}>฿{totalPrice.toLocaleString()}</span>
                </p>
              </>
            )}
          </div>

          {!qrScanned && !qrExpired && (
            <div style={S.timerBox}>
              <span style={{ fontSize: 20 }}>⏱️</span>
              <span style={{ fontSize: 16, fontWeight: 800, color: C.primary }}>
                {mm}:{ss}
              </span>
            </div>
          )}

          {qrExpired && (
            <button 
              style={{ ...S.btnPrimary(false), marginTop: 16 }}
              onClick={() => setCountdown(300)}
            >
              สร้าง QR Code ใหม่
            </button>
          )}

          {!qrScanned && !qrExpired && (
            <p style={{ fontSize: 13, color: C.grey, marginTop: 20, fontStyle: "italic" }}>
              💡 กรุณาใช้แอพธนาคารสแกน QR Code ด้านบน<br/>
              เมื่อโอนเงินสำเร็จ ระบบจะดำเนินการอัตโนมัติ
            </p>
          )}
        </div>
      </div>
    </div>
  );

  /* ── SUCCESS PAGE ── */
  if (page === "success") return (
    <div style={S.app}>
      <div style={S.header}>
        <p style={S.h1}>✓ สำเร็จ</p>
        <p style={S.headerSub}>คำสั่งซื้อเสร็จสมบูรณ์</p>
      </div>
      
      <div style={S.successBody}>
        <div style={S.successIcon}>✓</div>
        
        <h2 style={{ fontSize: 26, fontWeight: 800, color: C.dark, margin: "0 0 10px" }}>
          สั่งอาหารสำเร็จ!
        </h2>
        <p style={{ fontSize: 15, color: C.grey, margin: "0 0 36px", maxWidth: 320, lineHeight: 1.6 }}>
          {payMethod === "cash" 
            ? "กรุณาชำระเงินสดเมื่อรับอาหาร" 
            : "ชำระเงินเรียบร้อยแล้ว"}
        </p>

        <div style={S.receipt}>
          <div style={{ textAlign: "center", paddingBottom: 18, borderBottom: `2px dashed ${C.border}` }}>
            <p style={{ fontSize: 13, color: C.grey, margin: "0 0 10px", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>
              หมายเลขคำสั่งซื้อ
            </p>
            <p style={{ fontSize: 32, fontWeight: 800, color: C.primary, margin: 0, letterSpacing: "-1px" }}>
              {orderNumber || generateOrderNumber()}
            </p>
          </div>

          <div style={{ marginTop: 18 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: C.grey, margin: "0 0 14px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              รายการสินค้า
            </p>
            {cart.map((item, idx) => (
              <div key={item.id} style={{
                ...S.receiptRow,
                borderBottom: idx === cart.length - 1 ? "none" : `1px solid ${C.border}`
              }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 15, fontWeight: 700, color: C.dark, margin: "0 0 4px" }}>
                    {item.emoji} {item.name}
                  </p>
                  <p style={{ fontSize: 13, color: C.grey, margin: 0 }}>
                    {item.qty} × ฿{item.price}
                  </p>
                </div>
                <span style={{ fontSize: 16, fontWeight: 800, color: C.dark }}>
                  ฿{(item.price * item.qty).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          {orderNotes && (
            <div style={{ 
              marginTop: 18, 
              paddingTop: 18, 
              borderTop: `1px solid ${C.border}`,
              background: C.primaryLight,
              padding: "14px 16px",
              borderRadius: 12,
              marginBottom: 8
            }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: C.primary, margin: "0 0 6px" }}>
                📝 หมายเหตุ:
              </p>
              <p style={{ fontSize: 14, color: C.dark, margin: 0, lineHeight: 1.5 }}>
                {orderNotes}
              </p>
            </div>
          )}

          <div style={{ 
            marginTop: 18, 
            paddingTop: 18, 
            borderTop: `2px solid ${C.border}`, 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center" 
          }}>
            <span style={{ fontSize: 17, fontWeight: 700, color: C.dark }}>ยอดรวมทั้งหมด</span>
            <span style={{ fontSize: 28, fontWeight: 800, color: C.primary }}>฿{totalPrice.toLocaleString()}</span>
          </div>

          <div style={{ 
            marginTop: 18, 
            paddingTop: 18, 
            borderTop: `1px solid ${C.border}`, 
            textAlign: "center" 
          }}>
            <p style={{ fontSize: 13, color: C.grey, margin: "0 0 8px", fontWeight: 600 }}>วิธีการชำระเงิน</p>
            <p style={{ fontSize: 16, fontWeight: 700, color: C.dark, margin: 0 }}>
              {payMethod === "cash" ? "💵 เงินสด" : "📱 QR Code PromptPay"}
            </p>
          </div>
        </div>

        <div style={{
          background: `linear-gradient(135deg, ${C.primaryLight}, ${C.white})`,
          borderRadius: 18,
          padding: "18px 24px",
          marginTop: 28,
          border: `2px solid ${C.primary}30`,
        }}>
          <p style={{ fontSize: 16, color: C.primary, margin: 0, fontWeight: 700 }}>
            ⏰ รอสักครู่นะครับ ส่งถึงที่
          </p>
        </div>

        <button 
          style={{ ...S.btnPrimary(false), marginTop: 36, maxWidth: 320 }}
          onClick={() => {
            setPage("menu");
            clearCart();
            setPayMethod(null);
            setOrderNumber("");
            setOrderNotes("");
          }}
        >
          กลับสู่หน้าเมนู
        </button>

        <button 
          style={{ ...S.btnSec, marginTop: 12, maxWidth: 320 }}
          onClick={() => window.print()}
        >
          📄 พิมพ์ใบเสร็จทิพย์ไปก่อนนะจ๊ะ
        </button>
      </div>
    </div>
  );

  return null;
}