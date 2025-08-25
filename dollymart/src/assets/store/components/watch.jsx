import { Link } from "react-router-dom"
import { watchData } from "../data/watch"
function Watch()
{
    let newdata=watchData.slice(0,5)
    return(
        <div>
            <h1>Watches</h1>
            <div id="container" data-aos="fade-right">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/watch/${item.id}`}>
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
export default Watch