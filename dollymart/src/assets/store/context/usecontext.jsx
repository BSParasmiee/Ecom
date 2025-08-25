import { createContext,useContext, useState } from "react"
const cartcontext=createContext()
export function Cartprovider({children})
{
    const [cartitems,setcartitems]=useState([])
    function Additems(val)
    {
        setcartitems([...cartitems,val])
    }
    function Remove(val)
    {
        console.log(val)
        let newdata=cartitems.filter((item)=>item.uni!=val)
        setcartitems(newdata)
    }
    return(
        <div>
            <cartcontext.Provider value={{cartitems,Additems,Remove}}>
                {children}
            </cartcontext.Provider>
        </div>
    )
}
export const usecart=()=>
{
    return useContext(cartcontext)
}