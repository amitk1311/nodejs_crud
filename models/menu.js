const mongoose = require('mongoose')

const menuitem  = new mongoose.Schema({
    food : {
        type : String,
        enum : ['veg','non-veg'],
        required : true,
    },
    beverages : {
        type : String,
        enum : ['colddrink', 'americano', 'ice-latte' ,'water' ],
        required : true
    },
    sweets : {
        type : String,
        enum : ['gulabjamun', 'rasogulla', 'sonpapdi'],
        required : true
    },
    snacks : {
        type : String ,
        enum : ['samosa','biscuit'],
        required : true
    }

})
// Create a menu model 
const Menu = mongoose.model('Menu', menuitem)
module.exports = Menu