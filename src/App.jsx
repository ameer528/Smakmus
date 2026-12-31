
import React, { useMemo, useState } from "react";
import "./style.css";

const PHONE = "2348057443238";
const PHONE2 = "+234 812 301 7366";

const products = [
  { id: 1, name: "Greengo Cucumber Seeds", category: "Seeds", price: 16000, image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=700", description: "Quality cucumber seeds for agricultural cultivation." },
  { id: 2, name: "Daewy Cucumber Seeds", category: "Seeds", price: 25000, image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=700", description: "Cucumber seed variety for commercial farming." },
  { id: 3, name: "Piquante Red Seeds", category: "Seeds", price: 28000, image: "https://images.unsplash.com/photo-1573566154703-7b7e4e9e9c4c?w=700", description: "Red pepper seeds for agricultural production." },
  { id: 4, name: "MKP Fertilizer", category: "Fertilizers", price: 125000, image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=700", description: "Mono Potassium Phosphate fertilizer. Confirm pack size before ordering." },
  { id: 5, name: "Force Up Herbicide", category: "Herbicides", price: null, image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=700", description: "Herbicide product. Ask us about current availability and packaging." },
  { id: 6, name: "Manual Knapsack Sprayer", category: "Sprayers", price: null, image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=700", description: "Manual agricultural spraying equipment." },
  { id: 7, name: "Battery Powered Sprayer", category: "Sprayers", price: null, image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=700", description: "Battery-powered spraying equipment. Confirm specifications." },
  { id: 8, name: "Agricultural Fertilizer", category: "Fertilizers", price: null, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700", description: "Agricultural fertilizer. Contact us for available varieties." },
  { id: 9, name: "Farm Crop Protection", category: "Crop Protection", price: null, image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700", description: "Ask about available crop protection products." },
  { id: 10, name: "Petrol Agricultural Sprayer", category: "Sprayers", price: null, image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700", description: "Petrol-powered spraying equipment. Ask for current models." },
];

const categories = ["All Products", "Seeds", "Fertilizers", "Herbicides", "Sprayers", "Crop Protection"];

const money = value => "₦" + value.toLocaleString("en-NG");

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Products");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = useMemo(() => products.filter(p => {
    const matchesCategory = category === "All Products" || p.category === category;
    const matchesSearch = (p.name + " " + p.category + " " + p.description)
      .toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [search, category]);

  const addToCart = product => {
    setCart(old => {
      const found = old.find(item => item.id === product.id);
      return found
        ? old.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item)
        : [...old, {...product, qty: 1}];
    });
  };

  const changeQty = (id, amount) => {
    setCart(old => old.map(item => item.id === id
      ? {...item, qty: Math.max(1, item.qty + amount)}
      : item));
  };

  const removeItem = id => setCart(old => old.filter(item => item.id !== id));

  const total = cart.reduce((sum, item) => sum + (item.price || 0) * item.qty, 0);

  const orderMessage = cart.length
    ? `Hello Smakmus Agro-Chemical Enterprises, I would like to enquire about these products:\n\n${cart.map(p => `${p.name} x ${p.qty} - ${p.price ? money(p.price * p.qty) : "Price confirmation required"}`).join("\n")}\n\nListed subtotal: ${money(total)}\nPlease confirm availability, packaging and delivery options.`
    : "Hello Smakmus Agro-Chemical Enterprises. I would like to make an enquiry about your agricultural products.";

  const whatsapp = `https://wa.me/${PHONE}?text=${encodeURIComponent(orderMessage)}`;

  return (
    <div className="site">
      <div className="topbar">
        <span>YOUR TRUSTED AGRICULTURAL INPUTS PARTNER</span>
        <span>Ibadan, Oyo State · Nigeria</span>
      </div>

      <header className="header">
        <a href="#home" className="brand">
          <span className="brand-icon">S</span>
          <span>Smakmus <small>AGRO-CHEMICAL ENTERPRISES</small></span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>☰</button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <button className="cart-button" onClick={() => setCartOpen(true)}>
          Basket ({cart.reduce((s, p) => s + p.qty, 0)}) 
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">GROW BETTER. FARM SMARTER.</span>
            <h1>Everything Your Farm Needs to <em>Grow.</em></h1>
            <p>
              Get agricultural seeds, fertilizers, crop protection products
              and spraying equipment from Smakmus Agro-Chemical Enterprises.
            </p>
            <div className="hero-actions">
              <a href="#products" className="primary-btn">Explore Products ↗</a>
              <a href="#contact" className="outline-btn">Contact Our Team</a>
            </div>
            <div className="hero-trust">
              <span>✓ Agricultural inputs</span>
              <span>✓ Product enquiries</span>
              <span>✓ Ibadan, Nigeria</span>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-caption">
              <span>AGRICULTURE</span>
              <strong>Supporting every stage of growth.</strong>
            </div>
          </div>
        </section>

        <section className="benefits">
          <div><span>01</span><strong>Quality Products</strong><small>A range of agricultural inputs.</small></div>
          <div><span>02</span><strong>Multiple Categories</strong><small>Seeds, fertilizers and equipment.</small></div>
          <div><span>03</span><strong>Direct Enquiries</strong><small>Speak with our business team.</small></div>
          <div><span>04</span><strong>Local Presence</strong><small>Visit our Ogunpa, Ibadan store.</small></div>
        </section>

        <section className="about section" id="about">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000" alt="Green agricultural farmland" />
            <div className="image-note"><strong>Smakmus</strong><span>Growing with agriculture.</span></div>
          </div>
          <div className="about-content">
            <span className="eyebrow">ABOUT SMAKMUS</span>
            <h2>Helping Farmers Make Every Season Count.</h2>
            <p>
              Smakmus Agro-Chemical Enterprises supplies agricultural inputs
              to support farming activities, crop cultivation and farm
              management.
            </p>
            <p>
              From seeds and fertilizers to crop protection products and
              spraying equipment, we connect customers with the products
              they need for their agricultural operations.
            </p>
            <a href="#products" className="text-link">Discover our products ↗</a>
          </div>
        </section>

        <section className="products-section section" id="products">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR PRODUCT COLLECTION</span>
              <h2>Agricultural Products & Supplies</h2>
              <p>Explore our product categories and enquire about availability.</p>
            </div>
            <a href={`https://wa.me/${PHONE}?text=${encodeURIComponent("Hello, I would like to request your complete product catalogue.")}`} className="text-link">Request full catalogue ↗</a>
          </div>

          <div className="search-area">
            <div className="search-box">
              <span>⌕</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search seeds, fertilizers, sprayers..." />
              {search && <button onClick={() => setSearch("")}>✕</button>}
            </div>
            <div className="category-list">
              {categories.map(c => (
                <button key={c} className={category === c ? "category active" : "category"} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>
          </div>

          <div className="product-count">{filtered.length} PRODUCTS FOUND</div>
          <div className="product-grid">
            {filtered.map(p => (
              <article className="product-card" key={p.id}>
                <div className="product-photo">
                  <img src={p.image} alt={p.name} loading="lazy" />
                  <span className="product-category">{p.category}</span>
                </div>
                <div className="product-info">
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="product-bottom">
                    <strong>{p.price ? money(p.price) : "Request price"}</strong>
                    <button onClick={() => addToCart(p)}>+ Add</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="empty">
              <span>⌕</span>
              <h3>No products found</h3>
              <p>Try a different search or product category.</p>
              <button onClick={() => {setSearch(""); setCategory("All Products");}}>Clear filters</button>
            </div>
          )}
        </section>

        <section className="cta">
          <div>
            <span className="eyebrow">NEED HELP FINDING SOMETHING?</span>
            <h2>Let's Talk About What Your Farm Needs.</h2>
            <p>Contact our team to ask about products, prices and availability.</p>
          </div>
          <a href={`https://wa.me/${PHONE}?text=${encodeURIComponent("Hello Smakmus, I need assistance with agricultural products.")}`} className="primary-btn">Chat With Us ↗</a>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-intro">
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>We're Ready to Hear From You.</h2>
            <p>Visit our store in Ogunpa, Ibadan, or contact us directly for product enquiries.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-card"><span>⌖</span><small>VISIT OUR STORE</small><strong>Shop 10, Old National Bank Building</strong><p>Ogunpa, opposite Giwa Adini Complex, Ogunpa-Oyo Road, Ibadan, Oyo State.</p><a href="https://www.google.com/maps/search/?api=1&query=Old+National+Bank+Building+Ogunpa+Ibadan">Get Directions ↗</a></div>
            <div className="contact-card"><span>☎</span><small>CALL OUR TEAM</small><strong>0805 744 3238</strong><p>Additional contact: {PHONE2}</p><a href="tel:+2348057443238">Call Now ↗</a></div>
            <div className="contact-card"><span>✉</span><small>EMAIL US</small><strong>Send an Enquiry</strong><p>adeyemoibrahim@gmail.com</p><a href="mailto:adeyemoibrahim@gmail.com">Send Email ↗</a></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="brand footer-brand"><span className="brand-icon">S</span><span>Smakmus <small>AGRO-CHEMICAL ENTERPRISES</small></span></a>
          <p>Agricultural inputs and supplies for growing businesses and farmers.</p>
          <a href={`https://wa.me/${PHONE}`} className="footer-whatsapp">WhatsApp Us ↗</a>
        </div>
        <div className="footer-links"><strong>Explore</strong><a href="#home">Home</a><a href="#about">About Us</a><a href="#products">Products</a><a href="#contact">Contact</a></div>
        <div className="footer-links"><strong>Categories</strong>{categories.slice(1).map(c => <a href="#products" key={c} onClick={() => setCategory(c)}>{c}</a>)}</div>
        <div className="footer-links"><strong>Contact</strong><span>0805 744 3238</span><span>Ibadan, Oyo State</span><span>adeyemoibrahim@gmail.com</span></div>
        <div className="copyright">© {new Date().getFullYear()} Smakmus Agro-Chemical Enterprises. All rights reserved.</div>
      </footer>

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-panel" onClick={e => e.stopPropagation()}>
            <div className="cart-header"><h2>Your Basket</h2><button onClick={() => setCartOpen(false)}>✕</button></div>
            {cart.length === 0 ? <div className="empty"><span>🛒</span><h3>Your basket is empty</h3><p>Add products to prepare an enquiry.</p><button onClick={() => {setCartOpen(false); document.getElementById("products").scrollIntoView();}}>Browse products</button></div> :
              <>
                <div className="cart-items">
                  {cart.map(p => <div className="cart-item" key={p.id}>
                    <img src={p.image} alt={p.name}/>
                    <div><strong>{p.name}</strong><small>{p.price ? money(p.price) : "Price on enquiry"}</small>
                      <div className="quantity"><button onClick={() => changeQty(p.id, -1)}>−</button><span>{p.qty}</span><button onClick={() => changeQty(p.id, 1)}>+</button><button className="remove" onClick={() => removeItem(p.id)}>Remove</button></div>
                    </div>
                  </div>)}
                </div>
                <div className="cart-total"><span>Listed subtotal</span><strong>{money(total)}</strong></div>
                <small className="disclaimer">Products without listed prices will be confirmed by the seller. Final prices and availability must be verified.</small>
                <a className="primary-btn checkout" href={whatsapp} target="_blank" rel="noreferrer">Send Order via WhatsApp ↗</a>
              </>
            }
          </aside>
        </div>
      )}

      <a className="floating-whatsapp" href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">☏</a>
    </div>
  );
}

export default App;
