import BookList from "../components/Booklist";
import Search from "../components/Search";
import { useState } from "react";
import { useSelector } from "react-redux";

function BrowseBooks() {
  // Getting data from redux store
  const bookItems = useSelector((store) => store.book.items);

  // Local state to manage filtered books
  const [filteredBooks, setFilteredBooks] = useState(bookItems);

  // Categories for buttons
  const categories = ["Fiction", "Sci-Fi", "Poetry", "Self-Help"];

  // Filter handler
  const handleFilter = (category) => {
    if (category === "All") {
      setFilteredBooks(bookItems);
    } else {
      const filtered = bookItems.filter(
        (book) => book.category.toLowerCase() === category.toLowerCase()
      );
      setFilteredBooks(filtered);
    }
  };

  return (
    <>
      {/* Search bar */}
      <Search arr={bookItems} setFilteredBooks={setFilteredBooks} />

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-3 m-4">
        <button
          onClick={() => handleFilter("All")}
          className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg font-semibold"
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilter(cat)}
            className="px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 rounded-lg font-semibold shadow-md"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Book list */}
      <h1 className="text-2xl font-semibold m-4">
        Choose your desired book
      </h1>
      <BookList output={filteredBooks} />
    </>
  );
}

export default BrowseBooks;
