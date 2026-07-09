import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import Footer from "../components/Footer/Footer";
import PageTransition from "../components/animations/PageTransition";

import businesses from "../data/businesses";
import iceCreamProducts from "../data/iceCreamProducts";

import "./IceCream.css";

function IceCream() {
  const business = businesses.find(
    (item) => item.slug === "icecream"
  );

  return (
    <PageTransition>

      {/* ================= HERO ================= */}

      <section className="ice-hero">

        <img
          src={business.image}
          alt={business.title}
          className="ice-hero-image"
        />

        <div className="ice-overlay"></div>

        <div className="ice-hero-content">

          <span className="ice-tag">
            MOMENTO VIVERE
          </span>

          <h1>
            {business.heroTitle}
          </h1>

          <p>
            {business.description}
          </p>

          <div className="hero-buttons">

            <Button>
              Order Now
            </Button>

            <Link
              to="/contact"
              className="secondary-btn"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </section>

      {/* ================= FLAVOURS ================= */}

      <section className="products-section">

        <div className="section-title">

          <span>OUR FLAVOURS</span>

          <h2>
            Choose Your Favourite
          </h2>

          <p>
            Every scoop is handcrafted using premium
            ingredients for unforgettable taste.
          </p>

        </div>

        <div className="products-grid">

          {iceCreamProducts.map((product) => (

            <div
              className="product-card"
              key={product.id}
            >

              <img
                src={business.image}
                alt={product.name}
              />

              <div className="product-content">

                <span className="category">
                  {product.category}
                </span>

                <h3>
                  {product.name}
                </h3>

                <p>
                  {product.description}
                </p>

                <h4>
                  {product.price}
                </h4>

                <button className="order-btn">
                  Order Now
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="services">

        <div className="section-title">

          <span>WHAT WE OFFER</span>

          <h2>
            More Than Just Ice Cream
          </h2>

        </div>

        <div className="service-grid">

          <div className="service-card">
            🍦
            <h3>Single Scoop</h3>
            <p>Perfect for one person.</p>
          </div>

          <div className="service-card">
            🍨
            <h3>Family Pack</h3>
            <p>Share happiness together.</p>
          </div>

          <div className="service-card">
            🥤
            <h3>Milkshakes</h3>
            <p>Rich creamy milkshakes.</p>
          </div>

          <div className="service-card">
            🎉
            <h3>Event Catering</h3>
            <p>Birthdays, weddings and parties.</p>
          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="why-ice">

        <div className="section-title">

          <span>WHY CHOOSE US</span>

          <h2>
            Crafted For Every Sweet Moment
          </h2>

        </div>

        <div className="why-grid">

          <div>
            ✅ Premium Ingredients
          </div>

          <div>
            ✅ Fresh Every Day
          </div>

          <div>
            ✅ Fast Delivery
          </div>

          <div>
            ✅ Affordable Luxury
          </div>

          <div>
            ✅ Hygienically Produced
          </div>

          <div>
            ✅ Bulk Orders Available
          </div>

        </div>

      </section>

      {/* ================= CALL TO ACTION ================= */}

      <section className="ice-cta">

        <h2>
          Ready For Your Next Scoop?
        </h2>

        <p>
          Order premium handcrafted ice cream
          today and make every moment sweeter.
        </p>

        <Button>
          Place an Order
        </Button>

      </section>

      <Footer />

    </PageTransition>
  );
}

export default IceCream;