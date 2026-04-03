import React, { useContext, useEffect, useState, useRef } from "react";
import { loginUserContext } from "../Context/UserLoginContext";
import Menu from "./Menu";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../constants/api";

const CATEGORIES = [
  { label: "Shirts", wearType: "shirts", emoji: "👔" },
  { label: "T-Shirts", wearType: "t-shirts", emoji: "👕" },
  { label: "Pants", wearType: "pants", emoji: "👖" },
];

const DEALS = [
  { label: "Up to 40% Off", sub: "Men's Formals", color: "#1a1a2e", img: "https://tse3.mm.bing.net/th?id=OIP.joIlkTfrrg3M86s4A-gPdgHaJ4&pid=Api&P=0&h=180" },
  { label: "New Arrivals", sub: "Women's Fashion", color: "#16213e", img: "https://tse2.mm.bing.net/th?id=OIP.Aal4sVGttxCWONFSiBQ5HAHaLH&pid=Api&P=0&h=180" },
  { label: "Kids Special", sub: "Cute & Comfy", color: "#0f3460", img: "https://tse1.mm.bing.net/th?id=OIP.L8y5-w0HMJGhDqASdrva9AHaHa&pid=Api&P=0&h=180" },
  { label: "Sportswear", sub: "Stay Active", color: "#533483", img: "https://tse2.mm.bing.net/th?id=OIP.LlPuj4S_GMKcQNyt6lDc3AHaHZ&pid=Api&P=0&h=180" },
];

const SLIDES = [
  { tag: "New Season", title: "Men's Formal Collection", sub: "Sharp looks for every occasion", btn: "Shop Now", query: "formal shirts for men", img: "https://img.freepik.com/premium-psd/fashion-clothing-sale-psd-square-social-media-banner-instagram-post_698306-41.jpg" },
  { tag: "Trending", title: "Women's Fashion", sub: "Style that speaks for itself", btn: "Explore", query: "fashion shirts for women", img: "https://img.freepik.com/premium-psd/fashion-clothing-sale-psd-square-social-media-banner-instagram-post_698306-37.jpg" },
  { tag: "Best Sellers", title: "Casual T-Shirts", sub: "Comfort meets style every day", btn: "Shop Now", query: "casual t-shirts", img: "https://img.freepik.com/premium-photo/sky-blue-tshirt-mockup-dynamic-plain-background-shirt-mock-up-set-tee-shirt-mockup-front_1013077-263.jpg" },
  { tag: "Sale", title: "Up to 40% Off", sub: "Limited time deals on all categories", btn: "Grab Deal", query: "pants", img: "https://img.freepik.com/free-psd/square-sales-banner-template_23-2148149643.jpg" },
];

const PILLS = ["Shirts", "T-Shirts", "Pants", "Formal", "Casual", "Party", "Sportswear", "Kids"];

/* ── Product Card ── */
function ProductCard({ item, wearType }) {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useContext(loginUserContext);
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const inCart = currentUser?.cart?.some(c => c.productId === item._id);

  const addToCart = async (e) => {
    e.stopPropagation();
    if (!currentUser?.email) { navigate("/store/signin"); return; }
    try {
      const res = await axios.post(`${API_BASE_URL}/user-Api/user/cart`, {
        productId: item._id, wearType, email: currentUser.email
      });
      if (res.data?.cart) {
        setCurrentUser(prev => ({ ...prev, cart: res.data.cart }));
        setAdded(true);
      }
    } catch {}
  };

  return (
    <div
      onClick={() => navigate("/store/product/:id", { state: { product: { ...item, wearType } } })}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        minWidth: 200, maxWidth: 200, flexShrink: 0,
        background: "white", borderRadius: 14,
        overflow: "hidden", cursor: "pointer",
        boxShadow: hovered ? "0 10px 28px rgba(0,0,0,0.16)" : "0 2px 10px rgba(0,0,0,0.08)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "all 0.2s",
        display: "flex", flexDirection: "column",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: 190, overflow: "hidden", background: "#f8f8f8" }}>
        <img
          src={item.brandImg || "/default-image.jpg"}
          alt={item.brand}
          style={{
            width: "100%", height: "100%", objectFit: "cover", display: "block",
            transform: hovered ? "scale(1.07)" : "scale(1)", transition: "transform 0.3s"
          }}
        />
        {item.price > 120 && (
          <span style={{
            position: "absolute", top: 8, left: 8,
            background: "#e63946", color: "white",
            fontSize: "0.7rem", fontWeight: 700,
            padding: "3px 9px", borderRadius: 10
          }}>5% OFF</span>
        )}
      </div>
      {/* Info */}
      <div style={{ padding: "10px 12px 12px", display: "flex", flexDirection: "column", flex: 1 }}>
        <p style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1a1a2e", margin: "0 0 3px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.brand}</p>
        <p style={{ fontSize: "0.75rem", color: "#888", margin: "0 0 6px" }}>
          {item.category} · {item.gender === "M" ? "Men" : item.gender === "F" ? "Women" : "Unisex"}
        </p>
        <p style={{ fontSize: "1.05rem", fontWeight: 800, color: "#e63946", margin: "0 0 10px" }}>${item.price}</p>
        <button
          onClick={addToCart}
          disabled={inCart || added}
          style={{
            width: "100%", border: "none", borderRadius: 8,
            padding: "8px 0", fontSize: "0.82rem", fontWeight: 600,
            cursor: inCart || added ? "default" : "pointer",
            background: inCart || added ? "#2ecc71" : "#1a1a2e",
            color: "white", marginTop: "auto",
            transition: "background 0.2s"
          }}
        >
          {inCart || added ? "✓ In Cart" : "+ Add to Cart"}
        </button>
      </div>
    </div>
  );
}

