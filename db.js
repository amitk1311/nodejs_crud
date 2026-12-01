const mongoose = require('mongoose')
require('dotenv').config()
//Define the mongoDB connection url.
const mongoURL = process.env.MONGO_URL

//set up mongoDB connection
mongoose.connect(mongoURL)


//monogose maintain a default connection object representing the mongodb connection
let db = mongoose.connection


//Define Event listner for database connections
db.on('connected' , ()=>{
    console.log("Connected to the mongodb server")
})

db.on('error',(err)=>{
    console.log("Something went wrong")
})

db.on('disconnected', ()=>{
    console.log("Disconnected to mongodb server")
})

module.exports = db 