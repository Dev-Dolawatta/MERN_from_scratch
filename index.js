import express from 'express'
//importing the express method----is happening from the above 
let app = express()


function successfullyStarted(){
    console.log("Started")
}

//Thing which should happen after a successfull run of the app =>we dont decide when to run
app.listen(3000,successfullyStarted) 
    


