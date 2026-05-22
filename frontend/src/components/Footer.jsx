import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="pilano-footer">
      <div className="container footer-main footer-clean">
        {/* Left Logo + Description */}
        <div className="footer-about">
          <img
            className="footer-logo"
            src="/assets/lcm-logo.png"
            alt="LCM Sports"
          />

          <p>
            LCM Sports is a professional cricket gear store providing quality
            bats, gloves, pads, bags and cricket accessories for players.
          </p>
        </div>

        {/* LCM Sports Links */}
        <div className="footer-contact">
          <h3>LCM Sports</h3>

          <Link to="/contact">Contact Us</Link>
          <Link to="/blogs">Blogs</Link>

          <p>
            <strong>Call Us:</strong> +92 300 1234567
          </p>

          <p>
            <strong>Email:</strong> info@lcmsports.com
          </p>

          <p>
            <strong>Address:</strong> Rawalpindi, Pakistan
          </p>
        </div>

        {/* Services */}
        <div className="footer-services">
          <h3>Services</h3>

          <Link to="/track-your-order">Track Your Order</Link>
          <Link to="/customer-service">Customer Service</Link>
          <Link to="/privacy-policy">Privacy & Policy</Link>
          <Link to="/terms-conditions">Terms & Conditions</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-inner">
          <p>
            Copyright © 2026 <span>LCM SPORTS.</span> All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
