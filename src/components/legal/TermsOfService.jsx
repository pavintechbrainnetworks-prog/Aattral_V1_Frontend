import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/attrallogo1.png";
import "./LegalPages.css";

export default function TermsOfService() {
  return (
    <div className="legal-page-wrapper">
      <header className="legal-header">
        <Link to="/home" className="legal-brand">
          <img src={logo} alt="Aattral AI" />
          <span>Aattral AI</span>
        </Link>
        <nav className="legal-nav">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms" className="active">Terms of Service</Link>
          <Link to="/data-deletion">Data Deletion</Link>
          <Link to="/sign-in">Sign In</Link>
        </nav>
      </header>

      <main className="legal-main">
        <article className="legal-card">
          <h1>Terms of Service</h1>
          <p className="legal-updated">Last updated: December 7, 2026</p>

          <p>
            By accessing or using <strong>Aattral AI</strong>, you agree to be bound by these Terms
            of Service. If you do not agree, please do not use the service.
          </p>

          <h2>1. Eligibility &amp; Accounts</h2>
          <ul>
            <li>You must provide accurate information when creating an account or signing in via Google or Facebook.</li>
            <li>You are responsible for maintaining the confidentiality of your account and all activity under it.</li>
          </ul>

          <h2>2. Acceptable Use</h2>
          <p>You agree not to use Aattral AI to:</p>
          <ul>
            <li>Violate any applicable laws or regulations.</li>
            <li>Attempt to bypass security controls, rate limits, or access other users&apos; data.</li>
            <li>Generate or distribute harmful, abusive, or unlawful content.</li>
          </ul>

          <h2>3. AI-Generated Content Disclaimer</h2>
          <p>
            Aattral AI uses automated language models and web search to generate responses. While we
            strive for accuracy, AI outputs may occasionally contain errors or outdated information
            and should not be relied upon as professional legal, medical, or financial advice.
          </p>

          <h2>4. Termination</h2>
          <p>
            We reserve the right to suspend or terminate accounts that violate these Terms or abuse
            the service. You may stop using Aattral AI or request account deletion at any time via{" "}
            <Link to="/data-deletion">Data Deletion</Link>.
          </p>

          <h2>5. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. Continued use of Aattral AI after updates
            constitutes acceptance of the revised Terms.
          </p>

          <div className="legal-highlight">
            <strong>Contact Us:</strong> Questions about these Terms can be sent to{" "}
            <a href="mailto:techbrainnetworks2026@gmail.com">techbrainnetworks2026@gmail.com</a>.
          </div>
        </article>
      </main>

      <footer className="legal-footer">
        Powered by Techbrain Networks · Aattral AI
      </footer>
    </div>
  );
}
