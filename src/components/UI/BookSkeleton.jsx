const BookSkeleton = () => {
  return (
    <div className="book skeleton">
      <div className="book__img--skeleton"></div>
      <div className="book__title--skeleton"></div>
      <div className="book__rating--skeleton"></div>
      <div className="book__price--skeleton"></div>
    </div>
  );
};

export default BookSkeleton;
