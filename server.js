const express = require('express')
const app = express()
const db = require('./db')

require('dotenv').config()

const PORT = process.env.PORT || 3000

//! Import the router files
const personRoutes = require('./routes/personRoutes')


const bodyParser = require('body-parser')
const Person = require('./models/personSchema')
const menuRouter = require('./routes/menuRoutes')

app.use(bodyParser.json()) // req.body


//! Use the routers
app.use('/person', personRoutes);
app.use('/menu',menuRouter);

app.listen(PORT,()=>{
    console.log("Server is running...")
})