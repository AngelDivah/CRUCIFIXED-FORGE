import "./CTA.css";
import Button from "../common/Button";
import { useNavigate } from "react-router-dom";

function CTA() {
  const navigate = useNavigate();

  return (
    <section className="cta">

      <h2>Ready to Work With Us?</h2>

      <p>
        Let's bring your ideas to life with quality,
        creativity and professionalism.
      </p>

      <Button onClick={() => navigate("/contact")}>
        Get a Quote
      </Button>

    </section>
  );
}

export default CTA;