import React from "react";
import { Link } from "react-router-dom";

export default function Blogs() {
  const blogs = [
    {
      title: "How to Choose the Best Cricket Bat",
      date: "20 May 2026",
      text: "A good cricket bat should have strong willow quality, balanced pickup, comfortable handle grip, and a shape suitable for your playing style.",
    },
    {
      title: "Why Protection Gear Is Important",
      date: "18 May 2026",
      text: "Pads, gloves, helmets, and guards protect players from hard ball impact. Quality protection gear improves confidence while batting.",
    },
    {
      title: "Complete Cricket Kit Essentials",
      date: "15 May 2026",
      text: "A complete cricket kit usually includes a bat, balls, batting gloves, pads, helmet, kit bag, shoes, and training accessories.",
    },
    {
      title: "Leather Ball vs Tape Ball Cricket",
      date: "12 May 2026",
      text: "Leather ball cricket requires stronger protective gear and professional bats, while tape ball cricket is lighter and more suitable for casual play.",
    },
  ];

  return (
    <section className="blog-page">
      <div className="container">
        <div className="page-heading">
          <span>LCM Sports Blog</span>
          <h1>Cricket Gear Guides & Tips</h1>
          <p>
            Learn about cricket bats, gloves, pads, kit bags and protection gear
            before buying your next product.
          </p>
        </div>

        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <article className="blog-card" key={index}>
              <div className="blog-number">0{index + 1}</div>

              <div className="blog-content">
                <p className="blog-date">{blog.date}</p>
                <h2>{blog.title}</h2>
                <p>{blog.text}</p>

                <Link to="/products" className="blog-btn">
                  View Products
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}