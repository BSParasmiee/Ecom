import { Route, Routes } from "react-router-dom"
import Product from "./assets/store/components/product"
import "./style.css"
import Mobilepage from "./assets/store/pages/mobilepage"
import Computerpage from "./assets/store/pages/computerpage"
import Watchpage from "./assets/store/pages/watchpage"
import Menspage from "./assets/store/pages/menspage"
import Womanpage from "./assets/store/pages/womanpage"
import Furniturepage from "./assets/store/pages/furniturepage"
import Kitchenpage from "./assets/store/pages/kitchenpage"
import Fridgepage from "./assets/store/pages/fridgepage"
import Bookpage from "./assets/store/pages/bookpage"
import Speakerspage from "./assets/store/pages/speakerspage"
import Tvpage from "./assets/store/pages/tvpage"
import Acpage from "./assets/store/pages/acpage"
import Mobilesinglepage from "./assets/store/singlepage/mobilesinglepage"
import Computersinglepage from "./assets/store/singlepage/computersinglepage"
import Watchsinglepage from "./assets/store/singlepage/watchsinglepage"
import Mensinglepage from "./assets/store/singlepage/mensinglepage"
import Womansinglepage from "./assets/store/singlepage/womansinglepage"
import Furnituresinglepage from "./assets/store/singlepage/furnituresinglepage"
import Kitchensinglepage from "./assets/store/singlepage/kitchensinglepage"
import Fridgesinglepage from "./assets/store/singlepage/fridgesinglepage"
import Booksinglepage from "./assets/store/singlepage/booksinglepage"
import Speakersinglepage from "./assets/store/singlepage/speakersinglepage"
import Tvsinglepage from "./assets/store/singlepage/tvsinglepage"
import Acsinglepage from "./assets/store/singlepage/acsinglepage"
import Cartdata from "./assets/store/cart/cartdata"
function App()
{
    return(
      <>
        <Routes>
            <Route path="/"element={<Product/>}/>
            <Route path="/mobiles"element={<Mobilepage/>}/>
            <Route path="/computers"element={<Computerpage/>}/>
            <Route path="/watches"element={<Watchpage/>}/>
            <Route path="/menswear"element={<Menspage/>}/>
            <Route path="/womanswear"element={<Womanpage/>}/>
            <Route path="/furnitures"element={<Furniturepage/>}/>
            <Route path="/kitchenappliances"element={<Kitchenpage/>}/>
            <Route path="/fridges"element={<Fridgepage/>}/>
            <Route path="/books"element={<Bookpage/>}/>
            <Route path="/speakers"element={<Speakerspage/>}/>
            <Route path="/tvs"element={<Tvpage/>}/>
            <Route path="/acs"element={<Acpage/>}/>

            <Route path="/mobiles/:id"element={<Mobilesinglepage/>}/>
            <Route path="/computer/:id"element={<Computersinglepage/>}/>
            <Route path="/watch/:id"element={<Watchsinglepage/>}/>
            <Route path="/mens/:id"element={<Mensinglepage/>}/>
            <Route path="/woman/:id"element={<Womansinglepage/>}/>
            <Route path="/kitchen/:id"element={<Kitchensinglepage/>}/>
            <Route path="/furniture/:id"element={<Furnituresinglepage/>}/>
            <Route path="/fridge/:id"element={<Fridgesinglepage/>}/>
            <Route path="/book/:id"element={<Booksinglepage/>}/>
            <Route path="/speaker/:id"element={<Speakersinglepage/>}/>
            <Route path="/tv/:id"element={<Tvsinglepage/>}/>
            <Route path="/ac/:id"element={<Acsinglepage/>}/>

            <Route path="/cart"element={<Cartdata/>}/>
        </Routes>
      </>
    )
}
export default App