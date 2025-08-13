import NavBarHome from "./components/navBarHome"
import { Outlet } from "react-router-dom"
import { Provider } from "react-redux"
import appStore from "./utils/appStore";


function App() {
  

  return (
    <Provider store={appStore}>
       <NavBarHome />
        <Outlet />
    
    </Provider>

    
  );
}

export default App
