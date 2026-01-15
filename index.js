import express from 'express'
//importing the express method----is happening from the above 
let app = express()


//saying the framework to what to do when there's a get request 
app.get("/",
    (req,res) =>{
        res.json({
            message:"response to the get request"
        })
})


//Thing which should happen after a successfull run of the app =>we dont decide when to run
app.listen(3000,() =>{
    console.log("server running on port 3000")
}) 
    


