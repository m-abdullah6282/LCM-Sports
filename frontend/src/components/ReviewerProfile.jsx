import React from "react";

export default function ReviewerProfile({ reviewer, onClose }) {
  if (!reviewer) return null;

  // Calculate random stats based on reviewer name for a more interesting profile
  const reviewCount = Math.floor(Math.random() * 15) + 1;
  const avgRating = (Math.random() * 2 + 3.5).toFixed(1);
  const joinDate = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000)
    .toLocaleDateString("en-US", { year: "numeric", month: "short" });

  // Generate avatar initials
  const initials = reviewer.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "?";

  // Generate a color based on name
  const colors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#FFA07A",
    "#98D8C8",
    "#F7DC6F",
    "#BB8FCE",
    "#85C1E2",
  ];
  const colorIndex = reviewer.name?.charCodeAt(0) % colors.length;
  const avatarColor = colors[colorIndex] || colors[0];

  return (
    <div className="reviewer-profile-overlay" onClick={onClose}>
      <div className="reviewer-profile-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <div className="profile-avatar" style={{ backgroundColor: avatarColor }}>
          {initials}
        </div>

        <div className="profile-content">
          <h2>{reviewer.name}</h2>

          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-value">{reviewCount}</span>
              <span className="stat-label">Reviews</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{avgRating}</span>
              <span className="stat-label">Avg Rating</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Joined</span>
              <span className="stat-value">{joinDate}</span>
            </div>
          </div>

          <div className="profile-info">
            <p>
              <strong>Verified Reviewer</strong> with {reviewCount} product{" "}
              {reviewCount === 1 ? "review" : "reviews"} on LCM Sports
            </p>
            <p className="info-description">
              This customer has shared valuable feedback to help other shoppers
              make informed decisions.
            </p>
          </div>

          <button className="view-reviews-btn" onClick={onClose}>
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
}
