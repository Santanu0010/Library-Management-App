function Search({ arr ,setFilteredBooks }) {

    function handleChange(text){

         const searchedBook = arr.filter((book) => book.title.toLowerCase().includes (text.toLowerCase()))

         setFilteredBooks(searchedBook);

       
    }

    return (
       <div className="flex justify-center my-6">
            <input
                onChange={(e) => handleChange(e.target.value)}
                className="w-full max-w-md p-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
                placeholder="🔍 Search for a book..."
            />
        </div>
    ); 




}
export default Search;