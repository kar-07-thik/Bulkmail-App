const express=require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const nodemailer = require("nodemailer")
const app = express()
app.use(cors())
app.use(express.json())
mongoose.connect("mongodb+srv://karthi533110_db_user:NFMKMppeHALkh5LZ@cluster0.hi8jlzu.mongodb.net/passkey?retryWrites=true&w=majority").then(() => {
    console.log("connection succesFully to DB")
}).catch(() => {
    console.log("connection failed to DB")
})

const credential = mongoose.model(" credential ", {}, "bulkMail")



app.post("/Sendmail", function (req, res) {
    const Form = (req.body.Form)
    const EmailList = (req.body.Emails)
    const Msg = (req.body.Msg)

    credential.find().then((data) => {
  console.log(data)
        const transportor = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: data[0].toJSON().user,
                pass: data[0].toJSON().pass,
                
            },
            
        });
        new Promise(async function (resolve, reject) {
            try {
                for (count = 0; count < EmailList.length; count++) {
                    await transportor.sendMail(

                        {
                            from: Form,
                            to: req.body.Emails[count],
                            subject: "This message is the testing msg from Author karthik!!",
                            text: Msg,

                        }

                    )
                    console.log("email is " + EmailList[count])

                    resolve("Succes")
                }
            } catch (Error) {
                reject("Failed")

            }
        }).then(() => {
            res.send(true)
        }).catch(() => {
            res.send(false)
        })
    }).catch((errorMsg) => {
        console.log(errorMsg)
    })



})



const PORT = process.env.PORT || 3000;
app.listen(PORT, function () {
    console.log("server started...")
})