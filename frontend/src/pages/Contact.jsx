import React from "react";

export default function Contact() {
  return (
    <section className="contact-page">
      <div className="container">
        <div className="page-heading">
          <span>Contact LCM Sports</span>
          <h1>Get in Touch</h1>
          <p>
            Contact us for cricket gear orders, product information, delivery
            support and customer service.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-info-card">
            <h2>LCM Sports</h2>

            <p>
              LCM Sports is a cricket gear store providing quality bats, gloves,
              pads, balls, bags and protection equipment for players and clubs.
            </p>

            <div className="contact-detail">
              <strong>Phone</strong>
              <span>+92 300 1234567</span>
            </div>

            <div className="contact-detail">
              <strong>Email</strong>
              <span>support@lcmsports.com</span>
            </div>

            <div className="contact-detail">
              <strong>Address</strong>
              <span>Rawalpindi, Pakistan</span>
            </div>

            <div className="contact-detail">
              <strong>Working Hours</strong>
              <span>Monday to Saturday — 9:00 AM to 6:00 PM</span>
            </div>
          </div>

          <form className="contact-form">
            <h2>Send Message</h2>

            <input type="text" placeholder="Your name" />
            <input type="email" placeholder="Your email" />
            <input type="text" placeholder="Subject" />
            <textarea placeholder="Write your message"></textarea>

            <button type="button">Submit Message</button>
          </form>
        </div>

        <div className="contact-mini-row">
          <div className="contact-mini-card">
            <h3>Fast Support</h3>
            <p>Quick response for product and order related questions.</p>
          </div>

          <div className="contact-mini-card">
            <h3>Secure Orders</h3>
            <p>Safe checkout process with simple order confirmation.</p>
          </div>

          <div className="contact-mini-card">
            <h3>Quality Gear</h3>
            <p>Cricket products selected for comfort and performance.</p>
          </div>
        </div>
      </div>
    </section>
  );
}