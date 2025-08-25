import { Link } from "react-router-dom"
import { speakerData } from "../data/speaker"
function Speaker()
{
    let newdata=speakerData.slice(0,5)
    return(
        <div>
            <h1>Speakers</h1>
            <div id="container"data-aos="fade-left">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/speaker/${item.id}`}>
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
export default Speaker