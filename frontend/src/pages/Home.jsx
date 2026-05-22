import React from "react";
import { Link } from "react-router-dom";
import {
  products,
  heroSlides,
  services,
  reviews,
} from "../data/uiData";
import ProductGrid from "../components/ProductGrid";

export default function Home() {
  const featured = products.slice(0, 12);
  const trending = products.slice(12, 17);
  const review = reviews[0];
  const hero = heroSlides[0];

  return (
    <>
      {/* Hero Banner */}
      <section
        className="pilano-hero"
        style={{ backgroundImage: `url(${hero.image})` }}
      >
        <div className="hero-content">
          <h1>
            FULL
            <br />
            PROTECTION.
            <br />
            FULL POWER.
          </h1>

          <Link to="/products" className="view-product-btn">
            VIEW PRODUCT
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="pilano-section">
        <div className="container">
          <div className="center-heading">
            <h2>Featured Products</h2>
            <p>Browse The Collection of Top Products</p>
          </div>

          <ProductGrid products={featured} />
        </div>
      </section>

      {/* Services */}
      <section className="pilano-section">
        <div className="container services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Middle Banner */}
      <section
        className="middle-banner"
        style={{ backgroundImage: "url('/assets/Muhammad Amir.png')" }}
      >
        <div>
          <h2>
            JUST SWITCH &<br />
            ROCK
          </h2>
          <p>unwind your true strength</p>

          <Link to="/products" className="orange-btn">
            SHOP NOW
          </Link>
        </div>
      </section>

      {/* Trending Products */}
      {trending.length > 0 && (
        <section className="pilano-section">
          <div className="container">
            <div className="center-heading">
              <h2>Trending Products</h2>
              <p>Top cricket products for every player</p>
            </div>

            <ProductGrid products={trending} />
          </div>
        </section>
      )}

      {/* Client Review */}
      <section className="review-section">
        <div className="container">
          <div className="center-heading">
            <h2>Client Review</h2>
            <p>What say client about us</p>
          </div>

          <div className="review-card">
            <span className="quote left">“</span>
            <p>{review.text}</p>
            <h3>{review.name}</h3>
            <div className="review-stars">★★★★★</div>
            <span className="quote right">”</span>
          </div>
        </div>
      </section>
    </>
  );
}