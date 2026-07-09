import "./Testimonials.css";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Business Owner",
    text: "CRUXIFIED FORGE exceeded our expectations. Professional, creative and reliable from start to finish.",
  },
  {
    name: "David Williams",
    role: "Entrepreneur",
    text: "Excellent service and attention to detail. I would definitely recommend them.",
  },
  {
    name: "Grace Michael",
    role: "Brand Manager",
    text: "Working with CRUXIFIED FORGE was smooth and enjoyable. The quality speaks for itself.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">

      <span>TESTIMONIALS</span>

      <h2>What Our Clients Say</h2>

      <div className="testimonial-grid">

        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>

            <p>"{item.text}"</p>

            <h4>{item.name}</h4>

            <small>{item.role}</small>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Testimonials;