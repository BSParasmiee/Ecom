import { Link } from "react-router-dom"
import { booksData } from "../data/books"
function Book()
{
    let newdata=booksData.slice(0,5)
    return(
        <div>
            <h1>Books</h1>
            <div id="container" data-aos="fade-right">
                {
                    newdata.map((item)=>
                    {
                        return(
                            <div id="pimg">
                                <Link to={`/book/${item.id}`}>
                                  <img src={item.image}id="book"/>
                                </Link>
                                <h3>{item.title}</h3>
                                <button className="btn btn-primary">Add to Cart</button>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}
export default Book