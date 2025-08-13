import { Link } from "react-router-dom";

function BookItem(props) {
    return (
                <div className="bg-white rounded-xl shadow-md overflow-hidden m-6 w-72 hover:shadow-xl transition-shadow duration-300 transform hover:scale-105 cursor-pointer">
            
                    {/* Book Image */}
                    <img 
                        src={props.items.image} 
                        alt="Book" 
                        className="w-full h-60 object-cover"
                    />

                    {/* Book Details */}
                    <div className="p-4 flex flex-col justify-center text-center">
                        <h2 className="text-lg font-semibold text-gray-800 mb-1">{props.items.title}</h2>
                        <h3 className="text-sm text-gray-600 mb-3"> {props.items.author}</h3>
                        <p className="text-gray-600 text-sm line-clamp-3">
                        {props.items.description}</p>

                        {/** View details creation */}
                        <Link to ={`/books/${props.items.id}`}> <button className ="  mt-2 inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded transition rounded-full " >View Details</button>
                        </Link>
                
                    </div>

                </div>
            );
}

export default BookItem;
