import { books } from "../utils/mockData";
import { Link } from "react-router-dom";

function Home() {
  const popularBooks = books.filter((book) => book.rating >= 4.5);

  return (
    <>
      {/* Page Heading */}
      <h1 className="text-center p-4 text-4xl font-bold m-4">
        Welcome to Library Management System
      </h1>

      <div className="flex flex-col lg:flex-row gap-6 px-6">
        
        {/* Top Categories Section */}
        <div className="flex flex-col  items-center lg:w-1/2">
          <h2 className="text-2xl font-semibold m-4">Top Categories</h2>
          <div className="flex flex-wrap">
            
            {/* Category Card */}
            {[
              {
                name: "Sci-fi",
                img: "https://static.scientificamerican.com/sciam/cache/file/C51BE585-F913-4327-9F0E02FCB6321923_source.jpg?w=1200"
              },
              {
                name: "Fiction",
                img: "https://img.freepik.com/free-photo/open-book-concept-fiction-storytelling_23-2150793803.jpg"
              },
              {
                name: "Poetry",
                img: "https://blog.bbcmaestro.com/wp-content/uploads/2023/01/love-poetry-hero.jpg"
              },
              {
                name: "Self-help",
                img: "https://gyaanstore.com/cdn/shop/files/Bestsellingselfhelpcombo.png?v=1689234911"
              }
            ].map((category, index) => (
              <div
                key={index}
                className="text-center w-1/2 md:w-1/3 lg:w-1/2 p-4 transform transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={category.img}
                  alt={category.name}
                  className="h-40 w-full  object-cover rounded-xl shadow-md"
                />
                <p className="mt-2 font-medium">{category.name}</p>
              </div>
            ))}

          </div>
        </div>

        {/* Popular Books Section */}
        <div className="lg:w-1/2 my-4 p-4">
          <h2 className="text-2xl font-bold mb-6 text-center">📚 Popular Books</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {popularBooks.map((book) => (
              <div
                key={book.id}
                className="bg-white p-4 shadow-md rounded-lg hover:shadow-lg transition"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-56 object-cover rounded"
                />
                <h3 className="mt-3 text-lg font-semibold">{book.title}</h3>
                <p className="text-gray-600">by {book.author}</p>
                <p className="text-yellow-500 font-medium ">⭐ {book.rating}</p>
                <div className="mt-3">
                    <Link
                    to={`/books/${book.id}`}
                    className="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                    View Details
                </Link>
                </div>
                
               </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}

export default Home;
