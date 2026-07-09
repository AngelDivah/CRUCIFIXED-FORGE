import "./About.css";
import heroImage from "../../assets/images/icecream/icecream.png";
function About() {
  return (
    <section className="about">
      <div className="about-image">
        <img src={heroImage} alt="About CRUXIFIED FORGE" />
      </div>

      <div className="about-content">
        <span>ABOUT US</span>

        <h2>
          Building Brands.
          <br />
          Creating Excellence.
        </h2>

        <p>
          CRUXIFIED FORGE is a multi-business company committed to delivering
          quality products and professional services across different
          industries. From premium ice cream and handmade footwear to web
          development, logistics, fashion and creative design, we build brands
          that people trust.
        </p>

        <ul>
          <li>✔ Premium Quality</li>
          <li>✔ Customer Satisfaction</li>
          <li>✔ Innovation & Creativity</li>
          <li>✔ Reliable Delivery</li>
        </ul>

        <button>Learn More</button>
      </div>
    </section>
  );
}

export default About;