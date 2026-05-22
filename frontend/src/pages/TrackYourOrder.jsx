import React, { useState } from "react";
import { useSelector } from "react-redux";

export default function TrackYourOrder() {
  const orders = useSelector((state) => state.orders?.orders || []);

  const [orderNo, setOrderNo] = useState("");
  const [searched, setSearched] = useState(false);
  const [foundOrder, setFoundOrder] = useState(null);

  const statusSteps = [
    "pending",
    "confirmed",
    "packed",
    "shipped",
    "delivered",
  ];

  const getStatusText = (status) => {
    if (status === "pending") return "Your order is pending.";
    if (status === "confirmed") return "Your order has been confirmed.";
    if (status === "packed") return "Your order has been packed.";
    if (status === "shipped") return "Your order is on the way.";
    if (status === "delivered") return "Your order has been delivered.";
    if (status === "cancelled") return "Your order has been cancelled.";
    return "Order status is not available.";
  };

  const handleTrack = (event) => {
    event.preventDefault();

    const cleanOrderNo = orderNo.trim().toLowerCase();

    const order = orders.find(
      (item) =>
        String(item.orderNumber).toLowerCase() === cleanOrderNo ||
        String(item.id).toLowerCase() === cleanOrderNo
    );

    setFoundOrder(order || null);
    setSearched(true);
  };

  const activeIndex = foundOrder
    ? statusSteps.indexOf(foundOrder.status)
    : -1;

  return (
    <section className="track-order-page">
      <div className="container">
        <div className="page-heading">
          <span>LCM Sports</span>
          <h1>Track Your Order</h1>
          <p>
            Enter your order number to check whether your order is pending,
            confirmed, packed, on the way, delivered or cancelled.
          </p>
        </div>

        <div className="track-order-card">
          <form className="track-order-form" onSubmit={handleTrack}>
            <label>Enter Order Number</label>

            <div className="track-input-row">
              <input
                type="text"
                value={orderNo}
                onChange={(event) => setOrderNo(event.target.value)}
                placeholder="Example: LCM-123456"
              />

              <button type="submit">Track Order</button>
            </div>

            <p className="track-help">
              You can find your order number in Customer Orders after checkout.
            </p>
          </form>

          {searched && !foundOrder && (
            <div className="track-result not-found">
              <h2>Order Not Found</h2>
              <p>
                No order found with this order number. Please check the order
                number and try again.
              </p>
            </div>
          )}

          {foundOrder && (
            <div className="track-result">
              <div className="track-result-top">
                <div>
                  <h2>Order #{foundOrder.orderNumber}</h2>
                  <p>{getStatusText(foundOrder.status)}</p>
                </div>

                <span className={`status-badge ${foundOrder.status}`}>
                  {foundOrder.status === "shipped"
                    ? "On The Way"
                    : foundOrder.status}
                </span>
              </div>

              {foundOrder.status === "cancelled" ? (
                <div className="cancelled-box">
                  This order has been cancelled.
                </div>
              ) : (
                <div className="track-progress">
                  {statusSteps.map((step, index) => (
                    <div
                      key={step}
                      className={
                        index <= activeIndex
                          ? `track-step active ${step}`
                          : `track-step ${step}`
                      }
                    >
                      <span>{index + 1}</span>
                      <p>{step === "shipped" ? "On The Way" : step}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="track-order-details">
                <div>
                  <strong>Customer</strong>
                  <p>{foundOrder.customer?.name || "Customer"}</p>
                </div>

                <div>
                  <strong>Phone</strong>
                  <p>{foundOrder.customer?.phone || "N/A"}</p>
                </div>

                <div>
                  <strong>Payment</strong>
                  <p>{foundOrder.paymentMethod}</p>
                </div>

                <div>
                  <strong>Total</strong>
                  <p>PKR {Number(foundOrder.total || 0).toLocaleString()}</p>
                </div>
              </div>

              <div className="track-address">
                <strong>Shipping Address</strong>
                <p>{foundOrder.customer?.address || "No address available"}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
