import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

export default function CustomerOrders() {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth?.user || null);
  const allOrders = useSelector((state) => state.orders?.orders || []);

  const orders = allOrders.filter(
    (order) => order.userId === user?.id || order.userEmail === user?.email
  );

  const handleReorder = (order) => {
    if (!order.items || order.items.length === 0) {
      alert("No items found in this order.");
      return;
    }

    order.items.forEach((item) => {
      dispatch(
        addToCart({
          ...item,
          qty: item.qty || 1,
        })
      );
    });

    alert("Previous order items added to cart!");
  };

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString();
  };

  return (
    <section className="customer-orders-page">
      <div className="container">
        <div className="page-heading">
          <span>LCM Sports</span>
          <h1>Order History</h1>
          <p>
            Welcome {user?.name || "Customer"}, here you can view your own
            orders, track order status and reorder purchased products.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state order-empty-box">
            <h2>No Orders Yet</h2>

            <p>
              You have not placed any order yet from this account. Add products
              to cart and checkout to see your order history here.
            </p>

            <Link className="btn" to="/products">
              Shop Products
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order.id}>
                <div className="order-top">
                  <div>
                    <h2>Order #{order.orderNumber}</h2>

                    <p>
                      <strong>Date:</strong> {order.date}
                    </p>
                  </div>

                  <span className={`status-badge ${order.status}`}>
                    {order.status}
                  </span>
                </div>

                <div className="order-info-row">
                  <div>
                    <strong>Customer</strong>
                    <p>{order.customer?.name || "Customer"}</p>
                  </div>

                  <div>
                    <strong>Email</strong>
                    <p>{order.customer?.email || order.userEmail}</p>
                  </div>

                  <div>
                    <strong>Phone</strong>
                    <p>{order.customer?.phone || "N/A"}</p>
                  </div>

                  <div>
                    <strong>Payment Method</strong>
                    <p>{order.paymentMethod}</p>
                  </div>

                  <div>
                    <strong>Payment Status</strong>
                    <p>{order.paymentStatus}</p>
                  </div>
                </div>

                <div className="order-address-box">
                  <strong>Shipping Address</strong>
                  <p>{order.customer?.address || "No address provided"}</p>
                </div>

                <div className="order-products">
                  {order.items?.map((item) => (
                    <div className="order-product" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div>
                        <h4>{item.name}</h4>
                        <p>Qty: {item.qty || 1}</p>

                        <strong>
                          PKR{" "}
                          {formatPrice(
                            (item.salePrice || item.price) * (item.qty || 1)
                          )}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-bottom">
                  <div className="order-total-box">
                    <span>Total Amount</span>
                    <h3>PKR {formatPrice(order.total)}</h3>
                  </div>

                  <div className="order-actions">
                    <Link to={`/track-order/${order.id}`}>Track Order</Link>

                    <button type="button" onClick={() => handleReorder(order)}>
                      Reorder
                    </button>

                    <Link to="/reviews" className="review-link-btn">
                      Review Product
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}