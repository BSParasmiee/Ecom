import Navbar from "../components/navbar"
import { usecart } from "../context/usecontext"

function Cartdata()
{
    let {cartitems,Remove}=usecart()
    console.log(cartitems)
    return(
        <div>
            <Navbar/>
            <div id="cartmaindata">
                {
                    cartitems.map((item)=>
                    {
                        return(
                        <div id="cartdata">
                            <img src={item.image} id="cartimage"/>
                            <h1>{item.company}</h1>
                            <button className="btn btn-danger" onClick={()=>Remove(item.uni)}>Remove</button>
                        </div>
                        )
                    })    
                }
            </div>
        </div>
    )
}
export default Cartdata