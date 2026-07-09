import { Link } from "react-router-dom";
import "./Services.css";

import icecream from "../assets/images/icecream.jpg";

const services = [
  {
    title: "Momento Vivere Ice Cream",
    image: icecream,
    link: "/icecream",
  },
  {
    title: "Handmade Shoes",
    image: icecream,
    link: "/shoes",
  },
  {
    title: "Graphic Design",
    image: icecream,
    link: "/graphics",
  },
  {
    title: "Website Development",
    image: icecream,
    link: "/webdevelopment",
  },
  {
    title: "Plain T-Shirts",
    image: icecream,
    link: "/tshirts",
  },
  {
    title: "Traditional Wears",
    image: icecream,
    link: "/traditionalwear",
  },
  {
    title: "Egg Supply",
    image: icecream,
    link: "/eggsupply",
  },
  {
    title: "Logistics",
    image: icecream,
    link: "/logistics",
  },
];

function Services() {
  return (
    <section className="services">
      <h2>Our Businesses</h2>
      <p>
        Explore the different brands and services under CRUXIFIED FORGE.
      </p>

      <div className="service-grid">
        {services.map((service, index) => (
          <Link
            to={service.link}
            className="service-card"
            key={index}
          >
            <img src={service.image} alt={service.title} />
            <h3>{service.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Services;