import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Highlight from "./UI/highlight";

const Highlights = () => {
  return (
    <section id="highlights">
      <div className="container">
        <div className="row">
          <h2 className="secton__title">
            Why choose <span className="purple">Library</span>
          </h2>
          <div className="highlight__wrapper">
            <Highlight
              icon={<FontAwesomeIcon icon="bolt" />}
              title="Easy and Quick"
              para="Get access to the book you purchased online instantly."
            />
            <Highlight
              icon={<FontAwesomeIcon icon="book-open" />}
              title="10,000+ Books"
              para="Library has books in all your favorit categories."
            />
            <Highlight
              icon={<FontAwesomeIcon icon="bolt" />}
              title="Affordable"
              para="Get your hands on your favorite titles for as little as $10"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
