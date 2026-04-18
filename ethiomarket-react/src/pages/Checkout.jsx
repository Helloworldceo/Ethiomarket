import { useState } from 'react';
import { Link } from 'react-router-dom';

const orderItems = [
  { name: 'Ethiopian Yirgacheffe Coffee Beans', qty: 2, price: 37.98, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=100&q=80' },
  { name: 'Authentic Berbere Spice Blend', qty: 1, price: 12.99, image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=100&q=80' },
  { name: 'Ethiopian Frankincense Resin', qty: 1, price: 14.99, image: 'https://images.unsplash.com/photo-1609587312208-cea54be969e7?w=100&q=80' },
];

export default function Checkout() {
  const [delivery, setDelivery] = useState('standard');
  const [payment, setPayment] = useState('card');

  const subtotal = 65.96;
  const shipping = delivery === 'express' ? 19.99 : 9.99;
  const tax = +(subtotal * 0.0825).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <Link to="/cart">Cart</Link> <span>/</span> <strong>Checkout</strong>
          </div>
          <h1>Checkout</h1>
        </div>
      </div>

      <div className="container">
        <div className="checkout-layout">
          <div className="checkout-form">
            <section className="checkout-section">
              <h3>Contact Information</h3>
              <div className="form-row">
                <div className="form-group"><label>Email Address</label><input type="email" placeholder="you@example.com" /></div>
                <div className="form-group"><label>Phone Number</label><input type="tel" placeholder="+1 (555) 000-0000" /></div>
              </div>
            </section>

            <section className="checkout-section">
              <h3>Shipping Address</h3>
              <div className="form-row">
                <div className="form-group"><label>First Name</label><input type="text" placeholder="First name" /></div>
                <div className="form-group"><label>Last Name</label><input type="text" placeholder="Last name" /></div>
              </div>
              <div className="form-group"><label>Street Address</label><input type="text" placeholder="123 Main St" /></div>
              <div className="form-group"><label>Apt / Suite (optional)</label><input type="text" placeholder="Apt 4B" /></div>
              <div className="form-row">
                <div className="form-group"><label>City</label><input type="text" placeholder="City" /></div>
                <div className="form-group"><label>State</label><input type="text" placeholder="State" /></div>
                <div className="form-group"><label>ZIP Code</label><input type="text" placeholder="10001" /></div>
              </div>
            </section>

            <section className="checkout-section">
              <h3>Delivery Method</h3>
              <div className="delivery-options">
                <label className={`delivery-option${delivery === 'standard' ? ' selected' : ''}`}>
                  <input type="radio" name="delivery" value="standard" checked={delivery === 'standard'} onChange={() => setDelivery('standard')} />
                  <div><strong>Standard Shipping</strong><br /><span>5-10 business days</span></div>
                  <span className="delivery-price">$9.99</span>
                </label>
                <label className={`delivery-option${delivery === 'express' ? ' selected' : ''}`}>
                  <input type="radio" name="delivery" value="express" checked={delivery === 'express'} onChange={() => setDelivery('express')} />
                  <div><strong>Express Shipping</strong><br /><span>2-4 business days</span></div>
                  <span className="delivery-price">$19.99</span>
                </label>
              </div>
            </section>

            <section className="checkout-section">
              <h3>Payment Method</h3>
              <div className="payment-tabs">
                {['card', 'paypal', 'chapa'].map(p => (
                  <button key={p} className={payment === p ? 'active' : ''} onClick={() => setPayment(p)}>
                    {p === 'card' ? '💳 Card' : p === 'paypal' ? 'PayPal' : 'Chapa'}
                  </button>
                ))}
              </div>
              {payment === 'card' && (
                <div style={{ marginTop: 16 }}>
                  <div className="form-group"><label>Card Number</label><input type="text" placeholder="1234 5678 9012 3456" /></div>
                  <div className="form-row">
                    <div className="form-group"><label>Expiry</label><input type="text" placeholder="MM/YY" /></div>
                    <div className="form-group"><label>CVC</label><input type="text" placeholder="123" /></div>
                  </div>
                  <div className="form-group"><label>Name on Card</label><input type="text" placeholder="Full name" /></div>
                </div>
              )}
              {payment === 'paypal' && <p style={{ marginTop: 16, color: '#666' }}>You will be redirected to PayPal to complete your payment.</p>}
              {payment === 'chapa' && <p style={{ marginTop: 16, color: '#666' }}>You will be redirected to Chapa to complete your payment via Ethiopian banks or telebirr.</p>}
            </section>

            <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 16 }}>Place Order — ${total.toFixed(2)}</button>
          </div>

          <div className="order-summary checkout-summary">
            <h3>Order Summary</h3>
            {orderItems.map((item, i) => (
              <div className="checkout-item" key={i}>
                <div className="checkout-item-thumb" style={{ backgroundImage: `url('${item.image}')` }}></div>
                <div>
                  <p style={{ fontWeight: 600, margin: 0, fontSize: '0.88rem' }}>{item.name}</p>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: '#888' }}>Qty: {item.qty}</p>
                </div>
                <span style={{ fontWeight: 600, marginLeft: 'auto' }}>${item.price.toFixed(2)}</span>
              </div>
            ))}
            <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
            <div className="summary-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </>
  );
}
