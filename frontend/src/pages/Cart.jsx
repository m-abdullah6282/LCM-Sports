import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateQty } from "../features/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart?.items || []);

  const total = cart.reduce(
    (sum, item) => sum + (item.salePrice || item.price) * (item.qty || 1),
    0
  );

  return (
    <section className="section">
      <div className="container">
        <h1>Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="card empty-state">
            <h2>Your cart is empty</h2>
            <Link className="btn" to="/products">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-list">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h3>{item.name}</h3>
                    <p>PKR {(item.salePrice || item.price).toLocaleString()}</p>

                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(event) =>
                        dispatch(
                          updateQty({
                            id: item.id,
                            qty: Number(event.target.value),
                          })
                        )
                      }
                    />
                  </div>

                  <button
                    type="button"
                    className="btn light"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary card">
              <h2>Total PKR {total.toLocaleString()}</h2>
              <Link className="btn" to="/checkout">
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}