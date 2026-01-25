import express from 'express'
import bodyParser from 'body-parser'
//importing the express method----is happening from the above 
let app = express()

//body parser
app.use(bodyParser.json())

//mongoose
mongoose.connect("mongodb+srv://admin:1234@cluster0.ywdwint.mongodb.net/?appName=Cluster0").then(()=>{
    console.log("connected to the database")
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
    console.log(req.body.name)
})


//Thing which should happen after a successfull run of the app =>we dont decide when to run
app.listen(3000,() =>{
    console.log("server running on port 3000")
}) 
    


