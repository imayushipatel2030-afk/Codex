import React from "react";
import "./AboutPage.css";

function AboutPage() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Us</h1>
        <p>
          Delivering innovative software solutions since 2004 with expertise in
          software development, web technologies, and digital transformation.
        </p>
      </section>

      {/* About Company */}
      <section className="about-section">
        <h2>Who We Are</h2>

        <p>
          Code-X Technologies was founded in 2004 by a group of entrepreneurs
          with a strong background in the Software Development Life Cycle
          (SDLC) and diverse functional expertise. With consultants and
          associates across the world, we specialize in software development,
          web development, database management, and technical architecture.
        </p>

        <p>
          Our experienced professionals have worked with reputed multinational
          software companies and possess expertise in a wide range of technical
          and functional domains. Years of practical industry experience enable
          us to confidently deliver projects using state-of-the-art technology.
        </p>

        <p>
          Our development process covers the complete software life cycle—from
          requirement analysis and system design to implementation, testing,
          deployment, client acceptance, and long-term maintenance.
        </p>

        <p>
          We follow industry-recognized methodologies including Structured
          System Analysis and Design (SSAD), Object-Oriented Analysis and
          Design (OOAD), and the Rational Unified Process (RUP), ensuring every
          project is delivered with quality, efficiency, and scalability.
        </p>
      </section>

      {/* Career Section */}
      <section className="about-section career-section">
        <h2>Working Culture @ Code-X Technologies</h2>

        <p>
          At Code-X Technologies, we believe our people are our greatest
          strength. We have built a collaborative working environment where
          every team member feels encouraged to develop their skills, explore
          new ideas, and contribute to meaningful projects.
        </p>

        <p>
          Our diverse team brings together professionals with unique technical
          expertise. Continuous knowledge sharing and brainstorming sessions
          help us deliver innovative solutions while maintaining project
          quality, timelines, and client satisfaction.
        </p>

        <p>
          Every project begins with detailed planning and clearly defined
          development milestones. This structured approach helps us achieve
          quality delivery within client budgets while supporting the
          professional growth of every team member.
        </p>

        <p>
          At Code-X Technologies, company success and employee success go hand
          in hand. We work as partners, continuously learning, growing, and
          delivering value to our clients.
        </p>
      </section>

    </div>
  );
}

export default AboutPage;