import { useState } from 'react';
import { Link } from 'react-router-dom';

const initialItems = [
  { id: 1, name: 'Ethiopian Yirgacheffe Coffee Beans', variant: '1 lb / Whole Bean', price: 18.99, qty: 2, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&q=80' },
  { id: 2, name: 'Authentic Berbere Spice Blend', variant: '8 oz', price: 12.99, qty: 1, image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200&q=80' },
  { id: 3, name: 'Ethiopian Frankincense Resin', variant: '4 oz', price: 14.99, qty: 1, image: 'https://images.unsplash.com/photo-1609587312208-cea54be969e7?w=200&q=80' },
];

export default function Cart() {
  const [items, setItems] = useState(initialItems);
  const [promo, setPromo] = useState('');

  const updateQty = (id, delta) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, qty: Math.max(1, it.qty + delta) } : it));
  };
  const remove = id => setItems(prev => prev.filter(it => it.id !== id));

  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const shipping = 9.99;
  const tax = +(subtotal * 0.0825).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <strong>Shopping Cart</strong>
          </div>
          <h1>Shopping Cart ({items.length})</h1>
        </div>
      </div>

      <div className="container">
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-image" style={{ backgroundImage: `url('${item.image}')` }}></div>
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p className="variant">{item.variant}</p>
                  <p className="item-price">${item.price.toFixed(2)}</p>
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-selector">
                    <button onClick={() => updateQty(item.id, -1)}>−</button>
                    <input type="number" value={item.qty} readOnly />
                    <button onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                  <p className="item-total">${(item.price * item.qty).toFixed(2)}</p>
                  <button className="remove-btn" onClick={() => remove(item.id)}>✕ Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
            <div className="summary-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>

            <form className="promo-form" onSubmit={e => e.preventDefault()}>
              <input type="text" placeholder="Promo code" value={promo} onChange={e => setPromo(e.target.value)} />
              <button className="btn btn-outline btn-sm" type="submit">Apply</button>
            </form>

            <div className="summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
            <Link to="/checkout" className="btn btn-primary btn-lg" style={{ width: '100%', textAlign: 'center' }}>Proceed to Checkout</Link>
            <Link to="/shop" className="continue-shopping">← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </>
  );
}
