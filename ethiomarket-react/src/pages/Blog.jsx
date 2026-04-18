import { Link } from 'react-router-dom';
import Newsletter from '../components/Newsletter';

const articles = [
  { id: 1, title: 'The Origin Story of Ethiopian Coffee', excerpt: 'Discover the legendary tale of Kaldi the goat herder and how Ethiopia gave the world its most beloved beverage.', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&q=80', date: 'Jan 15, 2025', category: 'Coffee Culture', readTime: '5 min read' },
  { id: 2, title: 'How to Make Perfect Injera at Home', excerpt: 'Master the art of Ethiopia\'s iconic sourdough flatbread with our step-by-step guide and tips from traditional cooks.', image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&q=80', date: 'Jan 8, 2025', category: 'Recipes', readTime: '8 min read' },
  { id: 3, title: 'The Art of Habesha Weaving', excerpt: 'Ethiopian handwoven textiles are renowned worldwide. Learn about the centuries-old techniques behind these stunning fabrics.', image: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=600&q=80', date: 'Dec 28, 2024', category: 'Culture', readTime: '6 min read' },
  { id: 4, title: 'Ethiopian Frankincense: Ancient Remedy', excerpt: 'From ancient temples to modern wellness — explore the fascinating history and uses of Ethiopian frankincense and myrrh.', image: 'https://images.unsplash.com/photo-1609587312208-cea54be969e7?w=600&q=80', date: 'Dec 20, 2024', category: 'Wellness', readTime: '4 min read' },
];

const popularPosts = [
  'Top 10 Ethiopian Spices You Need',
  'Ethiopian Coffee Ceremony Guide',
  'Timket Festival: What to Know',
];

const categories = ['Coffee Culture (8)', 'Recipes (12)', 'Culture (6)', 'Wellness (4)', 'Travel (5)'];

export default function Blog() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <strong>Blog</strong>
          </div>
          <h1>Ethiopian Stories &amp; Guides</h1>
          <p>Explore the culture, recipes, and traditions of Ethiopia</p>
        </div>
      </div>

      <div className="container">
        <div className="blog-layout">
          <div className="blog-grid">
            {articles.map(a => (
              <article className="blog-card" key={a.id}>
                <div className="blog-card-image" style={{ backgroundImage: `url('${a.image}')` }}>
                  <span className="blog-category">{a.category}</span>
                </div>
                <div className="blog-card-content">
                  <div className="blog-meta">{a.date} · {a.readTime}</div>
                  <h3>{a.title}</h3>
                  <p>{a.excerpt}</p>
                  <Link to="#" className="read-more">Read More →</Link>
                </div>
              </article>
            ))}
          </div>

          <aside className="blog-sidebar">
            <div className="sidebar-widget">
              <h4>Popular Posts</h4>
              <ul>
                {popularPosts.map((p, i) => <li key={i}><a href="#">{p}</a></li>)}
              </ul>
            </div>
            <div className="sidebar-widget">
              <h4>Categories</h4>
              <ul>
                {categories.map((c, i) => <li key={i}><a href="#">{c}</a></li>)}
              </ul>
            </div>
            <div className="sidebar-widget sidebar-newsletter">
              <h4>Stay Updated</h4>
              <p>Get the latest stories delivered to your inbox.</p>
              <form onSubmit={e => e.preventDefault()}>
                <input type="email" placeholder="Your email" />
                <button className="btn btn-primary" type="submit">Subscribe</button>
              </form>
            </div>
          </aside>
        </div>
      </div>

      <Newsletter />
    </>
  );
}
