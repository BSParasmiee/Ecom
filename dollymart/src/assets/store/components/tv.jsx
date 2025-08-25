import { Link } from "react-router-dom"
import { tvData } from "../data/tv"
function Tv()
{
    let newdata=tvData.slice(0,5)
    return(
        <div>
            <h1>Tvs</h1>
            <div id="container" data-aos="fade-right">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/tv/${item.id}`}>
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
export default Tv