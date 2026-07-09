import { useState } from "react";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaPlus,
} from "react-icons/fa";

import "./ContactHub.css";

function ContactHub() {

  const [open, setOpen] = useState(false);

  return (

    <div className="contact-hub">

      {open && (

        <>

          <a
            href="tel:09045709035"
            className="hub-item phone1"
          >
            <FaPhoneAlt />
          </a>

          <a
            href="tel:08057721828"
            className="hub-item phone2"
          >
            <FaPhoneAlt />
          </a>

          <a
            href="mailto:cruxifixedforge@gmail.com"
            className="hub-item email"
          >
            <FaEnvelope />
          </a>

          <a
            href="https://wa.me/2349045709035"
            target="_blank"
            rel="noreferrer"
            className="hub-item whatsapp"
          >
            <FaWhatsapp />
          </a>

        </>

      )}

      <button

        className={`hub-main ${open ? "active" : ""}`}

        onClick={() => setOpen(!open)}

      >

        +

      </button>

    </div>

  );

}

export default ContactHub;