import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const thumbs = [
  'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&q=80',
  'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=200&q=80',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&q=80',
  'https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=200&q=80',
];

const mainImages = [
  'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80',
  'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
  'https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=800&q=80',
];

const alsoLike = [
  { id: 101, name: 'Sidamo Dark Roast Beans', category: 'Coffee & Tea', price: '16.99', stars: '★★★★★', reviews: 86, image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&q=80', link: '/product' },
  { id: 102, name: 'Harrar Bold Coffee Beans', category: 'Coffee & Tea', price: '19.99', stars: '★★★★☆', reviews: 52, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&q=80', link: '/product' },
  { id: 103, name: 'Authentic Berbere Spice', category: 'Spices', price: '12.99', stars: '★★★★★', reviews: 94, image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80', link: '/product' },
  { id: 104, name: 'Ethiopian Coffee Gift Set', category: 'Gifts', price: '39.99', stars: '★★★★★', reviews: 61, image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=500&q=80', link: '/product' },
];

export default function ProductDetail() {
  const [activeThumb, setActiveThumb] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedSize, setSelectedSize] = useState('1 lb');

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'details', label: 'Details & Origin' },
    { id: 'shipping', label: 'Shipping & Returns' },
    { id: 'reviews', label: 'Reviews (128)' },
  ];

  return (
    <>
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link> <span>/</span> <Link to="/shop">Shop</Link> <span>/</span> <Link to="/shop">Coffee &amp; Tea</Link> <span>/</span> <strong>Ethiopian Yirgacheffe Coffee Beans</strong>
        </div>

        <div className="product-detail">
          <div className="product-gallery">
            <div className="product-main-image" style={{ backgroundImage: `url('${mainImages[activeThumb]}')` }}></div>
            <div className="product-thumbs">
              {thumbs.map((t, i) => (
                <div key={i} className={`product-thumb${i === activeThumb ? ' active' : ''}`} style={{ backgroundImage: `url('${t}')` }} onClick={() => setActiveThumb(i)}></div>
              ))}
            </div>
          </div>

          <div className="product-info">
            <p className="product-category-label">Coffee &amp; Tea</p>
            <h1>Ethiopian Yirgacheffe Coffee Beans</h1>
            <div className="product-rating">
              <span className="stars">★★★★★</span>
              <span className="count">(128 reviews)</span>
            </div>
            <div className="product-price">
              <span className="current">$18.99</span>
              <span className="original">$24.99</span>
            </div>
            <p className="product-desc">
              Sourced directly from the lush highlands of Yirgacheffe, Ethiopia — the birthplace of coffee. These premium single-origin beans deliver a bright, floral aroma with notes of jasmine, citrus, and dark chocolate. Medium roasted to perfection for pour-over, French press, or espresso.
            </p>

            <div>
              <label style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 6, display: 'block' }}>Size</label>
              <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                {['1 lb', '2 lb', '5 lb'].map(s => (
                  <span key={s} className="btn btn-outline btn-sm" style={s === selectedSize ? { borderColor: 'var(--color-primary)', background: 'rgba(0,122,61,0.05)' } : {}} onClick={() => setSelectedSize(s)}>{s}</span>
                ))}
              </div>
            </div>

            <div className="quantity-selector">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
              <input type="number" value={quantity} min="1" readOnly />
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>

            <div className="product-actions">
              <button className="btn btn-primary btn-lg" style={{ flex: 1 }}>Add to Cart</button>
              <button className="btn btn-outline" style={{ padding: '16px 20px' }}>♡</button>
            </div>

            <div className="product-meta">
              <span><strong>SKU:</strong> ETH-YRG-001</span>
              <span><strong>Origin:</strong> Yirgacheffe, Ethiopia</span>
              <span><strong>Roast:</strong> Medium</span>
              <span><strong>Weight:</strong> 1 lb (454g)</span>
              <span><strong>Shipping:</strong> Free over $75 | 5-10 business days</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <div className="tab-nav">
            {tabs.map(tab => (
              <button key={tab.id} className={activeTab === tab.id ? 'active' : ''} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>
            ))}
          </div>

          <div className="tab-content active" style={{ display: activeTab === 'description' ? 'block' : 'none' }}>
            <h4>About This Coffee</h4>
            <p>Yirgacheffe is a small region in southern Ethiopia that produces some of the world's most prized coffee beans. Our beans are hand-picked at peak ripeness by local farmers who have been cultivating coffee for generations.</p>
            <p>The wet-processing method used gives these beans their distinctive clean, bright flavor profile. Expect a complex cup with floral aromatics, a medium body, and a lingering sweet finish.</p>
            <h4 className="mt-3">Brewing Guide</h4>
            <p>For best results, grind fresh before brewing. We recommend a medium-fine grind for pour-over, a coarse grind for French press, or a fine grind for espresso. Water temperature: 195-205°F. Ratio: 1:16 coffee to water.</p>
          </div>

          <div className="tab-content" style={{ display: activeTab === 'details' ? 'block' : 'none' }}>
            <p><strong>Origin:</strong> Yirgacheffe, Gedeo Zone, Ethiopia</p>
            <p><strong>Altitude:</strong> 1,700 – 2,200 meters</p>
            <p><strong>Processing:</strong> Washed (wet-processed)</p>
            <p><strong>Variety:</strong> Ethiopian Heirloom</p>
            <p><strong>Flavor notes:</strong> Jasmine, bergamot, lemon zest, dark chocolate</p>
            <p><strong>Certifications:</strong> Fair Trade, Organic</p>
          </div>

          <div className="tab-content" style={{ display: activeTab === 'shipping' ? 'block' : 'none' }}>
            <p><strong>Shipping:</strong> We ship worldwide. Orders over $75 qualify for free standard shipping. Standard delivery: 5-10 business days. Express: 2-4 business days.</p>
            <p><strong>Returns:</strong> If you're not satisfied, contact us within 14 days for a full refund or exchange. Products must be unopened and in original packaging.</p>
          </div>

          <div className="tab-content" style={{ display: activeTab === 'reviews' ? 'block' : 'none' }}>
            <p><strong>4.9 out of 5</strong> based on 128 reviews</p>
            <div style={{ marginTop: 16, padding: 16, background: 'var(--color-bg)', borderRadius: 'var(--radius-md)' }}>
              <p style={{ margin: 0 }}><strong>Sarah M.</strong> — <span className="stars" style={{ color: 'var(--color-star)' }}>★★★★★</span></p>
              <p style={{ margin: '4px 0 0', fontSize: '0.9rem' }}>"The best Ethiopian coffee I've ever had. The floral notes are incredible. Will definitely reorder!"</p>
            </div>
            <div style={{ marginTop: 12, padding: 16, background: 'var(--color-bg)', borderRadius: 'var(--radius-md)' }}>
              <p style={{ margin: 0 }}><strong>James K.</strong> — <span className="stars" style={{ color: 'var(--color-star)' }}>★★★★★</span></p>
              <p style={{ margin: '4px 0 0', fontSize: '0.9rem' }}>"Fresh, aromatic, and ethically sourced. EthioMarket is my go-to for Ethiopian coffee now."</p>
            </div>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      <section className="also-like">
        <div className="container">
          <h2>You May Also Like</h2>
          <div className="also-like-grid">
            {alsoLike.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
