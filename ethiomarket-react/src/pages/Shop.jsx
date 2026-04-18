import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { shopProducts } from '../data/products';

export default function Shop() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <strong>Shop All</strong>
          </div>
          <h1>Shop All Products</h1>
        </div>
      </div>

      <div className="container">
        <div className="shop-layout">
          <aside className="shop-sidebar">
            <div className="filter-group">
              <h5>Category</h5>
              <label><input type="checkbox" defaultChecked /> Coffee &amp; Tea (24)</label>
              <label><input type="checkbox" /> Spices &amp; Berbere (18)</label>
              <label><input type="checkbox" /> Traditional Clothing (12)</label>
              <label><input type="checkbox" /> Handicrafts &amp; Jewelry (15)</label>
              <label><input type="checkbox" /> Natural Beauty (10)</label>
              <label><input type="checkbox" /> Gifts &amp; Bundles (8)</label>
            </div>
            <div className="filter-group">
              <h5>Price Range</h5>
              <label><input type="radio" name="price" defaultChecked /> All Prices</label>
              <label><input type="radio" name="price" /> Under $15</label>
              <label><input type="radio" name="price" /> $15 – $30</label>
              <label><input type="radio" name="price" /> $30 – $50</label>
              <label><input type="radio" name="price" /> Over $50</label>
            </div>
            <div className="filter-group">
              <h5>Rating</h5>
              <label><input type="checkbox" /> ★★★★★ (5)</label>
              <label><input type="checkbox" /> ★★★★☆ &amp; up</label>
              <label><input type="checkbox" /> ★★★☆☆ &amp; up</label>
            </div>
            <div className="filter-group">
              <h5>Availability</h5>
              <label><input type="checkbox" defaultChecked /> In Stock</label>
              <label><input type="checkbox" /> On Sale</label>
            </div>
          </aside>

          <div>
            <div className="shop-toolbar">
              <span className="results-count">Showing 1–12 of 87 products</span>
              <select>
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
                <option>Best Rated</option>
              </select>
            </div>

            <div className="shop-products">
              {shopProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>

            <div className="pagination">
              <span className="active">1</span>
              <a href="#">2</a>
              <a href="#">3</a>
              <a href="#">4</a>
              <a href="#">→</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
