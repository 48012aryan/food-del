import React from 'react';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-container">
      <div className="privacy-header">
        <h1>Privacy Policy</h1>
        <p>The Espresso Cafe | Effective: September 1, 2025</p>
      </div>

      <div className="privacy-content">
        <section>
          <h2>What We Collect</h2>
          <ul>
            <li>Your name, email, and phone for loyalty rewards</li>
            <li>Order details (no credit card info stored)</li>
            <li>Basic website usage data</li>
          </ul>
        </section>

        <section>
          <h2>How We Use It</h2>
          <p>We use your info to process orders, improve our service, and send you special offers (only if you want them). We don't share your data with others.</p>
        </section>

        <section>
          <h2>Your Rights</h2>
          <ul>
            <li>Unsubscribe anytime</li>
            <li>Request your data</li>
            <li>Correct wrong info</li>
          </ul>
        </section>

        <section>
          <h2>Questions?</h2>
          <p>Email us: <strong>privacy@theespressocafe.com</strong></p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;