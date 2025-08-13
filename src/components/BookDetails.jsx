import { useParams } from "react-router-dom";
import { books } from "../utils/mockData";
import { Link } from "react-router-dom";

function BookDetails() {

    const params = useParams();
    console.log(params);

    const bookinfo = books.find(book => book.id == params.id)

    return(
        <div className ="flex flex-col justify-center items-center h-screen w-full  ">

        <h1 className ="flex justify-center items-center p-4 text-4xl font-bold m-4">Your selected book : {bookinfo.title}</h1>
        <div className="flex m-8 shadow-xl rounded-xl shadow-lg shadow-cyan-500/50  h-80 ">
            <div className = "m-6 w-1/2">

                 <img src={bookinfo.image} alt="image" className="w-80 h-full  object-cover rounded" />

            </div>
            <div className="flex flex-col justify-center ">

                <h1 className="text-2xl font-bold">Name: {bookinfo.title}</h1>
                <h3 className ="text-xl">{bookinfo.author}</h3>
                <span>{bookinfo.rating}</span>
                <h3>{bookinfo.category}</h3>
                <p className="mt-4 text-gray-700 line-clamp-3 ">{bookinfo.description}</p> 

            </div>
            

        </div>
           <Link to ="/books" ><button className = "bg-cyan-200 hover:bg-cyan-400 px-3 py-2 text-xl font-bold rounded-xl shadow-lg shadow-cyan-500/50 " >Main Page</button></Link>
        </div>
    );

}
export default BookDetails;