import React from "react";
import "./SurveySolutionPage.css";

const SurveySolutionPage = () => {
  return (
    <div className="survey-page">

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Survey Solution</h1>
        <p>
          India’s rapidly growing survey report generation software designed to give you peace of mind.
        </p>
        <p>
          Currently working in 21+ states and 120+ cities across India.
        </p>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About Survey Solution</h2>
        <p>
          Survey Solution is an advanced motor survey report generation software that helps surveyors
          create well-formatted reports, manage Turn Around Time (TAT), schedule submissions, and handle
          daily back-office operations with ease.
        </p>

        <p>
          Developed by <strong>Code-X Technologies</strong>, it is designed to increase productivity,
          reduce manual work, and simplify report creation.
        </p>
      </section>

      {/* PROBLEM SOLVING */}
      <section className="section">
        <h2>Why Survey Solution?</h2>
        <p>
          Are you still struggling with complex formatting, Word files, Excel sheets, and manual report creation?
          Survey Solution eliminates all these problems and gives you a single platform for everything.
        </p>
      </section>

      {/* FEATURES */}
      <section className="section">
        <h2>Key Features</h2>

        <ul>
          <li>PDF & Image reading with auto data extraction</li>
          <li>Built-in album (photo-sheet) creation tool</li>
          <li>Auto backup system for data safety</li>
          <li>Server-based networking (LAN & WiFi support)</li>
          <li>Multi-user environment</li>
          <li>Fast search and report indexing</li>
          <li>Export reports to Word, Excel & PDF</li>
          <li>Auto-complete & spell check support</li>
        </ul>
      </section>

      {/* REPORT TYPES */}
      <section className="section">
        <h2>Reports Generated</h2>

        <h3>Survey Reports</h3>
        <ul>
          <li>Spot Report</li>
          <li>Interim Report</li>
          <li>Final Report</li>
          <li>Addendum / Supplementary Report</li>
          <li>Total Loss Report</li>
          <li>Re-inspection Report</li>
        </ul>

        <h3>Accounting Reports</h3>
        <ul>
          <li>Bill Creation</li>
          <li>Fee Calculation</li>
          <li>Payment Receipt</li>
          <li>Outstanding Bills</li>
        </ul>

        <h3>Office Management</h3>
        <ul>
          <li>Pendency Reports</li>
          <li>Daily Survey Reports</li>
          <li>TAT-based reports</li>
          <li>IRDA formats</li>
        </ul>
      </section>

      {/* BENEFITS */}
      <section className="section">
        <h2>Benefits</h2>
        <ul>
          <li>Improves productivity and efficiency</li>
          <li>Reduces manual report preparation time</li>
          <li>Ensures data accuracy</li>
          <li>Helps maintain TAT (Turn Around Time)</li>
          <li>Easy and fast report generation</li>
          <li>Centralized data management</li>
        </ul>
      </section>

      {/* CLOSING */}
      <section className="section footer-note">
        <h2>One Software – All Solutions</h2>
        <p>
          Survey Solution is a complete package for survey report generation, accounting,
          and office management — built for modern surveyors who need speed, accuracy, and simplicity.
        </p>

        <p>
          Proudly developed by <strong>Code-X Technologies</strong>.
        </p>
      </section>

    </div>
  );
};

export default SurveySolutionPage;