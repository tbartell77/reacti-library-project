import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import EmptyCart from "../assets/empty_cart.svg";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, getTax, getTotalWithTax, clearCart } = useCart();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (cart.length === 0) {
    return (
      <div id="books__body">
        <main id="books__main">
          <div className="books__container">
            <div className="row">
              <div className="cart__empty">
                <img src={EmptyCart} alt="Empty Cart" className="empty-cart__img" />
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any books yet!</p>
                <Link to="/books">
                  <button className="btn">Browse Books</button>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="cart">
              <div className="cart__header">
                <div className="cart__header--content">
                  <FontAwesomeIcon icon="shopping-cart" className="cart__header--icon" />
                  <div className="cart__header--text">
                    <h2 className="cart__title">Your Shopping Cart</h2>
                    <p className="cart__subtitle">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
                  </div>
                </div>
              </div>
              <div className="cart__items">
                {loading ? (
                  <>
                    {new Array(3).fill(0).map((_, index) => (
                      <div className="cart__item skeleton" key={index}>
                        <div className="cart__book">
                          <div className="cart__book--img--skeleton"></div>
                          <div className="cart__book--info">
                            <div className="cart__book--title--skeleton skeleton-text"></div>
                            <div className="cart__book--price--skeleton skeleton-text"></div>
                          </div>
                        </div>
                        <div className="cart__quantity--skeleton skeleton-text"></div>
                        <div className="cart__total--skeleton skeleton-text"></div>
                        <div className="btn__remove--skeleton skeleton-text"></div>
                      </div>
                    ))}
                  </>
                ) : (
                  cart.map((item) => (
                  <div className="cart__item" key={item.id}>
                    <div className="cart__book">
                      <img src={item.url} alt={item.title} className="cart__book--img" />
                      <div className="cart__book--info">
                        <Link to={`/books/${item.id}`} className="cart__book--title">
                          {item.title}
                        </Link>
                        <div className="cart__book--price">
                          ${(item.salePrice || item.originalPrice).toFixed(2)}
                        </div>
                      </div>
                    </div>
                    <div className="cart__quantity">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="btn__quantity"
                      >
                        -
                      </button>
                      <span className="cart__quantity--value">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="btn__quantity"
                      >
                        +
                      </button>
                    </div>
                    <div className="cart__total">
                      ${((item.salePrice || item.originalPrice) * item.quantity).toFixed(2)}
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="btn__remove"
                    >
                      <FontAwesomeIcon icon="times" />
                    </button>
                  </div>
                ))
                )}
              </div>
              <div className="cart__footer">
                <div className="cart__summary">
                  <div className="cart__summary--item">
                    <span>Subtotal:</span>
                    <span className="cart__summary--price">${getCartTotal().toFixed(2)}</span>
                  </div>
                  <div className="cart__summary--item">
                    <span>Tax:</span>
                    <span className="cart__summary--price">${getTax().toFixed(2)}</span>
                  </div>
                  <div className="cart__summary--item cart__summary--total">
                    <span>Total:</span>
                    <span className="cart__summary--price">${getTotalWithTax().toFixed(2)}</span>
                  </div>
                </div>
                <div className="cart__actions">
                  <button onClick={clearCart} className="btn btn__clear">
                    Clear Cart
                  </button>
                  <Link to="/checkout">
                    <button className="btn">Proceed to Checkout</button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Cart;
