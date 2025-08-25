import { computerData } from "../data/computers"
import { Link } from "react-router-dom"
function Computer()
{
    let newdata=computerData.slice(0,5)
    return(
        <div>
            <h1>Computers</h1>
            <div id="container"  data-aos="fade-left">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/computer/${item.id}`}>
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
export default Computer