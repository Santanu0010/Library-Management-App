import { Link } from "react-router-dom";

function NavBarHome() {

    return(
        <nav className =" dark:bg-gray-900 text-white text-l flex justify-between  px-12 items-center h-20 ">
           <ul className ="flex ">
                <li className ="px-2"><Link to="/">Home</Link></li>
                <li className ="px-2"><Link to="/books">Browse Books</Link></li>
                <li className ="px-2"><Link to="/add-book">Add Book</Link></li>

            </ul>
        </nav>
    );
}

export default NavBarHome;