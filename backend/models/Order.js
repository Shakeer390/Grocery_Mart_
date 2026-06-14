
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    items:[
        {
            productId:String,
            name:String,
            unit:String,
            quantity:Number
        }
    ],
    totalAmount:Number,
    status:{
        type:String,
        enum:["pending", "packed", "shipped", "delivered","cancelled"],
        default:"pending"
    }
},{timestamps:true});

module.exports = mongoose.model("Order", orderSchema);