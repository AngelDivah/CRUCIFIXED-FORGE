import "./WhyChooseUs.css";
import {
  FaAward,
  FaTruck,
  FaLightbulb,
  FaUsers,
  FaRocket,
  FaShieldAlt,
} from "react-icons/fa";

function WhyChooseUs() {
  return (
    <section className="why">

      <span>WHY CHOOSE US</span>

      <h2>
        We Build Businesses
        <br />
        That Stand Out.
      </h2>

      <p>
        At CRUXIFIED FORGE, we combine creativity, quality and innovation
        to deliver products and services people genuinely love.
      </p>

      <div className="why-grid">

        <div className="why-card">
  <FaAward className="why-icon" />

  <h3>Premium Quality</h3>

  <p>
    Every product and service is delivered with excellence.
  </p>
</div>

        <div className="why-card">
  <FaTruck className="why-icon" />

  <h3>Fast Delivery</h3>

  <p>
    Reliable service and timely project completion.
  </p>
</div>

        <div className="why-card">
  <FaLightbulb className="why-icon" />

  <h3>Creative Solutions</h3>

  <p>
    Designs and ideas tailored to your unique needs.
  </p>
</div>

        <div className="why-card">
  <FaUsers className="why-icon" />

  <h3>Customer First</h3>

  <p>
    Your satisfaction is our highest priority.
  </p>
</div>

        <div className="why-card">
  <FaRocket className="why-icon" />

  <h3>Innovation</h3>

  <p>
    Always improving and embracing modern technology.
  </p>
</div>

        <div className="why-card">
  <FaShieldAlt className="why-icon" />

  <h3>Trusted Brand</h3>

  <p>
    Built on consistency, integrity and professionalism.
  </p>
</div>

      </div>

    </section>
  );
}

export default WhyChooseUs;