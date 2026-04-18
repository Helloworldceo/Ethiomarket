export default function Newsletter() {
  return (
    <section className="newsletter-banner">
      <div className="container">
        <h2>Join the EthioMarket Family</h2>
        <p>Get 10% off your first order + stories from Ethiopia</p>
        <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
          <input type="email" placeholder="Your email address" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  );
}
