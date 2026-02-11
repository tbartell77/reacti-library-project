import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Checkout = () => {
  const { cart, getCartTotal, getTax, getTotalWithTax, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order processing
    alert("Order placed successfully! Thank you for your purchase.");
    clearCart();
    navigate("/");
  };

  if (cart.length === 0) {
    return (
      <div id="books__body">
        <main id="books__main">
          <div className="books__container">
            <div className="row">
              <div className="cart__empty">
                <h2>Your cart is empty</h2>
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
            <div className="checkout">
              <div className="checkout__header">
                <Link to="/cart" className="checkout__back">
                  <FontAwesomeIcon icon="arrow-left" />
                  <span>Back to Cart</span>
                </Link>
                <h2 className="checkout__title">Checkout</h2>
              </div>

              <div className="checkout__content">
                {loading ? (
                  <>
                    <div className="checkout__form--wrapper">
                      <div className="checkout__section">
                        <div className="checkout__section--title--skeleton skeleton-text"></div>
                        <div className="form__group--skeleton">
                          <div className="form__label--skeleton skeleton-text"></div>
                          <div className="form__input--skeleton skeleton-text"></div>
                        </div>
                        <div className="form__group--skeleton">
                          <div className="form__label--skeleton skeleton-text"></div>
                          <div className="form__input--skeleton skeleton-text"></div>
                        </div>
                        <div className="form__group--skeleton">
                          <div className="form__label--skeleton skeleton-text"></div>
                          <div className="form__input--skeleton skeleton-text"></div>
                        </div>
                      </div>
                      <div className="checkout__section">
                        <div className="checkout__section--title--skeleton skeleton-text"></div>
                        <div className="form__group--skeleton">
                          <div className="form__label--skeleton skeleton-text"></div>
                          <div className="form__input--skeleton skeleton-text"></div>
                        </div>
                        <div className="form__group--skeleton">
                          <div className="form__label--skeleton skeleton-text"></div>
                          <div className="form__input--skeleton skeleton-text"></div>
                        </div>
                      </div>
                      <div className="btn--skeleton skeleton-text" style={{ height: '56px' }}></div>
                    </div>

                    <div className="checkout__summary">
                      <div className="checkout__summary--title--skeleton skeleton-text"></div>
                      <div className="checkout__items">
                        {new Array(3).fill(0).map((_, index) => (
                          <div className="checkout__item" key={index}>
                            <div className="checkout__item--img--skeleton"></div>
                            <div className="checkout__item--info">
                              <div className="checkout__item--title--skeleton skeleton-text"></div>
                              <div className="checkout__item--quantity--skeleton skeleton-text"></div>
                            </div>
                            <div className="checkout__item--price--skeleton skeleton-text"></div>
                          </div>
                        ))}
                      </div>
                      <div className="checkout__totals">
                        <div className="checkout__total--skeleton skeleton-text"></div>
                        <div className="checkout__total--skeleton skeleton-text"></div>
                        <div className="checkout__total--skeleton skeleton-text"></div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                <div className="checkout__form--wrapper">
                  <form onSubmit={handleSubmit} className="checkout__form">
                    <div className="checkout__section">
                      <h3 className="checkout__section--title">Shipping Information</h3>
                      <div className="form__row">
                        <div className="form__group">
                          <label htmlFor="firstName">First Name *</label>
                          <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="form__group">
                          <label htmlFor="lastName">Last Name *</label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="form__group">
                        <label htmlFor="email">Email *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form__group">
                        <label htmlFor="address">Address *</label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form__row">
                        <div className="form__group">
                          <label htmlFor="city">City *</label>
                          <input
                            type="text"
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="form__group">
                          <label htmlFor="state">State *</label>
                          <input
                            type="text"
                            id="state"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="form__group">
                          <label htmlFor="zipCode">Zip Code *</label>
                          <input
                            type="text"
                            id="zipCode"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="checkout__section">
                      <h3 className="checkout__section--title">Payment Information</h3>
                      <div className="form__group">
                        <label htmlFor="cardName">Cardholder Name *</label>
                        <input
                          type="text"
                          id="cardName"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form__group">
                        <label htmlFor="cardNumber">Card Number *</label>
                        <input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          placeholder="1234 5678 9012 3456"
                          required
                        />
                      </div>
                      <div className="form__row">
                        <div className="form__group">
                          <label htmlFor="expiry">Expiry Date *</label>
                          <input
                            type="text"
                            id="expiry"
                            name="expiry"
                            value={formData.expiry}
                            onChange={handleChange}
                            placeholder="MM/YY"
                            required
                          />
                        </div>
                        <div className="form__group">
                          <label htmlFor="cvv">CVV *</label>
                          <input
                            type="text"
                            id="cvv"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleChange}
                            placeholder="123"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <button type="submit" className="btn btn__checkout">
                      Complete Purchase - ${getTotalWithTax().toFixed(2)}
                    </button>
                  </form>
                </div>

                <div className="checkout__summary">
                  <h3 className="checkout__summary--title">Order Summary</h3>
                  <div className="checkout__items">
                    {cart.map((item) => (
                      <div className="checkout__item" key={item.id}>
                        <img src={item.url} alt={item.title} className="checkout__item--img" />
                        <div className="checkout__item--info">
                          <p className="checkout__item--title">{item.title}</p>
                          <p className="checkout__item--quantity">Qty: {item.quantity}</p>
                        </div>
                        <p className="checkout__item--price">
                          ${((item.salePrice || item.originalPrice) * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="checkout__totals">
                    <div className="checkout__total--row">
                      <span>Subtotal:</span>
                      <span>${getCartTotal().toFixed(2)}</span>
                    </div>
                    <div className="checkout__total--row">
                      <span>Tax:</span>
                      <span>${getTax().toFixed(2)}</span>
                    </div>
                    <div className="checkout__total--row">
                      <span>Shipping:</span>
                      <span>FREE</span>
                    </div>
                    <div className="checkout__total--row checkout__total--final">
                      <span>Total:</span>
                      <span>${getTotalWithTax().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;
