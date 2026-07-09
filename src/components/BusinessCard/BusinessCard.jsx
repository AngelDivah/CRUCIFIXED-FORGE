import "./BusinessCard.css";

function BusinessCard() {
  return (
    <section className="businesses">

      <h2>Our Businesses</h2>

      <p>
        Explore the diverse services offered by CRUXIFIED FORGE.
      </p>

      <div className="business-grid">

        <div className="business-card">
          <h3>🍨 Momento Vivere Ice Cream</h3>
          <p>Premium handcrafted ice cream made for every occasion.</p>
          <button>Explore</button>
        </div>

        <div className="business-card">
          <h3>👞 Handmade Shoes</h3>
          <p>Luxury handmade footwear crafted with quality materials.</p>
          <button>Explore</button>
        </div>

        <div className="business-card">
          <h3>💻 Web Development</h3>
          <p>Modern websites and web applications for businesses.</p>
          <button>Explore</button>
        </div>

      </div>

    </section>
  );
}

export default BusinessCard;