import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-grid">

        <div>
          <h2>CRUXIFIED FORGE</h2>

          <p>
            One Company.
            <br />
            Endless Possibilities.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3>Businesses</h3>

          <ul>
            <li><Link to="/icecream">Ice Cream</Link></li>
            <li><Link to="/shoes">Shoes</Link></li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>

          <p>Email</p>
          <p>nifemiezeh20@gmail.com</p>

          <p style={{marginTop:"20px"}}>Location</p>
          <p>Nigeria</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 CRUXIFIED FORGE. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;