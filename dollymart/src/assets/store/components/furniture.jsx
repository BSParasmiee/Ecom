import { Link } from "react-router-dom"
import { furnitureData } from "../data/furniture"
function Furniture()
{
    let newdata=furnitureData.slice(0,5)
    return(
        <div>
            <h1>Furnitures</h1>
            <div id="container" data-aos="fade-right">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/furniture/${item.id}`}>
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
export default Furniture