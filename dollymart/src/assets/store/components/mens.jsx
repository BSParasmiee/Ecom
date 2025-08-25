import { Link } from "react-router-dom"
import { menData } from "../data/men"
function Mens()
{
    let newdata=menData.slice(0,5)
    return(
        <div>
            <h1>MensWear</h1>
            <div id="container" data-aos="fade-left">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/mens/${item.id}`}>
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
export default Mens