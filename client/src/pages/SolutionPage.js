import "./SolutionPage.css";

function Solution() {
  return (
    <div className="solution-container">
      {/* Sidebar */}
      <div className="solution-sidebar">
        <h3>DOMAINS</h3>
        <ul>
          <li>ERP Solutions</li>
          <li>Health Care Solutions</li>
          <li>E-Learning Solutions</li>
          <li>E-Commerce Solutions</li>
          <li>Supply Chain</li>
          <li>Mobile Solutions</li>
        </ul>

        <h3 className="tech-heading">TECHNOLOGIES</h3>
      </div>

      {/* Main Content */}
      <div className="solution-content">
        <h1>Solutions</h1>

        <section>
          <h2>ERP Solutions</h2>
          <h4>
            ERP experience, dashboards, intelligent decision-making systems, and
            cost-effective business solutions.
          </h4>
          <p>
            We provide complete ERP solutions that help organizations manage
            inventory, finance, customer relationships, and supply chain
            operations efficiently.
          </p>
        </section>

        <section>
          <h2>Health Care Solutions</h2>
          <h4>Reliable healthcare software for better patient management.</h4>
          <p>
            Our healthcare solutions simplify patient records, billing,
            appointments, and medical data management while ensuring security
            and compliance.
          </p>
        </section>

        <section>
          <h2>E-Learning Solutions</h2>
          <h4>Modern online learning and collaboration platforms.</h4>
          <p>
            We build interactive e-learning portals with virtual classrooms,
            online examinations, content sharing, and multimedia support for
            students and professionals.
          </p>
        </section>

        <section>
          <h2>E-Commerce Solutions</h2>
          <h4>Complete online shopping and business solutions.</h4>
          <p>
            Our e-commerce solutions include secure payment gateways, shopping
            carts, inventory management, and responsive online stores for every
            business size.
          </p>
        </section>

        <section>
          <h2>Supply Chain</h2>
          <h4>Improve productivity with smart supply chain management.</h4>
          <p>
            We help organizations optimize planning, inventory, logistics, and
            reporting through efficient supply chain management systems.
          </p>
        </section>

        <section>
          <h2>Mobile Solutions</h2>
          <h4>Connecting businesses through mobile technology.</h4>
          <p>
            Our mobile applications enable businesses to access important data,
            improve communication, and provide better customer experiences on
            smartphones and tablets.
          </p>
        </section>
      </div>
    </div>
  );
}

export default Solution;