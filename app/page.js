"use client";

import { useMemo, useState } from "react";
import {
  categories,
  products,
  whatsappLink,
  WHATSAPP_DISPLAY,
} from "../lib/products";

function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" role="img">
        <rect x="4" y="4" width="40" height="40" rx="12" />
        <path d="M24 13v22M13 24h22" />
        <circle cx="24" cy="24" r="4.5" />
      </svg>
    </span>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [lang, setLang] = useState("en");
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "" });
  const [formError, setFormError] = useState("");

  const urdu = lang === "ur";
  const cartItems = products.filter((p) => cart[p.id] > 0);
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const inCategory = category === "all" || p.category === category;
      const inSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.features.join(" ").toLowerCase().includes(q);
      return inCategory && inSearch;
    });
  }, [query, category]);

  const addToCart = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const setQty = (id, qty) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });

  const orderMessage = (items, customer) => {
    const lines = items.map((p) => `• ${p.name} x ${cart[p.id] || 1}`);
    let msg = `Assalamualaikum, mujhe ye order karna hai:\n${lines.join("\n")}\nPayment: Cash on Delivery\nPrice confirm kar dein.`;
    if (customer) {
      msg += `\n\nNaam: ${customer.name}\nPhone: ${customer.phone}\nAddress: ${customer.address}\nCity: ${customer.city}`;
    }
    return msg;
  };

  const submitCheckout = (e) => {
    e.preventDefault();
    if (!cartItems.length) {
      setFormError("Pehle cart mein koi product add karein.");
      return;
    }
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim()) {
      setFormError("Naam, phone, address aur city — sab likhein taake order confirm ho sake.");
      return;
    }
    setFormError("");
    window.open(whatsappLink(orderMessage(cartItems, form)), "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      <div className="topbar">
        <span>Cash on Delivery available across Pakistan</span>
        <span className="topbar-sep">•</span>
        <a href={whatsappLink("Assalamualaikum, mujhe medical products ki maloomat chahiye.")} target="_blank" rel="noreferrer">
          WhatsApp {WHATSAPP_DISPLAY}
        </a>
      </div>

      <header className="header">
        <a className="brand" href="#top" aria-label="Akhtar Medical Supplier home">
          <LogoMark />
          <span>
            <strong>Akhtar Medical</strong>
            <small>SUPPLIER</small>
          </span>
        </a>
        <label className="search">
          <span aria-hidden="true">⌕</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search medical products…"
            aria-label="Search medical products"
          />
        </label>
        <nav className="header-actions">
          <button type="button" className="lang-btn" onClick={() => setLang(urdu ? "en" : "ur")}>
            {urdu ? "English" : "اردو"}
          </button>
          <a className="nav-link" href="#products">{urdu ? "پروڈکٹس" : "Products"}</a>
          <a className="nav-link" href="#delivery">{urdu ? "ڈیلیوری" : "Delivery"}</a>
          <button type="button" className="cart-btn" onClick={() => setCartOpen(true)}>
            Cart{cartCount ? ` (${cartCount})` : ""}
          </button>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Medical equipment • Pakistan</p>
          <h1>{urdu ? "طبی آلات، گھر بیٹھے آرڈر کریں" : "Medical equipment, ordered from home."}</h1>
          <p className="hero-text">
            {urdu
              ? "کلینک، ہسپتال اور گھر کے لیے معیاری طبی آلات۔ کیش آن ڈیلیوری اور واٹس ایپ آرڈر کی سہولت۔"
              : "Quality instruments for clinics, hospitals and home care — with Cash on Delivery and easy WhatsApp ordering."}
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#products">{urdu ? "پروڈکٹس دیکھیں" : "Shop products"}</a>
            <a
              className="btn btn-whatsapp"
              href={whatsappLink("Assalamualaikum, mujhe medical products ki price aur maloomat chahiye.")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp par poochein
            </a>
          </div>
          <ul className="trust-row">
            <li><strong>COD</strong><span>Cash on Delivery</span></li>
            <li><strong>WhatsApp</strong><span>0341 0997701</span></li>
            <li><strong>PostEx</strong><span>Nationwide delivery</span></li>
          </ul>
        </div>
        <div className="hero-media">
          <img src="/images/wrist-bp-monitor.jpg" alt="Wrist Blood Pressure Monitor with LED display" />
          <div className="hero-card">
            <span>Featured</span>
            <strong>Wrist Blood Pressure Monitor</strong>
            <small>LED display • Price WhatsApp par poochein</small>
          </div>
        </div>
      </section>

      <section className="section categories" aria-label="Categories">
        <div className="section-head">
          <div>
            <p className="eyebrow">Categories</p>
            <h2>{urdu ? "زمرہ منتخب کریں" : "Shop by category"}</h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={category === c.id ? "category active" : "category"}
              onClick={() => {
                setCategory(c.id);
                document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="category-icon" aria-hidden="true">{c.icon}</span>
              <strong>{urdu ? c.urdu : c.label}</strong>
              <small>{c.id === "all" ? `${products.length} products` : `${products.filter((p) => p.category === c.id).length} product`}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="section" id="products">
        <div className="section-head">
          <div>
            <p className="eyebrow">Featured products</p>
            <h2>{urdu ? "نمایاں پروڈکٹس" : "Featured medical products"}</h2>
          </div>
          <p className="section-note">Prices final detail ke baad add hongi — abhi price WhatsApp par confirm karein.</p>
        </div>

        {visible.length === 0 ? (
          <div className="empty">
            <h3>Ye product list mein nahi mila</h3>
            <p>Jo medical product chahiye, WhatsApp par naam bhej dein — availability aur price confirm kar di jayegi.</p>
            <a className="btn btn-whatsapp" href={whatsappLink(`Assalamualaikum, mujhe ye product chahiye: ${query}`)} target="_blank" rel="noreferrer">
              WhatsApp par poochein
            </a>
          </div>
        ) : (
          <div className="product-grid">
            {visible.map((p) => (
              <article className="product-card" key={p.id}>
                <button type="button" className="product-image" onClick={() => setSelected(p)} aria-label={`View ${p.name}`}>
                  <img src={p.image} alt={p.name} loading="lazy" />
                  <span className="badge">{p.badge}</span>
                </button>
                <div className="product-body">
                  <p className="product-category">{p.categoryLabel}</p>
                  <h3>{urdu ? p.urduName : p.name}</h3>
                  <p>{p.short}</p>
                  <div className="price-row">
                    <strong>Price WhatsApp par poochein</strong>
                    <span>Cash on Delivery</span>
                  </div>
                  <div className="product-actions">
                    <button type="button" className="btn btn-outline" onClick={() => addToCart(p.id)}>
                      Add to cart
                    </button>
                    <a
                      className="btn btn-whatsapp"
                      href={whatsappLink(`Assalamualaikum, mujhe ${p.name} order karna hai. Price confirm kar dein. Payment: Cash on Delivery.`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      WhatsApp order
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section delivery" id="delivery">
        <div>
          <p className="eyebrow">Order & delivery</p>
          <h2>Order karna asaan hai</h2>
          <p>Product select karein, cart mein add karein, ya seedha WhatsApp par order bhej dein. Payment Cash on Delivery par parcel milne par, advance payment ka option bhi confirm kiya ja sakta hai.</p>
        </div>
        <div className="steps">
          <div><span>1</span><strong>Product choose karein</strong><p>Cart ya WhatsApp button se order shuru karein.</p></div>
          <div><span>2</span><strong>Detail confirm karein</strong><p>Naam, phone, address aur city WhatsApp par confirm hoga.</p></div>
          <div><span>3</span><strong>Parcel ghar par</strong><p>PostEx delivery, COD par payment parcel milne par.</p></div>
        </div>
      </section>

      <section className="section checkout" id="checkout">
        <div className="checkout-copy">
          <p className="eyebrow">Cash on Delivery checkout</p>
          <h2>Apni detail likhein, order WhatsApp par bhej dein</h2>
          <p>Ye form aapka order message bana kar WhatsApp par bhej dega. Price aur delivery pehle confirm ki jayegi, phir parcel bheja jayega.</p>
          {cartItems.length ? (
            <ul className="checkout-items">
              {cartItems.map((p) => (
                <li key={p.id}>{p.name} <span>x {cart[p.id]}</span></li>
              ))}
            </ul>
          ) : (
            <p className="muted">Cart khaali hai — upar se koi product add karein.</p>
          )}
        </div>
        <form className="checkout-form" onSubmit={submitCheckout}>
          <label>Poora naam<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Apna naam" autoComplete="name" /></label>
          <label>Mobile number<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="03xx xxxxxxx" autoComplete="tel" inputMode="tel" /></label>
          <label>Poora address<textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Ghar number, gali, mohalla, landmark" rows="3" autoComplete="street-address" /></label>
          <label>City<input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Sheher" autoComplete="address-level2" /></label>
          {formError ? <p className="form-error" role="alert">{formError}</p> : null}
          <button type="submit" className="btn btn-primary btn-full">WhatsApp par COD order bhejein</button>
        </form>
      </section>

      <footer className="footer">
        <div className="brand footer-brand">
          <LogoMark />
          <span><strong>Akhtar Medical</strong><small>SUPPLIER</small></span>
        </div>
        <p>Medical equipment store for Pakistan — Cash on Delivery, WhatsApp ordering and nationwide delivery.</p>
        <p>
          Order / maloomat:{" "}
          <a href={whatsappLink("Assalamualaikum, mujhe medical products ki maloomat chahiye.")} target="_blank" rel="noreferrer">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </p>
        <p className="demo-note">Demo website — business naam, logo, prices aur tamam products final detail milne par update honge.</p>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappLink("Assalamualaikum, mujhe medical products ki maloomat chahiye.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        WhatsApp
      </a>

      {selected ? (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={selected.name} onClick={() => setSelected(null)}>
          <div className="detail" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="close" onClick={() => setSelected(null)} aria-label="Close">×</button>
            <img src={selected.image} alt={selected.name} />
            <div className="detail-body">
              <p className="product-category">{selected.categoryLabel}</p>
              <h2>{selected.name}</h2>
              <p>{selected.short}</p>
              <ul>
                {selected.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div className="price-row">
                <strong>Price WhatsApp par poochein</strong>
                <span>Cash on Delivery</span>
              </div>
              <div className="product-actions">
                <button type="button" className="btn btn-outline" onClick={() => { addToCart(selected.id); setSelected(null); setCartOpen(true); }}>
                  Add to cart
                </button>
                <a className="btn btn-whatsapp" href={whatsappLink(`Assalamualaikum, mujhe ${selected.name} order karna hai. Price confirm kar dein. Payment: Cash on Delivery.`)} target="_blank" rel="noreferrer">
                  WhatsApp order
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {cartOpen ? (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Shopping cart" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-head">
              <h2>Your cart</h2>
              <button type="button" className="close static" onClick={() => setCartOpen(false)} aria-label="Close cart">×</button>
            </div>
            {cartItems.length === 0 ? (
              <div className="empty compact">
                <p>Cart khaali hai.</p>
                <button type="button" className="btn btn-primary" onClick={() => setCartOpen(false)}>Products dekhein</button>
              </div>
            ) : (
              <>
                {cartItems.map((p) => (
                  <div className="cart-item" key={p.id}>
                    <img src={p.image} alt={p.name} />
                    <div>
                      <strong>{p.name}</strong>
                      <small>Price WhatsApp par confirm hogi • COD</small>
                      <div className="qty">
                        <button type="button" onClick={() => setQty(p.id, cart[p.id] - 1)} aria-label="Decrease quantity">−</button>
                        <span>{cart[p.id]}</span>
                        <button type="button" onClick={() => setQty(p.id, cart[p.id] + 1)} aria-label="Increase quantity">+</button>
                      </div>
                    </div>
                  </div>
                ))}
                <a className="btn btn-whatsapp btn-full" href={whatsappLink(orderMessage(cartItems))} target="_blank" rel="noreferrer">
                  WhatsApp par order bhejein
                </a>
                <a className="btn btn-outline btn-full" href="#checkout" onClick={() => setCartOpen(false)}>
                  COD checkout form
                </a>
              </>
            )}
          </aside>
        </div>
      ) : null}
    </main>
  );
}
