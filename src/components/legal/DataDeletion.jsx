import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/attrallogo1.png";
import "./LegalPages.css";

export default function DataDeletion() {
  return (
    <div className="legal-page-wrapper">
      <header className="legal-header">
        <Link to="/home" className="legal-brand">
          <img src={logo} alt="Aattral AI" />
          <span>Aattral AI</span>
        </Link>
        <nav className="legal-nav">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/data-deletion" className="active">Data Deletion</Link>
          <Link to="/sign-in">Sign In</Link>
        </nav>
      </header>

      <main className="legal-main">
        <article className="legal-card">
          <h1>User Data Deletion Instructions</h1>
          <p className="legal-updated">Last updated: December 7, 2026</p>

          <p>
            <strong>Aattral AI</strong> respects your privacy and provides a straightforward process
            to remove your personal data, including data associated with Google or Facebook Login.
          </p>

          <h2>How to Request Deletion of Your Aattral AI Data</h2>
          <ol>
            <li>
              Send an email to{" "}
              <a href="mailto:techbrainnetworks2026@gmail.com?subject=Aattral%20AI%20Data%20Deletion%20Request">
                techbrainnetworks2026@gmail.com
              </a>{" "}
              with the subject line <strong>&ldquo;Aattral AI Data Deletion Request&rdquo;</strong>.
            </li>
            <li>
              Include the email address or name associated with your Aattral AI account (or the
              Facebook/Google account you used to sign in).
            </li>
            <li>
              We will verify your request and permanently delete your user profile, OAuth provider
              identifiers, and saved chat conversations within <strong>7 business days</strong>.
            </li>
          </ol>

          <h2>Removing Aattral AI from Your Facebook Account</h2>
          <p>If you signed in using Facebook, you can also revoke app permissions directly:</p>
          <ol>
            <li>Go to your Facebook <strong>Settings &amp; Privacy → Settings</strong>.</li>
            <li>Open <strong>Apps and Websites</strong>.</li>
            <li>Find <strong>Aattral AI</strong> and click <strong>Remove</strong>.</li>
          </ol>

          <div className="legal-highlight">
            For more information on how we handle your data, please review our{" "}
            <Link to="/privacy-policy">Privacy Policy</Link>.
          </div>
        </article>
      </main>

      <footer className="legal-footer">
        Powered by Techbrain Networks · Aattral AI
      </footer>
    </div>
  );
}
