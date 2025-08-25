import { Link } from "react-router-dom"
import { fridgeData } from "../data/fridge"
function Fridge()
{
    let newdata=fridgeData.slice(0,5)
    return(
        <div>
            <h1>Refrigerators</h1>
            <div id="container"data-aos="fade-left">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/fridge/${item.id}`}>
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
export default Fridge