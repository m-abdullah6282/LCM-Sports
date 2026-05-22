import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cartSlice";
import { placeOrder } from "../features/orderSlice";
import { Link } from "react-router-dom";

export default function Checkout() {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart?.items || []);
  const user = useSelector((state) => state.auth?.user || null);

  const [orderSuccess, setOrderSuccess] = useState(null);

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: "",
    paymentMethod: "Cash on Delivery",
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardholder: "",
  });

  const total = cart.reduce(
    (sum, item) => sum + (item.salePrice || item.price) * (item.qty || 1),
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const makeOrderNumber = () => {
    return "LCM-" + Date.now().toString().slice(-6);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login first to place order.");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty. Please add products first.");
      return;
    }

    if (!form.name || !form.phone || !form.address) {
      alert("Please fill full name, phone and shipping address.");
      return;
    }

    if (form.paymentMethod === "Simulated Card Payment") {
      if (!form.cardNumber || !form.expiry || !form.cvv || !form.cardholder) {
        alert("Please fill all card payment details.");
        return;
      }
    }

    const orderId = Date.now();
    const orderNumber = makeOrderNumber();
    const orderDate = new Date().toLocaleString();

    const paymentStatus =
      form.paymentMethod === "Cash on Delivery" ? "Pending" : "Paid";

    const newOrder = {
      id: orderId,
      orderNumber,
      date: orderDate,
      status: "pending",
      paymentStatus,

      // Important: order logged-in user ke sath attach ho raha hai
      userId: user.id,
      userEmail: user.email,

      customer: {
        name: form.name,
        phone: form.phone,
        email: user.email,
        address: form.address,
      },

      paymentMethod: form.paymentMethod,
      items: cart,
      total,
    };

    dispatch(placeOrder(newOrder));
    dispatch(clearCart());

    setOrderSuccess(newOrder);

    setForm({
      name: user?.name || "",
      phone: user?.phone || "",
      address: "",
      paymentMethod: "Cash on Delivery",
      cardNumber: "",
      expiry: "",
      cvv: "",
      cardholder: "",
    });
  };

  const handlePrintBill = () => {
    window.print();
  };

  if (orderSuccess) {
    return (
      <section className="checkout-page">
        <div className="container">
          <div className="bill-wrapper">
            <div className="bill-card" id="bill-area">
              <div className="bill-header">
                <div>
                  <h1>LCM Sports</h1>
                  <p>Cricket Gear Store</p>
                </div>

                <div className="bill-status">
                  <span>Order Status</span>
                  <strong>{orderSuccess.status}</strong>
                </div>
              </div>

              <div className="bill-success">
                <div className="success-icon">✓</div>
                <h2>Order Placed Successfully!</h2>
                <p>Please save this bill and order number for tracking.</p>
              </div>

              <div className="bill-order-number">
                <span>Your Order Number</span>
                <h2>{orderSuccess.orderNumber}</h2>
              </div>

              <div className="bill-info-grid">
                <div>
                  <strong>Order ID</strong>
                  <p>{orderSuccess.id}</p>
                </div>

                <div>
                  <strong>Order Date</strong>
                  <p>{orderSuccess.date}</p>
                </div>

                <div>
                  <strong>Customer Name</strong>
                  <p>{orderSuccess.customer.name}</p>
                </div>

                <div>
                  <strong>Email</strong>
                  <p>{orderSuccess.customer.email}</p>
                </div>

                <div>
                  <strong>Phone</strong>
                  <p>{orderSuccess.customer.phone}</p>
                </div>

                <div>
                  <strong>Payment Method</strong>
                  <p>{orderSuccess.paymentMethod}</p>
                </div>

                <div>
                  <strong>Payment Status</strong>
                  <p>{orderSuccess.paymentStatus}</p>
                </div>
              </div>

              <div className="bill-address">
                <strong>Shipping Address</strong>
                <p>{orderSuccess.customer.address}</p>
              </div>

              <div className="bill-table-box">
                <h3>Order Items</h3>

                <table className="bill-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Qty</th>
                      <th>Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orderSuccess.items.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="bill-product">
                            <img src={item.image} alt={item.name} />
                            <span>{item.name}</span>
                          </div>
                        </td>

                        <td>
                          PKR {(item.salePrice || item.price).toLocaleString()}
                        </td>

                        <td>{item.qty || 1}</td>

                        <td>
                          PKR{" "}
                          {(
                            (item.salePrice || item.price) * (item.qty || 1)
                          ).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bill-total-row">
                <span>Grand Total</span>
                <strong>PKR {orderSuccess.total.toLocaleString()}</strong>
              </div>

              <div className="bill-note">
                <p>
                  <strong>Note:</strong> Use your order number{" "}
                  <b>{orderSuccess.orderNumber}</b> to track your order.
                </p>
              </div>
            </div>

            <div className="bill-actions">
              <button type="button" onClick={handlePrintBill}>
                Print Bill
              </button>

              <Link to="/track-your-order">Track Your Order</Link>
              <Link to="/customer/orders">Order History</Link>
              <Link to="/products">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <div className="container">
        <div className="checkout-wrapper">
          <div className="checkout-card">
            <div className="checkout-heading">
              <span>LCM Sports</span>
              <h1>Checkout</h1>
              <p>Complete your order with shipping and payment details.</p>
            </div>

            <form className="checkout-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                  />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="03XX XXXXXXX"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Shipping Address</label>
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House, street, city"
                />
              </div>

              <div className="form-group">
                <label>Payment Method</label>
                <select
                  name="paymentMethod"
                  value={form.paymentMethod}
                  onChange={handleChange}
                >
                  <option>Cash on Delivery</option>
                  <option>Simulated Card Payment</option>
                  <option>Bank Transfer</option>
                  <option>JazzCash / Easypaisa</option>
                </select>
              </div>

              {form.paymentMethod === "Simulated Card Payment" && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Card Number</label>
                      <input
                        name="cardNumber"
                        value={form.cardNumber}
                        onChange={handleChange}
                        placeholder="0000 0000 0000 0000"
                      />
                    </div>

                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input
                        name="expiry"
                        value={form.expiry}
                        onChange={handleChange}
                        placeholder="MM/YY"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        name="cvv"
                        value={form.cvv}
                        onChange={handleChange}
                        placeholder="123"
                      />
                    </div>

                    <div className="form-group">
                      <label>Cardholder Name</label>
                      <input
                        name="cardholder"
                        value={form.cardholder}
                        onChange={handleChange}
                        placeholder="Name on card"
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="checkout-total-box">
                <span>Total Amount</span>
                <h2>PKR {total.toLocaleString()}</h2>
              </div>

              <button className="place-order-btn" type="submit">
                Place Order
              </button>
            </form>
          </div>

          <div className="order-summary-box">
            <h2>Order Summary</h2>

            {cart.length === 0 ? (
              <p className="empty-checkout">No products in cart.</p>
            ) : (
              <div className="summary-items">
                {cart.map((item) => (
                  <div className="summary-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div>
                      <h4>{item.name}</h4>
                      <p>Qty: {item.qty || 1}</p>
                      <strong>
                        PKR{" "}
                        {(
                          (item.salePrice || item.price) * (item.qty || 1)
                        ).toLocaleString()}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="summary-total">
              <span>Grand Total</span>
              <strong>PKR {total.toLocaleString()}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}