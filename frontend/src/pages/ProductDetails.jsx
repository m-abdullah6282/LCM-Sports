import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { products } from "../data/uiData";
import { addToCart } from "../features/cartSlice";
import { addToWishlist, removeFromWishlist } from "../features/wishlistSlice";
import ProductGrid from "../components/ProductGrid";
import ReviewerProfile from "../components/ReviewerProfile";

export default function ProductDetails() {
  const { slug } = useParams();
  const dispatch = useDispatch();

  const wishlist = useSelector((state) => state.wishlist?.items || []);
  const product = products.find((item) => item.slug === slug);

  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishMsg, setWishMsg] = useState(false);
  const [selectedReviewer, setSelectedReviewer] = useState(null);

  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Ali Khan",
      rating: 5,
      text: "Excellent quality product. The pickup and finishing are really impressive.",
    },
  ]);

  const [reviewForm, setReviewForm] = useState({
    name: "",
    rating: "5",
    text: "",
  });

  const images =
    product?.images && product.images.length > 0
      ? product.images
      : product
      ? [product.image]
      : [];

  const [selectedImage, setSelectedImage] = useState(images[0] || "");

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return products
      .filter(
        (item) =>
          item.id !== product.id && item.categorySlug === product.categorySlug
      )
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="card empty-state">
            <h2>Product not found</h2>
            <Link className="btn" to="/products">
              Back to Products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const price = product.salePrice || product.price;
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        ...product,
        qty: Number(qty),
      })
    );

    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleWishlist = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }

    setWishMsg(true);
    setTimeout(() => setWishMsg(false), 1800);
  };

  const handleReviewChange = (event) => {
    setReviewForm({
      ...reviewForm,
      [event.target.name]: event.target.value,
    });
  };

  const handleReviewSubmit = (event) => {
    event.preventDefault();

    if (!reviewForm.name || !reviewForm.text) {
      alert("Please enter your name and review.");
      return;
    }

    setReviews([
      {
        id: Date.now(),
        name: reviewForm.name,
        rating: Number(reviewForm.rating),
        text: reviewForm.text,
      },
      ...reviews,
    ]);

    setReviewForm({
      name: "",
      rating: "5",
      text: "",
    });
  };

  return (
    <section className="product-detail-page">
      <div className="container">
        <div className="product-detail-layout">
          <div className="product-detail-left">
            <div className="main-product-image">
              <img src={selectedImage || product.image} alt={product.name} />
            </div>

            <div className="product-thumbnails">
              {images.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  className={selectedImage === img ? "thumb active" : "thumb"}
                  onClick={() => setSelectedImage(img)}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="product-detail-right">
            <p className="breadcrumb">
              <Link to="/">Home</Link> / <Link to="/products">Products</Link> /{" "}
              {product.name}
            </p>

            <h1>{product.name}</h1>

            <div className="rating-row">
              <span className="stars">★★★★★</span>
              <span>{product.rating} Rating</span>
            </div>

            <div className="visitor-box">
              <h3>
                Real Time <span>31</span> Visitor Right Now!
              </h3>

              <p>Hurry up! Left {product.stock} in stock</p>

              <div className="stock-bar">
                <span
                  style={{
                    width: `${Math.min(product.stock * 5, 100)}%`,
                  }}
                />
              </div>
            </div>

            <div className="price-stock-row">
              <div>
                <p className="as-low">As low as</p>
                <h2>Rs {price.toLocaleString()}.00</h2>
              </div>

              <div className="stock-sku">
                <p>IN STOCK</p>
                <h3>SKU#: {product.slug.toUpperCase()}</h3>
              </div>
            </div>

            <hr />

            <div className="option-box">
              <h4>SIZE</h4>
              <span className="size-box"></span>
            </div>

            <div className="option-box">
              <h4>COLOR</h4>

              <div className="detail-colors">
                {product.colors?.map((color) => (
                  <span key={color} style={{ backgroundColor: color }}></span>
                ))}
              </div>
            </div>

            <hr />

            <div className="qty-row">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              >
                −
              </button>

              <span>{qty}</span>

              <button type="button" onClick={() => setQty((prev) => prev + 1)}>
                +
              </button>
            </div>

            <div className="detail-action-row">
              <button
                type="button"
                className="detail-add-cart"
                onClick={handleAddToCart}
              >
                ADD TO CART
              </button>

              <button
                type="button"
                className={
                  isWishlisted
                    ? "detail-wishlist-btn wishlisted"
                    : "detail-wishlist-btn"
                }
                onClick={handleWishlist}
              >
                {isWishlisted ? "♥ ADDED TO WISHLIST" : "♡ ADD TO WISHLIST"}
              </button>
            </div>

            {added && (
              <div className="cart-success">
                Product added to cart successfully!
                <Link to="/cart"> View Cart</Link>
              </div>
            )}

            {wishMsg && (
              <div className="wishlist-success">
                {isWishlisted
                  ? "Product added to wishlist!"
                  : "Product removed from wishlist!"}
                <Link to="/wishlist"> View Wishlist</Link>
              </div>
            )}

            <hr />
          </div>
        </div>

        <div className="product-review-section">
          <div className="center-heading">
            <h2>Customer Reviews</h2>
            <p>Share your experience about this product</p>
          </div>

          <div className="product-review-layout">
            <form className="product-review-form" onSubmit={handleReviewSubmit}>
              <h3>Add Your Review</h3>

              <input
                type="text"
                name="name"
                value={reviewForm.name}
                onChange={handleReviewChange}
                placeholder="Your name"
              />

              <select
                name="rating"
                value={reviewForm.rating}
                onChange={handleReviewChange}
              >
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>

              <textarea
                name="text"
                value={reviewForm.text}
                onChange={handleReviewChange}
                placeholder="Write your review"
              ></textarea>

              <button type="submit">Submit Review</button>
            </form>

            <div className="product-review-list">
              {reviews.map((review) => (
                <div className="product-review-card" key={review.id}>
                  <div className="review-card-top">
                    <h3
                      className="reviewer-name-link"
                      onClick={() => setSelectedReviewer(review)}
                    >
                      {review.name}
                    </h3>
                    <span>{"★".repeat(review.rating)}</span>
                  </div>

                  <p>{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="related-products">
            <div className="center-heading">
              <h2>Related Products</h2>
              <p>More products from the same category</p>
            </div>

            <ProductGrid products={relatedProducts} />
          </div>
        )}

        {selectedReviewer && (
          <ReviewerProfile
            reviewer={selectedReviewer}
            onClose={() => setSelectedReviewer(null)}
          />
        )}
      </div>
    </section>
  );
}