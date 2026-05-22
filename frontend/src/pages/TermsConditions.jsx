import React from "react";

export default function TermsConditions() {
  return (
    <section className="info-page">
      <div className="container">
        <div className="info-card">
          <span>LCM Sports</span>
          <h1>Terms & Conditions</h1>

          <p>
            By using LCM Sports, customers agree to follow our store policies
            related to orders, payments, delivery, returns, and product usage.
          </p>

          <div className="policy-list">
            <div>
              <h3>Orders</h3>
              <p>
                Orders should contain correct customer details, shipping
                address, and contact number.
              </p>
            </div>

            <div>
              <h3>Payments</h3>
              <p>
                Payment methods may include cash on delivery, simulated card
                payment, bank transfer, or mobile wallet options.
              </p>
            </div>

            <div>
              <h3>Returns</h3>
              <p>
                Products may be returned only if they are unused, damaged during
                delivery, or incorrect according to the order.
              </p>
            </div>

            <div>
              <h3>Product Availability</h3>
              <p>
                Stock availability may change. If a product is unavailable, the
                customer will be informed before order confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}