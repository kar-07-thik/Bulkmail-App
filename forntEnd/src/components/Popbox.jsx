import { useContext } from "react"
import { Context } from "../Context/ContextProvider"

const Popbox=()=>{
    const { pop }= useContext(Context)
    return(
        <>
        <div style={{display: pop? "block":"none"}} className="Popbox">
            <h1>
               ✅ Email SuccesFully sent
            </h1>
        </div>
        </>
    )
}
export default Popbox