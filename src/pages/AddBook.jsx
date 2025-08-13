import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../utils/bookSlice";
import { useNavigate } from "react-router-dom";

function AddBook() {

  const dispatch= useDispatch();
  const navigate =useNavigate();

    

    const[newBook,setNewBook] = useState({
        title: "",
        author: "",
        category: "",
        image: "",
        description: ""

    })

     const handleChange =(e)=>{
        setNewBook({...newBook, [e.target.name]:e.target.value

        })
     }


     const handleSubmit = (e) => {

        e.preventDefault();

        //validation 
        if(
          !newBook.title ||
          !newBook.author ||
          !newBook.category ||
          !newBook.description ||
          !newBook.image){

            alert("please fill all required details");

            return;

        }

        dispatch(addItem({id: Date.now(), ...newBook}));

      setNewBook({
      title: "",
      author: "",
      category: "",
      image: "",
      description: "",
    });


      navigate("/books");//redirect to browse book

    }




  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-4">
          Add a New Book
        </h2>

        {/* Title */}
        <label htmlFor="name" className="block text-gray-600 font-medium">
          Title:
        </label>
        <input
          type="text"
          id="name"
          name="title"
          placeholder="Enter title name"
          value = {newBook.title}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* Author */}
        <label htmlFor="author" className="block text-gray-600 font-medium">
          Author's name:
        </label>
        <input
          type="text"
          id="author"
          name="author"
          value = {newBook.author}
          onChange={handleChange}
          placeholder="Enter author name"
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* image url */}
        <label htmlFor="image" className="block text-gray-600 font-medium">
          Image Url:
        </label>
        <input
          type="url"
          id="image"
          name="image"
          placeholder="Enter your book image link"
          value = {newBook.image}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* Type */}
        <label htmlFor="type" className="block text-gray-600 font-medium">
          Type:
        </label>
        <input
          type="text"
          id="type"
          name="category"
          placeholder="Fiction, Non-fiction, Biography..."
          value = {newBook.category}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* Description */}
        <label htmlFor="description" className="block text-gray-600 font-medium">
          Description:
        </label>
        <textarea
          id="description"
          name="description"
          placeholder="Write a short description of the book..."
          rows="3"
          value = {newBook.description}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none resize-none"
        ></textarea>

        {/* Submit */}
        <button
          type="submit"
          
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddBook;