/* ── Product Row ── */
function ProductRow({ title, emoji, wearType }) {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const rowRef = useRef(null);

  useEffect(() => {
    axios.post(`${API_BASE_URL}/brand-Api/brands/filter`, { wearType })
      .then(res => setItems((res.data?.flatMap(i => i.brands) || []).slice(0, 14)))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [wearType]);

  const scroll = (dir) => rowRef.current?.scrollBy({ left: dir * 660, behavior: "smooth" });

  return (
    <div style={{ padding: "24px 24px 10px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#1a1a2e", margin: 0 }}>{emoji} {title}</h2>
        <button
          onClick={() => navigate("/store/clothes", { state: { selectedItem: `${title} for all` } })}
          style={{ background: "none", border: "none", color: "#e63946", fontWeight: 600, fontSize: "0.95rem", cursor: "pointer" }}
        >See All →</button>
      </div>
      {/* Row */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <button onClick={() => scroll(-1)} style={scrollBtnStyle}>‹</button>
        <div ref={rowRef} style={{
          display: "flex", flexDirection: "row", flexWrap: "nowrap",
          gap: 14, overflowX: "auto", flex: 1,
          padding: "8px 4px 14px", scrollBehavior: "smooth",
          scrollbarWidth: "none",
        }}>
          {loading
            ? Array(6).fill(0).map((_, i) => (
              <div key={i} style={{
                minWidth: 200, maxWidth: 200, height: 290, flexShrink: 0,
                borderRadius: 14, background: "linear-gradient(90deg,#ececec 25%,#f5f5f5 50%,#ececec 75%)",
                backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite"
              }} />
            ))
            : items.map((item, i) => <ProductCard key={item._id || i} item={item} wearType={wearType} />)
          }
        </div>
        <button onClick={() => scroll(1)} style={scrollBtnStyle}>›</button>
      </div>
    </div>
  );
}

const scrollBtnStyle = {
  background: "white", border: "1.5px solid #ddd", borderRadius: "50%",
  width: 38, height: 38, fontSize: "1.5rem", cursor: "pointer", flexShrink: 0,
  boxShadow: "0 2px 8px rgba(0,0,0,0.12)", display: "flex",
  alignItems: "center", justifyContent: "center", padding: 0, color: "#333",
  lineHeight: 1,
};

/* ── Main Home ── */
function Home() {
  const { isMenu, currentUser, setCurrentUser } = useContext(loginUserContext);
  const { isSignedIn, user } = useUser();
  const [activeSlide, setActiveSlide] = useState(0);
  const roleFetchedRef = useRef(false);
  const navigate = useNavigate();

  // Auto-advance carousel
  useEffect(() => {
    const t = setInterval(() => setActiveSlide(s => (s + 1) % SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);

  async function fetchUserRole(email) {
    try {
      const res = await axios.get(`${API_BASE_URL}/admin-Api/admin/${email}`);
      return res.data?.user ? "Admin" : "Customer";
    } catch { return "Customer"; }
  }

  useEffect(() => {
    if (isSignedIn && user && !roleFetchedRef.current) {
      roleFetchedRef.current = true;
      const email = user.emailAddresses?.[0]?.emailAddress;
      const storedUser = JSON.parse(localStorage.getItem("currentuser"));
      if (storedUser?.email === email) { setCurrentUser(storedUser); return; }
      fetchUserRole(email).then(role => {
        const u = {
          role, userName: `${user?.firstName || ""} ${user?.lastName || ""}`.trim(),
          email: email || "", password: Math.random().toString(36).slice(-8),
          imgUrl: user?.imageUrl, cart: [], history: [], searchHistory: [],
        };
        localStorage.setItem("currentuser", JSON.stringify(u));
        setCurrentUser(u);
      });
    }
  }, [isSignedIn, user, setCurrentUser]);

  useEffect(() => {
    if (!currentUser?.email) return;
    axios.post(`${API_BASE_URL}/user-Api/user`, currentUser)
      .then(({ data }) => {
        if (data.message === "User Added" || data.message === "User Already Exists")
          setCurrentUser(data.payload);
      }).catch(() => {});
  }, [currentUser?.email]);

  if (isMenu) return <Menu />;

  const slide = SLIDES[activeSlide];

  return (
    <div style={{ width: "100%", background: "#f4f4f4", overflowX: "hidden" }}>

      {/* ── Hero ── */}
      <div style={{ position: "relative", width: "100%", height: 480, overflow: "hidden" }}>
        {/* Background image */}
        <img
          src={slide.img}
          alt="hero"
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", filter: "brightness(0.45)",
            transition: "opacity 0.5s",
          }}
        />
        {/* Overlay content */}
        <div style={{
          position: "absolute", top: "50%", left: 60,
          transform: "translateY(-50%)", zIndex: 2, color: "white", maxWidth: 520,
        }}>
          <span style={{
            background: "#e63946", color: "white", fontSize: "0.75rem",
            fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase",
            padding: "4px 14px", borderRadius: 20, display: "inline-block", marginBottom: 14,
          }}>{slide.tag}</span>
          <h1 style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 800, margin: "0 0 10px", lineHeight: 1.2, color: "white" }}>
            {slide.title}
          </h1>
          <p style={{ fontSize: "1.1rem", opacity: 0.9, marginBottom: 22, color: "white" }}>{slide.sub}</p>
          <button
            onClick={() => navigate("/store/clothes", { state: { selectedItem: slide.query } })}
            style={{
              background: "white", color: "#1a1a2e", border: "none",
              padding: "12px 32px", borderRadius: 30, fontWeight: 700,
              fontSize: "1rem", cursor: "pointer",
            }}
          >{slide.btn}</button>
        </div>
        {/* Dot indicators */}
        <div style={{ position: "absolute", bottom: 18, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, zIndex: 3 }}>
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => setActiveSlide(i)} style={{
              width: i === activeSlide ? 24 : 8, height: 8, borderRadius: 4,
              background: i === activeSlide ? "white" : "rgba(255,255,255,0.5)",
              border: "none", cursor: "pointer", padding: 0,
              transition: "all 0.3s",
            }} />
          ))}
        </div>
        {/* Arrows */}
        <button onClick={() => setActiveSlide(s => (s - 1 + SLIDES.length) % SLIDES.length)}
          style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", zIndex: 3, background: "rgba(0,0,0,0.35)", border: "none", color: "white", borderRadius: "50%", width: 42, height: 42, fontSize: "1.4rem", cursor: "pointer" }}>‹</button>
        <button onClick={() => setActiveSlide(s => (s + 1) % SLIDES.length)}
          style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", zIndex: 3, background: "rgba(0,0,0,0.35)", border: "none", color: "white", borderRadius: "50%", width: 42, height: 42, fontSize: "1.4rem", cursor: "pointer" }}>›</button>
      </div>

      {/* ── Deals ── */}
      <div style={{ padding: "30px 24px 10px" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1a1a2e", marginBottom: 16 }}>🔥 Today's Deals</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          {DEALS.map((d, i) => (
            <div key={i} onClick={() => navigate("/store/clothes", { state: { selectedItem: d.sub } })}
              style={{
                borderRadius: 14, overflow: "hidden", cursor: "pointer",
                position: "relative", height: 160, background: d.color,
                transition: "transform 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <img src={d.img} alt={d.label} style={{ position: "absolute", left: 0, top: 0, width: 90, height: "100%", objectFit: "cover", opacity: 0.85 }} />
              <div style={{ position: "absolute", bottom: 16, left: 16, color: "white" }}>
                <p style={{ fontWeight: 800, fontSize: "1.1rem", margin: "0 0 4px", color: "white" }}>{d.label}</p>
                <p style={{ fontSize: "0.82rem", opacity: 0.85, margin: 0, color: "rgba(255,255,255,0.85)" }}>{d.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Category Pills ── */}
      <div style={{ display: "flex", gap: 10, padding: "20px 24px 10px", overflowX: "auto", flexWrap: "nowrap", scrollbarWidth: "none" }}>
        {PILLS.map(cat => (
          <button key={cat}
            onClick={() => navigate("/store/clothes", { state: { selectedItem: cat } })}
            style={{
              whiteSpace: "nowrap", background: "white", border: "1.5px solid #ddd",
              borderRadius: 25, padding: "8px 22px", fontSize: "0.9rem",
              fontWeight: 600, cursor: "pointer", color: "#333", flexShrink: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#1a1a2e"; e.currentTarget.style.color = "white"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "#333"; }}
          >{cat}</button>
        ))}
      </div>

      {/* ── Product Rows ── */}
      {CATEGORIES.map(cat => <ProductRow key={cat.wearType} {...cat} />)}

      {/* ── Promo Strip ── */}
      <div style={{
        display: "flex", justifyContent: "space-around", flexWrap: "wrap",
        background: "#1a1a2e", color: "white", padding: "20px 24px",
        marginTop: 30, gap: 12,
      }}>
        {["🚚 Free Delivery on orders over $50", "↩️ Easy 30-day Returns", "🔒 Secure Payments", "⭐ Top Rated Brands"].map(t => (
          <span key={t} style={{ fontSize: "0.9rem", fontWeight: 600, color: "white" }}>{t}</span>
        ))}
      </div>

      <div style={{ height: 40 }} />

      {/* shimmer keyframe */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .product-row-inner::-webkit-scrollbar { display: none; }
        @media (max-width: 900px) {
          .deals-grid-inner { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </div>
  );
}

export default Home;
