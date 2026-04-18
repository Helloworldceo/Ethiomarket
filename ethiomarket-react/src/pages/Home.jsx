import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Newsletter from '../components/Newsletter';
import { bestSellers, categories } from '../data/products';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=1920&q=80')" }}></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-tag">🇪🇹 Authentic Ethiopian Products</span>
          <h1>Discover Authentic Ethiopia</h1>
          <p>From the highlands of Ethiopia to your home — premium coffee, handcrafted spices, traditional clothing, and artisan goods.</p>
          <Link to="/shop" className="btn btn-gold btn-lg">Shop Now →</Link>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Explore our curated collection of authentic Ethiopian products</p>
            <div className="divider"></div>
          </div>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link to="/shop" className="category-card" key={cat.name}>
                <div className="category-card-img" style={{ backgroundImage: `url('${cat.image}')` }}></div>
                <h4>{cat.name}</h4>
                <p>{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section" style={{ background: 'var(--color-bg-white)', padding: '64px 0' }}>
        <div className="container">
          <div className="section-header">
            <h2>Best Sellers</h2>
            <p>Our most loved products, handpicked for you</p>
            <div className="divider"></div>
          </div>
          <div className="products-grid">
            {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="text-center mt-4">
            <Link to="/shop" className="btn btn-outline">View All Products →</Link>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="trust-bar">
        <div className="container">
          <div className="trust-items">
            {[
              { icon: '🌱', title: 'Direct from Farmers', desc: 'Ethically sourced from Ethiopian farms' },
              { icon: '🤝', title: 'Fair Trade Certified', desc: 'Supporting local communities' },
              { icon: '✨', title: 'Authentic Quality', desc: '100% genuine Ethiopian products' },
              { icon: '🚚', title: 'Fast Shipping', desc: 'Worldwide delivery in 5-10 days' },
            ].map(t => (
              <div className="trust-item" key={t.title}>
                <div className="trust-icon">{t.icon}</div>
                <div>
                  <h5>{t.title}</h5>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
