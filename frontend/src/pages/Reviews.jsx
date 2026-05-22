import React, { useState } from "react";
import { products } from "../data/uiData";
import ReviewerProfile from "../components/ReviewerProfile";

export default function Reviews() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      product: "LCM Ultra",
      name: "Ali Khan",
      rating: 5,
      text: "Excellent bat quality and balanced pickup.",
    },
  ]);

  const [form, setForm] = useState({
    product: products[0]?.name || "",
    name: "",
    rating: "5",
    text: "",
  });

  const [selectedReviewer, setSelectedReviewer] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitReview = (e) => {
    e.preventDefault();

    if (!form.name || !form.text) {
      alert("Please enter your name and review.");
      return;
    }

    setReviews([
      {
        id: Date.now(),
        ...form,
      },
      ...reviews,
    ]);

    setForm({
      product: products[0]?.name || "",
      name: "",
      rating: "5",
      text: "",
    });
  };

  return (
    <section className="reviews-page">
      <div className="container">
        <div className="page-heading">
          <span>LCM Sports</span>
          <h1>Product Reviews</h1>
          <p>Customers can review cricket products after purchase.</p>
        </div>

        <div className="review-layout">
          <form className="review-form" onSubmit={submitReview}>
            <h2>Add Product Review</h2>

            <select name="product" value={form.product} onChange={handleChange}>
              {products.map((product) => (
                <option key={product.id}>{product.name}</option>
              ))}
            </select>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
            />

            <select name="rating" value={form.rating} onChange={handleChange}>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>

            <textarea
              name="text"
              value={form.text}
              onChange={handleChange}
              placeholder="Write your review"
            ></textarea>

            <button type="submit">Submit Review</button>
          </form>

          <div className="review-list">
            {reviews.map((review) => (
              <div className="review-item" key={review.id}>
                <h3>{review.product}</h3>
                <p className="review-stars">{"★".repeat(Number(review.rating))}</p>
                <p>{review.text}</p>
                <strong
                  className="reviewer-name-link"
                  onClick={() => setSelectedReviewer(review)}
                >
                  {review.name}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedReviewer && (
        <ReviewerProfile
          reviewer={selectedReviewer}
          onClose={() => setSelectedReviewer(null)}
        />
      )}
    </section>
  );
}
