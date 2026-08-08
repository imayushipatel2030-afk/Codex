import React, { useState } from "react";
import axios from "axios";
import "./ContactPage.css";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/contact",
        formData
      );

      setStatus(response.data.message);

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setStatus("Failed to send message.");
      console.error(error);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you. Send us your requirements or questions,
          and our team will get back to you as soon as possible.
        </p>
      </section>

      {/* Contact Form */}
      <section className="contact-container">
        <div className="contact-info">
          <h2>Get In Touch</h2>

          <p>
            Whether you're looking for software development, web development,
            database solutions, or IT consulting, we're here to help.
          </p>

          <div className="info-box">
            <h4>📧 Email</h4>
            <p>info@codextechnologies.com</p>
          </div>

          <div className="info-box">
            <h4>📞 Phone</h4>
            <p>+91 90005 40010</p>
          </div>

          <div className="info-box">
            <h4>📍 Office</h4>
            <p>Indore, M.P, India</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Send Message</button>

          {status && <p className="status">{status}</p>}
        </form>
      </section>
    </div>
  );
}

export default ContactPage;