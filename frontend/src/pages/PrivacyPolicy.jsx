import React from "react";

export default function PrivacyPolicy() {
  return (
    <section className="info-page">
      <div className="container">
        <div className="info-card">
          <span>LCM Sports</span>
          <h1>Privacy & Policy</h1>

          <p>
            LCM Sports respects customer privacy. Any information provided
            during checkout or contact form submission is used only for order
            processing, delivery, and customer support.
          </p>

          <div className="policy-list">
            <div>
              <h3>Information We Collect</h3>
              <p>
                We may collect customer name, phone number, email address,
                shipping address, and order details.
              </p>
            </div>

            <div>
              <h3>How We Use Information</h3>
              <p>
                Customer information is used for confirming orders, shipping
                products, and responding to support requests.
              </p>
            </div>

            <div>
              <h3>Data Protection</h3>
              <p>
                We do not sell customer information. Order details are kept only
                for store management and customer service.
              </p>
            </div>

            <div>
              <h3>Contact</h3>
              <p>
                For privacy related questions, contact us at
                info@lcmsports.com.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}