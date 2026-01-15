import express from 'express'
//importing the express method----is happening from the above 
let app = express()

app.get("/",() =>{
    console.log("made a get request")
})


//Thing which should happen after a successfull run of the app =>we dont decide when to run
app.listen(3000,() =>{
    console.log("server running on port 3000")
}) 
    


