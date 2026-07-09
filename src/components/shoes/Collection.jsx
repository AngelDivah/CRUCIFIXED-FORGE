import SectionTitle from "../common/SectionTitle";
function Collection() {
  return (
    <section className="collection">

     <SectionTitle
  tag="Our Collection"
  title="Luxury Footwear Crafted For Every Occasion"
  description="Explore handcrafted footwear designed for style, comfort, and timeless elegance."
/>
      <div className="collection-grid">

        <div className="shoe-card">
          <h3>Classic Loafers</h3>
          <p>Elegant everyday luxury.</p>
          <button>Explore</button>
        </div>

        <div className="shoe-card">
          <h3>Oxford Collection</h3>
          <p>Perfect for business and formal events.</p>
          <button>Explore</button>
        </div>

        <div className="shoe-card">
          <h3>Traditional Footwear</h3>
          <p>Designed to complement native attire.</p>
          <button>Explore</button>
        </div>

      </div>

    </section>
  );
}

export default Collection;