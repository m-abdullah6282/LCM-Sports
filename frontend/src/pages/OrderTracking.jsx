import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function OrderTracking() {
  const { id } = useParams();
  const orders = useSelector((state) => state.orders?.orders || []);
  const order = orders.find((item) => String(item.id) === String(id));

  const steps = [
    "pending",
    "confirmed",
    "packed",
    "shipped",
    "delivered",
    "cancelled",
  ];

  if (!order) {
    return (
      <section className="customer-orders-page">
        <div className="container">
          <div className="empty-state">
            <h2>Order not found</h2>
            <Link className="btn" to="/customer/orders">
              Back to Orders
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const activeIndex = steps.indexOf(order.status);

  return (
    <section className="customer-orders-page">
      <div className="container">
        <div className="page-heading">
          <span>LCM Sports</span>
          <h1>Track Order</h1>
          <p>Order #{order.orderNumber}</p>
        </div>

        <div className="tracking-card">
          <h2>Current Status: {order.status}</h2>

          <div className="tracking-steps">
            {steps.map((step, index) => (
              <div
                key={step}
                className={
                  index <= activeIndex
                    ? `tracking-step active ${step}`
                    : `tracking-step ${step}`
                }
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>

          <div className="tracking-details">
            <p>
              <strong>Total:</strong> PKR {order.total.toLocaleString()}
            </p>
            <p>
              <strong>Payment:</strong> {order.paymentMethod}
            </p>
            <p>
              <strong>Payment Status:</strong> {order.paymentStatus}
            </p>
            <p>
              <strong>Address:</strong> {order.customer.address}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
