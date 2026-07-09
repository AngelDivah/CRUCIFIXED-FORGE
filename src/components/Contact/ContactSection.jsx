import "./ContactSection.css";

function ContactSection() {
  return (
    <section className="contact-section">

      <div className="contact-info">

        <span>GET IN TOUCH</span>

        <h2>Let's Start a Conversation</h2>

        <p>
          Whether you need our services, want to collaborate,
          or simply have a question, we'd love to hear from you.
        </p>

        <div className="info-item">
          <h4>Email</h4>
          <p>nifemiezeh20@gmail.com</p>
        </div>

        <div className="info-item">
          <h4>Phone</h4>
          <p>+234 XXX XXX XXXX</p>
        </div>

        <div className="info-item">
          <h4>Location</h4>
          <p>Nigeria</p>
        </div>

      </div>

      <form className="contact-form">

        <input
          type="text"
          placeholder="Full Name"
        />

        <input
          type="email"
          placeholder="Email Address"
        />

        <input
          type="text"
          placeholder="Subject"
        />

        <textarea
          placeholder="Your Message"
          rows="6"
        ></textarea>

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  );
}

export default ContactSection;