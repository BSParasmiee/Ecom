import { useParams } from "react-router-dom"
import { mobileData } from "../data/mobiles"
import Navbar from "../components/navbar"
import { usecart } from "../context/usecontext"
function Mobilesinglepage()
{
    const {id}=useParams()
    const {Additems}=usecart()
    const product=mobileData.find((item)=>item.id===id)
    return(
       <div>
        <Navbar/>
         <div id="maindata">
            <div id="pp">
                <img src={product.image}/>
            <h1>{product.company}</h1>
            <button className="btn btn-danger" onClick={()=>Additems(product)}>Add to Cart</button>
            </div>
            <div id="ppd">
                <h1>{product.description}</h1>
            </div>
        </div>
       </div>
    )
}
export default Mobilesinglepage