import { Link } from "react-router-dom"
import Navbar from "../components/navbar"
import { useState } from "react"
import { tvData } from "../data/tv"
function Tvpage()
{
    const [selected,setselected]=useState([])
    function Update(val)
    {
        console.log(val)
        console.log(selected.includes(val))
        if(selected.includes(val))
        {
            const newdata=selected.filter((item)=>item!=val)
            setselected(newdata)
        }
        else
        {
            setselected([...selected,val])
        }
    }
    console.log(selected)
    let maindata=selected.length==0?
    tvData:tvData.filter((item)=>selected.includes(item.brand))
    return(
        <div>
            <Navbar/>
           <div id="mcontainer">
            <div id="choice">
                {
                    tvData.map((item)=>
                    {
                        return(
                            <div>
                                <label>
                                    <input type="checkbox"onChange={()=>{Update(item.brand)}}></input>{item.brand}
                                </label>
                            </div>
                        )
                    })
                }
            </div>
            <div id="items">
                <div>
                    {
                        maindata.map((item)=>
                        {
                            return(
                                <Link to={`/tv/${item.id}`}>
                                    <img src={item.image}/>
                                </Link>
                            )
                        })
                    }
                </div>
            </div>
           </div>
        </div>
    )
}
export default Tvpage