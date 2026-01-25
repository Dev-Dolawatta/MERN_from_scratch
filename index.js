import express from 'express'
import bodyParser from 'body-parser'
import mongoose, { Mongoose } from 'mongoose'
//importing the express method----is happening from the above 
let app = express()

//body parser
app.use(bodyParser.json())

//mongoose
mongoose.connect("mongodb+srv://admin:1234@cluster0.ywdwint.mongodb.net/?appName=Cluster0").then(()=>{
    console.log("connected to the database")
})
.catch(() =>{
    console.log("database connection failed ")
})


//saying the framework to what to do when there's a get request 
app.get("/",
    (req,res) =>{
        res.json({
            message:"response to the get request"
        })
})

app.post("/",(req,res) =>{
    console.log(req.body)//gives error as undefined after body parser it doesnt give any errors as undefined
    // console.log(req.body.name)

    //making a schema =>tell the structure of the data(how the data is looked like)
    const studentSchema = mongoose.Schema(
        {
            name:String,
            age:Number,
            address:String
        }
    )
    const Student = mongoose.model("students",studentSchema)
})


//Thing which should happen after a successfull run of the app =>we dont decide when to run
app.listen(3000,() =>{
    console.log("server running on port 3000")
}) 
    


