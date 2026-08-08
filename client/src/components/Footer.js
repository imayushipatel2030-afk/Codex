import "./Footer.css";
import { FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column">
          <h3>Company</h3>
          <a href="/">About Us</a>
          <a href="/">Contact Us</a>
          <a href="/">Career</a>
        </div>

        <div className="footer-column">
          <h3>Products</h3>
          <a href="/">Web Development</a>
          <a href="/">Mobile Apps</a>
          <a href="/">UI/UX Design</a>
        </div>

        <div className="footer-column">
          <h3>Connect With Us</h3>

          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Services</h3>
          <a href="/">Backend Development</a>
          <a href="/">SEO Optimization</a>
          <a href="/">E-Commerce Solutions</a>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 CODE-X Technologies. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;