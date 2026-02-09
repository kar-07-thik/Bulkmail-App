import { useState } from "react"
import { createContext } from "react"
export const Context = createContext()

const ContextProvider = ({ children }) => {
    const [Eemail, setEemail] = useState("")
    const [form, setForm] = useState("")
    const [to, setto] = useState("")
    const [status, setStatus] = useState(false)
    const [pop, setPop] = useState(false)
   
    return (
        <Context.Provider value={{
            Eemail, setEemail,
            form, setForm,
            to, setto,
            status, setStatus,
            pop, setPop
        }}>
            {children}
        </Context.Provider>
    )
}
export default ContextProvider