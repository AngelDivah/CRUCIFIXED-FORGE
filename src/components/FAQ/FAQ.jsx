import { useState } from "react";
import "./FAQ.css";

function FAQ() {
  const faqs = [
    {
      question: "What services does Cruxified Forge offer?",
      answer:
        "Cruxified Forge operates multiple businesses including premium ice cream, handmade footwear, graphic design, website development, logistics, plain T-shirts, egg supply and traditional fashion.",
    },
    {
      question: "How can I place an order?",
      answer:
        "You can place an order by contacting us through WhatsApp, our Contact page or any of our official social media platforms.",
    },
    {
      question: "Do you deliver nationwide?",
      answer:
        "Yes. We deliver across Nigeria depending on the product or service you require.",
    },
    {
      question: "Can I request a custom project?",
      answer:
        "Absolutely. Whether it's branding, websites, footwear or apparel, we accept custom projects tailored to your needs.",
    },
    {
      question: "How long does production take?",
      answer:
        "Production time varies depending on the service. Small projects may take a few days while larger custom projects may require additional time.",
    },
    {
      question: "How do I contact your team?",
      answer:
        "You can reach us through WhatsApp, our Contact page or any of our official communication channels.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq">

      <div className="container">

        <span className="section-tag">
          FAQ
        </span>

        <h2>
          Frequently Asked Questions
        </h2>

        <div className="faq-container">

          {faqs.map((faq, index) => (

            <div
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
              key={index}
            >

              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >

                <span>{faq.question}</span>

                <span className="faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>

              </button>

              <div
                className={`faq-answer ${
                  activeIndex === index ? "show" : ""
                }`}
              >

                <p>{faq.answer}</p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FAQ;