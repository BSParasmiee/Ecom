import { womanData } from "../data/woman"
import { Link } from "react-router-dom"
function Woman()
{
    let newdata=womanData.slice(0,5)
    return(
        <div>
            <h1>WomanWear</h1>
            <div id="container" data-aos="fade-right">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/woman/${item.id}`}>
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
export default Woman