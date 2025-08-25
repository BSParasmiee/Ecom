import { useParams } from "react-router-dom"
import Navbar from "../components/navbar"
import { usecart } from "../context/usecontext"
import { computerData } from "../data/computers"
function Computersinglepage()
{
    const {id}=useParams()
    const {Additems}=usecart()
    const product=computerData.find((item)=>item.id===id)
    return(
       <div>
        <Navbar/>
         <div id="maindata">
            <img src={product.image}/>
            <h1>{product.company}</h1>
            <button className="btn btn-danger" onClick={()=>Additems(product)}>Add to Cart</button>
        </div>
       </div>
    )
}
export default Computersinglepage