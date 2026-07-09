import "./FloatingContact.css";

import {
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function FloatingContact() {
  return (
    <div className="floating-contact">

      <a
        href="tel:09045709035"
        title="Call 09045709035"
      >
        <FaPhoneAlt />
      </a>

      <a
        href="tel:08057721828"
        title="Call 08057721828"
      >
        <FaPhoneAlt />
      </a>

      <a
        href="mailto:cruxifixedforge@gmail.com"
        title="Send Email"
      >
        <FaEnvelope />
      </a>

    </div>
  );
}

export default FloatingContact;