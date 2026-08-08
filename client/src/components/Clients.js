import React from "react";
import "./Clients.css";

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

function Clients() {
  return (
    <section className="clients">
      <div className="clients-container">
        <h2>Our Clients</h2>
        <p>
          We are proud to work with businesses from different industries and
          build long-term relationships through quality technology solutions.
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
  );
}

export default Clients;