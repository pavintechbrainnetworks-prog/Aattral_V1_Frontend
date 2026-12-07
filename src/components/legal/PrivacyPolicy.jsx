import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/attrallogo1.png";
import "./LegalPages.css";

export default function PrivacyPolicy() {
  return (
    <div className="legal-page-wrapper">
      <header className="legal-header">
        <Link to="/home" className="legal-brand">
          <img src={logo} alt="Aattral AI" />
          <span>Aattral AI</span>
        </Link>
        <nav className="legal-nav">
          <Link to="/privacy-policy" className="active">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/data-deletion">Data Deletion</Link>
          <Link to="/sign-in">Sign In</Link>
        </nav>
      </header>

      <main className="legal-main">
        <article className="legal-card">
          <h1>Privacy Policy</h1>
          <p className="legal-updated">Last updated: December 7, 2026</p>

          <p>
            Welcome to <strong>Aattral AI</strong> (operated by Techbrain Networks). This Privacy
            Policy explains how we collect, use, store, and protect your personal information when
            you use our website, AI chat assistant, and authentication services.
          </p>

          <h2>1. Information We Collect</h2>
          <ul>
            <li>
              <strong>Account Information:</strong> Name, email address, phone number (optional for
              social login), and encrypted password (for email/password accounts).
            </li>
            <li>
              <strong>Social Login Data (Google &amp; Facebook):</strong> When you choose to sign in
              with Google or Facebook, we receive your provider ID, name, verified email address (if
              available), and profile picture URL.
            </li>
            <li>
              <strong>Chat &amp; Usage Data:</strong> Prompts, conversations, and uploaded files you
              submit to Aattral AI so we can generate responses and maintain your chat history.
            </li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>Authenticate your account and maintain secure login sessions via JWT and HttpOnly cookies.</li>
            <li>Provide, personalize, and improve Aattral AI responses and conversation history.</li>
            <li>Send account-related notifications such as password reset OTPs.</li>
            <li>Protect the platform from abuse, fraud, and unauthorized access.</li>
          </ul>

          <h2>3. Data Sharing &amp; Third-Party Services</h2>
          <p>
            We do not sell your personal data. We only share data with trusted infrastructure and AI
            providers strictly required to operate Aattral AI (such as MongoDB Atlas for storage,
            Google Gemini API for AI responses, and Google/Facebook OAuth for authentication).
          </p>

          <h2>4. Data Security &amp; Retention</h2>
          <p>
            Passwords are hashed with bcrypt, API traffic is encrypted over HTTPS, and session tokens
            are stored using HttpOnly cookies. We retain your account and chat history until you
            request deletion.
          </p>

          <h2>5. Your Rights &amp; Data Deletion</h2>
          <p>
            You may view or update your profile details at any time inside Aattral AI, or request
            permanent deletion of your account and data by following our{" "}
            <Link to="/data-deletion">Data Deletion instructions</Link>.
          </p>

          <div className="legal-highlight">
            <strong>Contact Us:</strong> For privacy questions, email{" "}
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
