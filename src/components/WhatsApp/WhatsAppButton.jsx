import "./WhatsAppButton.css";

function WhatsAppButton() {
  const phone = "2349045709035"; // Replace with your WhatsApp number

  return (
    <a
      href={`https://wa.me/${phone}`}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="whatsapp-icon">
        💬
      </span>

      <span className="whatsapp-text">
        Chat With Us
      </span>
    </a>
  );
}

export default WhatsAppButton;