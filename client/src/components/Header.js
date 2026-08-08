import "./Header.css";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Header = () => {
  return (
    <div className="top-header">

      <div className="logo">
        <h1>
          CODE<span>X</span>
        </h1>
        <p>Technologies</p>
      </div>

      <div className="header-contact">

        <div className="contact-item">
          <FaEnvelope className="icon" />
          <span>abcdhe@codex.in</span>
        </div>

        <div className="contact-item">
          <FaPhoneAlt className="icon" />
          <span>23560088816, 93019-00000</span>
        </div>

      </div>

    </div>
  );
};

export default Header;