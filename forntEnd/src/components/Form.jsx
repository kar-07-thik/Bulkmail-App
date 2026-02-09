import { useState } from "react"
import * as XLSX from "xlsx"
import axios from "axios"
import { useContext } from "react"
import { Context } from "../Context/ContextProvider"
const Form = () => {
    const [ emailArr, setemailArr ] = useState([])
    const { Eemail, setEemail,
        form, setForm,
       
        status, setStatus,
        setPop,
    } = useContext(Context)
    const emailHandler = (e) => {
        setEemail(e.target.value)

    }
    const formHandler = (e) => {
        setForm(e.target.value)

    }
    const fileHandler = (e) => {

        const excelFile = e.target.files[0]

        const reader = new FileReader()
        reader.onload = function (e) {
            const data = e.target.result
            const binaryreader = XLSX.read(data, { type: "binary" })
            const sheetName = binaryreader.SheetNames[0]
            const Sheet = binaryreader.Sheets[sheetName]
            const emailList = XLSX.utils.sheet_to_json(Sheet, { header: 'A' })
            
            
                const Totalemail=emailList.map(function(item,index){
                    return item.A
                })
                setemailArr(Totalemail)
                console.log(Totalemail)
                
            
        }
        reader.readAsBinaryString(excelFile)


    }
    const Send = () => {
        setStatus(true)
        axios.post("http://localhost:3000/Sendmail", { "Emails": emailArr, "Msg": Eemail }).then((SuccesMsg) => {
            if (SuccesMsg.data == true) {
                setPop(true)
            } else {
                setPop(false)
            }

        })
    }
    return (
        <section className="bg-blue-300">
            <div className="flex flex-col items-center">
                <div >
                    <label>From :</label><br />
                    <input value={form} onChange={formHandler} className="bg-white border rounded focus:outline-hidden px-1" type="text" />
                </div>

                {/* <div>
                    <label>To :</label><br />
                    <input value={to} onChange={toHandler} className="bg-white border rounded focus:outline-hidden px-1" type="text" />
                </div> */}
            </div>
            <div className=" flex flex-col items-center  w-full">
                <div className="w-full flex my-5">
                    <textarea value={Eemail} onChange={emailHandler} className="bg-white w-[70%] md:w-1/2 h-32 mx-auto focus:outline-hidden border-2 rounded p-2" placeholder="Enter your mail" />
                </div>
                <div className="my-5 border-3 border-white border-dashed p-4">
                    <input onChange={fileHandler} className="bg-white py-1 border rounded px-1" type="file" />
                </div>
                <div>
                    <p className="font-medium">Total emial in file: {emailArr.length}</p>
                </div>
                <div>
                    <button onClick={Send} className="bg-black text-white px-3 my-5 rounded-2xl">
                        {status ? "Sending..." : "send"}

                    </button>
                </div>

            </div>
        </section>


    )
}
export default Form