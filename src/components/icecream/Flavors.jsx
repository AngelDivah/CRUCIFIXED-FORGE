import icecream from "../../assets/images/icecream.png";

function Flavors() {
  return (
    <section className="flavors">

      <h2>Our Signature Flavors</h2>

      <div className="flavor-grid">

        <div className="flavor-card">
          <img src={icecream} alt="Chocolate Bliss" />

          <div className="flavor-content">
            <h3>Chocolate Bliss</h3>

            <p>
              Rich chocolate with premium cocoa.
            </p>

            <button>Order Now</button>
          </div>
        </div>

        <div className="flavor-card">
          <img src={icecream} alt="Cookies & Cream" />

          <div className="flavor-content">
            <h3>Cookies & Cream</h3>

            <p>
              Creamy vanilla loaded with cookie chunks.
            </p>

            <button>Order Now</button>
          </div>
        </div>

        <div className="flavor-card">
          <img src={icecream} alt="Strawberry Delight" />

          <div className="flavor-content">
            <h3>Strawberry Delight</h3>

            <p>
              Fresh strawberry goodness in every scoop.
            </p>

            <button>Order Now</button>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Flavors;