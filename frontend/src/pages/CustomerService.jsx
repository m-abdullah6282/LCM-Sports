import React from "react";

export default function CustomerService() {
  return (
    <section className="info-page">
      <div className="container">
        <div className="info-card">
          <span>LCM Sports Support</span>
          <h1>Customer Service</h1>

          <p>
            At LCM Sports, we provide customer support for cricket gear orders,
            product information, delivery updates, returns, and general
            questions.
          </p>

          <div className="info-grid">
            <div>
              <h3>Order Help</h3>
              <p>
                Contact us if you need help with your order, product selection,
                delivery status, or payment confirmation.
              </p>
            </div>

            <div>
              <h3>Product Support</h3>
              <p>
                We guide customers about cricket bats, gloves, pads, balls, kit
                bags, and protection gear.
              </p>
            </div>

            <div>
              <h3>Support Time</h3>
              <p>
                Our support team is available Monday to Saturday from 9:00 AM to
                6:00 PM.
              </p>
            </div>
          </div>

          <div className="info-contact-box">
            <strong>Phone:</strong> +92 300 1234567 <br />
            <strong>Email:</strong> info@lcmsports.com
          </div>
        </div>
      </div>
    </section>
  );
}