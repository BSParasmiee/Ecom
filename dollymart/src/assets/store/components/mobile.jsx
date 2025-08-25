import { Link } from "react-router-dom"
import { mobileData } from "../data/mobiles"
import Aos from "aos"
import "aos/dist/aos.css"
import { useEffect } from "react"
function Mobile()
{
    useEffect(()=>
    {
        Aos.init()
    })
    let newdata=mobileData.slice(0,5)
    return(
        <div>
            <h1>Mobiles</h1>
            <div id="container"  data-aos="fade-right">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/mobiles/${item.id}`}>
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
export default Mobile