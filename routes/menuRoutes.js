const express = require('express');
const Menu = require('../models/menu');
const menuRouter = express.Router();


menuRouter.get('/', async (req, res) => {
    try {
        // Fetch all menu items from the database
        const response = await Menu.find();
        console.log("Data Fetched Successfully");
        res.status(200).json(response);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: "Internal server Error..."
        });
    }
});

menuRouter.post('/',(req,res)=>{
    try{
        //! Assuming the request body contains the person data 
        const data = req.body;

        //! Create a new Person document using the mongooose model
        const menu = new Menu(data)

        //! Save the new person to the data base 
        const response = menu.save()
        console.log("Data Save")
        res.status(200).json(response)

    }catch (error) {
        console.log(error)
        res.status(500).json({error : "Internal server Error... "})
    }
})

// UPDATE menu
menuRouter.put('/:id', async (req, res) => {
    try {
        let menuId = req.params.id; //Extract the id from the USER 
        let updatemenuID = req.body; // Extract Updated data
        let response = await Menu.findByIdAndUpdate(menuId,updatemenuID,{
            new : true , // return the updated document
            runValidators : true, // run mongoose validations

        })
        if(!response){
            return res.status(404).json({error: "Person Not Found"})
        }
        console.log("Data Updated")
        res.status(200).json(response)
    }
    catch (error){
        console.log(error)
        res.status(500).json({error: "Internal servwer error "})
    }
})

//Delete person
menuRouter.delete('/:id', async(req,res)=>{
    try{
        let menuId = req.params.id; //Extract the id from the user 
        let response = await Menu.findByIdAndDelete(menuId)
        if(!response){
            return res.status(404).json({error : "Person Not found"})
        }
        console.log("Data Updated ")
        res.status(200).json(response)

    }catch(error){
        console.log(error)
        res.status(500).json({error : " Internal Server Error..."})
    }
})

module.exports = menuRouter