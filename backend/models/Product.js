
const mongoose = require('mongoose');

const Category_Enum = ['vegetables', 'fruits', 'food-grains','snacks', 'beverages', 'dairy'];

const Unit_Enum = ['kg', 'ltr', 'pcs'];
const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    desc:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    category:{
        type:String,
        values:Category_Enum
    },
    unit:{
        type:String,
        values:Unit_Enum,
        required:true
    },
    isActive:{
        type:Boolean,
        default:true
    },
    stock:{
        type:Number,
        default:0
    }
});

module.exports = mongoose.model("Product", productSchema);