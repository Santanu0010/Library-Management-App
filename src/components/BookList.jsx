import { books } from "../utils/mockData";
import BookItem from "./BookItem";

function BookList ({output}){

    return (
        < div className=" flex flex-wrap justify-center items-center m-4" >
        
        {output.map((value)=>(
            <BookItem key = {value.id} items = {value} />

        ))}

        
        
        </div>
    );

}
export default BookList;