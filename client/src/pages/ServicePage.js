import "./ServicePage.css";

function Services() {
  return (
    <section className="services-page">
      <div className="services-container">

        {/* Left Sidebar */}
        <aside className="services-sidebar">
          <h3>SERVICES</h3>

          <ul>
            <li>Product Solutions</li>
            <li>Web Design</li>
            <li>Offshore Software Development</li>
            <li>Offshore Web Applications</li>
          </ul>
        </aside>

        {/* Right Content */}
        <div className="services-content">

          <h2>Product Solutions</h2>

          <p>
            Code-X Technologies does its best to provide you with Product
            Solutions that will help you stay one step ahead of your competitors
            by continuously improving your IT-based business solutions. We use
            the latest software development platforms, project management
            techniques and software engineering practices to deliver reliable
            business solutions.
          </p>

          <p>
            We offer custom software development, database business
            applications, eCommerce solutions, client-server applications,
            websites, web tools, internet/intranet applications and many other
            software services tailored to your business requirements.
          </p>

          <h2>Web Design</h2>

          <p>
            Along with software application development and eCommerce systems,
            Code-X Technologies also provides professional website designing
            services. Every website is designed to be attractive, user-friendly
            and effective for its target audience.
          </p>

          <p>
            Before starting any design project, we carefully study your
            customers, business goals and industry so that your website creates
            the best first impression and delivers excellent user experience.
          </p>

          <h2>Offshore Software Development</h2>

          <p>
            We develop customized software solutions according to our client's
            business requirements, budget and timelines. Our experienced
            developers build secure, scalable and high-performance software
            using modern technologies.
          </p>

          <p>
            Every project passes through proper planning, development, testing,
            deployment and maintenance to ensure quality and customer
            satisfaction.
          </p>

          <h3>Solutions We Provide</h3>

          <ul className="service-list">
            <li>Client / Server Applications</li>
            <li>Distributed Systems</li>
            <li>Component Based Development</li>
            <li>Cross Platform Development</li>
            <li>Enterprise Applications</li>
            <li>Embedded Systems</li>
            <li>Wireless Development</li>
            <li>RFID & EPC Development</li>
            <li>E-Business Applications</li>
            <li>.NET & Java Based Applications</li>
          </ul>

          <h2>Offshore Web Applications</h2>

          <p>
            We design and develop modern websites, portals and web applications
            that help businesses communicate effectively with customers,
            suppliers and business partners. Our web applications are secure,
            responsive and easy to use.
          </p>

          <p>
            We focus on scalable web solutions that improve business efficiency
            while providing an outstanding user experience.
          </p>

          <h3>Web Application Solutions</h3>

          <ul className="service-list">
            <li>AJAX Based Applications</li>
            <li>Content Management Systems</li>
            <li>Web 2.0 & Community Applications</li>
            <li>Database Driven Applications</li>
            <li>E-Commerce Applications</li>
            <li>Enterprise Applications</li>
            <li>Rich Internet Applications</li>
          </ul>

        </div>
      </div>
    </section>
  );
}

export default Services;