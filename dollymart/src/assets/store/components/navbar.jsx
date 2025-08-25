import { Link } from "react-router-dom"
import { usecart } from "../context/usecontext"
function Navbar()
{
    const {cartitems}=usecart()
    return(
        <div>
            <div id="nav">
                <div id="name">
                    <Link to="/">
                    <h1>DollyMart</h1>
                    </Link>
                </div>
                <div id="search">
                    <input type="text"></input>
                    <button>Search</button>
                </div>
                <Link to="/cart">
                <div id="cart">
                    <h1 id="visible">signin/signup</h1>
                    <div id="hidebox">
                        <h2>New Customer?</h2><hr></hr>
                        <h3>My Profile</h3>
                        <h3>Orders</h3>
                        <h3>Wishlist</h3>
                        <h3>Rewards</h3>
                        <h3>Gift Cards</h3>
                    </div>
                    <h1>Cart{cartitems.length}</h1>
                </div>
                </Link>
            </div>
            <div id="subnav">
                <Link to="/mobiles"><img src="/assets/NewMobile/5.jpg" id="simg"></img>Mobiles</Link>
                <Link to="/computers"><img src="/assets/Computers/5.jpg" id="simg"></img>Computers</Link>
                <Link to="/watches"><img src="/assets/Watch/5.jpg" id="simg"></img>Watches</Link>
                <Link to="/menswear"><img src="/assets/MenWear/5.jpg" id="simg"></img>Menswear</Link>
                <Link to="/womanswear"><img src="/assets/Woman/5.jpg" id="simg"></img>Womanswear</Link>
                <Link to="/kitchenappliances"><img src="/assets/Kitchen/5.jpg" id="simg"></img>Kitchen</Link>
                <Link to="/furnitures"><img src="/assets/Furniture/5.jpg" id="simg"></img>Furnitures</Link>
                <Link to="/fridges"><img src="/assets/fridge/5.jpg" id="simg"></img>Fridges</Link>
                <Link to="/books"><img src="/assets/Books/5.jpg" id="simg"></img>Books</Link>
                <Link to="/speakers"><img src="/assets/speakers/5.jpg" id="simg"></img>Speakers</Link>
                <Link to="/tvs"><img src="/assets/TV/5.jpg" id="simg"></img>Tvs</Link>
                <Link to="/acs"><img src="/assets/Ac/5.jpg" id="simg"></img>Acs</Link>
            </div>
        </div>
    )
}
export default Navbar