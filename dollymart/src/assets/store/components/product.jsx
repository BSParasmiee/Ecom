import Ac from "./ac"
import Book from "./book"
import Computer from "./computer"
import Fridge from "./fridge"
import Furniture from "./furniture"
import Kitchen from "./kitchen"
import Mens from "./mens"
import Mobile from "./mobile"
import Navbar from "./navbar"
import Speaker from "./speaker"
import Tv from "./tv"
import Watch from "./watch"
import Woman from "./woman"

function Product()
{
    return(
        <div>
          <Navbar/>
         <div id="productdata">
          <Mobile/>
          <Computer/>
          <Watch/>
          <Mens/>
          <Woman/>
          <Kitchen/>
          <Furniture/>
          <Fridge/>
          <Book/>
          <Speaker/>
          <Tv/>
          <Ac/>
         </div>
        </div>
    )
}
export default Product