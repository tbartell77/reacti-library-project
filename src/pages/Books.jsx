import React, { useState, useEffect } from "react";
import { books as initialBooks } from "../data";
import Book from "../components/UI/Book";
import BookSkeleton from "../components/UI/BookSkeleton";

const Books = () => {
  const [books, setBooks] = useState(initialBooks);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filterBooks = (e) => {
    if (e.target.value === "lowtohigh") {
      setBooks(
        initialBooks
          .slice()
          .sort(
            (a, b) =>
              (a.salePrice || a.originalPrice) -
              (b.salePrice || b.originalPrice),
          ),
      );
    } else if (e.target.value === "hightolow") {
      setBooks(
        initialBooks
          .slice()
          .sort(
            (a, b) =>
              (b.salePrice || b.originalPrice) -
              (a.salePrice || a.originalPrice),
          ),
      );
    } else if (e.target.value === "rating") {
      setBooks(initialBooks.slice().sort((a, b) => b.rating - a.rating));
    }
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <section>
          <div className="books__contianer">
            <div className="row">
              <div className="books__header">
                <h2 className="section__title books__header--title">
                  All Books
                </h2>
                <select
                  id="filter"
                  defaultValue="default"
                  onChange={filterBooks}
                >
                  <option value="" disabled>
                    Sort
                  </option>
                  <option value="lowtohigh">Price: Low to High</option>
                  <option value="hightolow">Price: High to Low</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
              <div className="books">
                {loading ? (
                  <>
                    {new Array(12).fill(0).map((_, index) => (
                      <BookSkeleton key={index} />
                    ))}
                  </>
                ) : (
                  books.map((book) => (
                    <Book book={book} key={book.id} />
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Books;
