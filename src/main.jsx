import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import BrowseBooks from './pages/BrowseBooks.jsx'
import AddBook from './pages/AddBook.jsx'
import Error from './components/Error.jsx'
import BookDetails from './components/BookDetails.jsx'




// Create Routing Configuration
const appRouter = createBrowserRouter([
  {
    path:"/",
    element: < App />,
    children:[
    {
    path:"/",
    element: < Home />,
    },
    {
    path:"/books",
    element:< BrowseBooks />,
  },
  {
    path:"/books/:id",
    element:<BookDetails />
  },
  {
    path:"/add-book",
    element:< AddBook />
  },

  ],
    errorElement: <Error />
  },
  
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    < RouterProvider router ={appRouter} />

    
  </StrictMode>,
)
