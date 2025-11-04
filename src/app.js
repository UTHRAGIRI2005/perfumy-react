import Navbar from "./component/navbar"
import Searchbar from "./component/search"
import Product from "./component/product"
import About from "./component/about"
import Contact from "./component/contact"


function App (){
    return (
        <div>
            <Navbar></Navbar>
            <Searchbar></Searchbar>
            <Product></Product>
            <About></About>
            <Contact></Contact>
        </div>
    )
}
export default App