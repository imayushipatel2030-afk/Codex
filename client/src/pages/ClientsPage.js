import React from "react";
import "./ClientsPage.css";

import tasalli from "../assets/tasalli.png";
import mabfm from "../assets/mabfm.png";
import itrc from "../assets/itrc.png";
import janta from "../assets/janta.png";
import anmol from "../assets/anmol.png";
import apollo from "../assets/apollo.png";
import shrimantri from "../assets/shrimantri.png";
import carsquare from "../assets/carsquare.png";

const clients = [
  { id: 1, logo: tasalli, name: "Tasalli" },
  { id: 2, logo: mabfm, name: "MABFM" },
  { id: 3, logo: itrc, name: "ITRC" },
  { id: 4, logo: janta, name: "Janta" },
  { id: 5, logo: anmol, name: "Anmol" },
  { id: 6, logo: apollo, name: "Apollo" },
  { id: 7, logo: shrimantri, name: "Shrimantri" },
  { id: 8, logo: carsquare, name: "Car Square" },
];

function ClientsPage() {
  return (
    <div className="clients-page">

      {/* Page Heading */}
      <section className="clients-header">
        <div className="clients-header-content">
          <h1>Our Clients</h1>
          <p>Clients</p>
        </div>
      </section>

      {/* Clients Section */}
      <section className="clients-section">
        <div className="clients-container">

          <h2>Trusted by Our Clients</h2>

          <p className="clients-description">
            At Codex Technology, we take pride in building long-term
            relationships with organizations from different industries.
            Our commitment to quality, innovation, and customer satisfaction
            has earned the trust of many valued clients.
          </p>

          <div className="clients-grid">
            {clients.map((client) => (
              <div className="client-card" key={client.id}>
                <img src={client.logo} alt={client.name} />
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}

export default ClientsPage;