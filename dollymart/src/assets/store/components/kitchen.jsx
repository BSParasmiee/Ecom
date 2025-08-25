import { Link } from "react-router-dom"
import { kitchenData } from "../data/kitchen"
function Kitchen()
{
    let newdata=kitchenData.slice(0,5)
    return(
        <div>
            <h1>Kitchen Appliances</h1>
            <div id="container" data-aos="fade-left">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/kitchen/${item.id}`}>
                                   <img src={item.image}/>
                                </Link>
                                <h3>{item.model}</h3>
                                <button className="btn btn-primary">Add to Cart</button>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}
export default Kitchen