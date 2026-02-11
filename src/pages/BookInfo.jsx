import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Book from "../components/UI/Book";
import { useCart } from "../context/CartContext";

const BookInfo = ({ books }) => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(true);
  
  const book = books.find(book => +book.id === +id);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [id]);

  const getRandomBooks = () => {
    const otherBooks = books.filter(b => b.id !== book.id);
    const shuffled = [...otherBooks].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 4);
  };

  const recommendedBooks = getRandomBooks();

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <Link to="/books" className="book__link">
                <FontAwesomeIcon icon="arrow-left" />
              </Link>
            </div>
            {loading ? (
              <div className="book__selected">
                <div className="book__selected--figure skeleton">
                  <div className="book__selected--img--skeleton"></div>
                </div>
                <div className="book__selected--description">
                  <div className="book__selected--title--skeleton skeleton-text"></div>
                  <div className="book__selected--ratings--skeleton skeleton-text"></div>
                  <div className="book__selected--price--skeleton skeleton-text"></div>
                  <div className="book__summary">
                    <div className="book__summary--title--skeleton skeleton-text"></div>
                    <div className="book__summary--para--skeleton skeleton-text"></div>
                    <div className="book__summary--para--skeleton skeleton-text"></div>
                    <div className="book__summary--para--skeleton skeleton-text"></div>
                  </div>
                  <div className="btn--skeleton skeleton-text"></div>
                </div>
              </div>
            ) : (
              <div className="book__selected">
                <figure className="book__selected--figure">
                  <img src={book.url} alt={book.title} className="book__selected--img" />
                </figure>
                <div className="book__selected--description">
                  <h2 className="book__selected--title">{book.title}</h2>
                  <div className="book__selected--ratings">
                    {
                      new Array(Math.floor(book.rating)).fill(0).map((_, index) => 
                        <FontAwesomeIcon icon="star" key={index} />
                      )
                    }
                    {
                      !Number.isInteger(book.rating) && <FontAwesomeIcon icon="star-half-alt" />
                    }
                  </div>
                  <div className="book__selected--price">
                    {book.salePrice ? (
                      <>
                        <span className="book__price--normal">${book.originalPrice.toFixed(2)}</span> $
                        {book.salePrice.toFixed(2)}
                      </>
                    ) : (
                      <>${book.originalPrice.toFixed(2)}</>
                    )}
                  </div>
                  <div className="book__summary">
                    <h3 className="book__summary--title">Summary</h3>
                    <p className="book__summary--para">
                      {book.description}
                    </p>
                  </div>
                  <button className="btn" onClick={() => addToCart(book)}>Add to cart</button>
                </div>
              </div>
            )}
          </div>
          <div className="row">
            <div className="recommended">
              <h2 className="recommended__title">Recommended Books</h2>
              <div className="books">
                {recommendedBooks.map((book) => (
                  <Book book={book} key={book.id} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookInfo;
