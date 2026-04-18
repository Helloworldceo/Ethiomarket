import Newsletter from '../components/Newsletter';

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <h1>Our Story</h1>
          <p>From the highlands of Ethiopia to your home — we bring you authentic products crafted with love, tradition, and purpose.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Our Mission</h2>
              <p>EthioMarket was born from a simple dream: to share the richness of Ethiopian culture with the world. We work directly with farmers, artisans, and craftspeople across Ethiopia to bring you the most authentic, highest-quality products.</p>
              <p>Every product on our shelves tells a story — of ancient traditions preserved through generations, of communities empowered through fair trade, and of the incredible diversity of Ethiopian craftsmanship.</p>
              <p>When you shop with us, you're not just buying a product. You're supporting families, preserving culture, and tasting the true essence of Ethiopia.</p>
            </div>
            <div className="about-image" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=800&q=80')" }}></div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-bg-white)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Why Choose EthioMarket</h2>
            <p>What sets us apart from the rest</p>
            <div className="divider"></div>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h4>Direct from Farmers</h4>
              <p>We partner directly with Ethiopian farmers and artisans, cutting out middlemen to ensure they receive fair compensation for their incredible work.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h4>Fair Trade Practices</h4>
              <p>Every transaction supports ethical trade. We invest in community development, education, and sustainable farming practices across Ethiopia.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">✨</div>
              <h4>Authentic Quality</h4>
              <p>100% genuine Ethiopian products. We personally verify every supplier and product to guarantee the authenticity you deserve.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-image" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80')" }}></div>
            <div className="about-text">
              <h2>Meet Our Founder</h2>
              <p>Founded by a proud Ethiopian entrepreneur, EthioMarket started as a small passion project in 2020. Growing up surrounded by the vibrant markets of Addis Ababa, our founder knew the world needed to experience the beauty of Ethiopian products.</p>
              <p>"I wanted to build a bridge between the incredible artisans of Ethiopia and people around the world who appreciate authentic, meaningful products. Every order is a piece of Ethiopia, delivered with love."</p>
              <p><em>— Founder, EthioMarket</em></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-bg-white)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Our Journey</h2>
            <div className="divider"></div>
          </div>
          <div className="timeline">
            {[
              { year: '2020 — The Seed', text: 'EthioMarket launched with just 12 products, selling Ethiopian coffee and spices online.' },
              { year: '2021 — Growing Roots', text: 'Expanded to 50+ products including traditional clothing and handicrafts. Partnered with 25 Ethiopian artisans.' },
              { year: '2023 — Going Global', text: 'Launched international shipping to 30+ countries. Reached 10,000 happy customers.' },
              { year: '2026 — Today', text: '100+ products, 50+ artisan partners, and a growing community celebrating Ethiopian culture worldwide.' },
            ].map((item, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>{item.year}</h4>
                  <p>{item.text}</p>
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
