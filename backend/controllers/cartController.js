
const Cart = require("../models/Cart"); 
const Product = require('../models/Product')
exports.addToCart = async (req, res) => {
  try{
    const userId = req.user.id
    const { productId } = req.body;
    const quantity = Number(req.body.quantity)

    if(!userId){
      return res.status(400).json({msg:"User not found in token"})
    }

    const product = await Product.findById(productId)
    if(!product){
      return res.status(404).json({msg:"Product not found"})
    }

    if(quantity > product.stock){
      return res.status(400).json({msg:`Only ${product.stock} items available in stock`})
    }
    
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({
        userId,
        items: [{ productId, quantity }]
    });
    } else {
      const itemIndex = cart.items.findIndex(
        item => item.productId.toString() === productId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ productId, quantity });
      }
    }
    
    await cart.save();
    res.json({
      msg: "Cart updated",
      cart
    });
  }catch(error){
    res.status(500).json({msg:error.message})
  }
}

exports.getCart = async (req, res) => {
  try{
    const userId = req.user.id;
    const cart = await Cart.findOne({userId}).populate("items.productId");
    res.json(cart || {items: []});
  }catch(error){
    res.status(500).json({msg:error.message})
  }
}  


exports.removeItem = async (req, res) => {
  try{
    const userId = req.user.id;
    const { productId } = req.body;

    const cart = await Cart.findOne({userId})
    if (!cart){
      return res.status(404).json({msg:"Cart not found"})
    }

    cart.items = cart.items.filter(
      item => item.productId.toString() !== productId
    );

    await cart.save();
    res.json({msg:"Item removed", cart})
  }catch(error){
    res.status(500).json({msg:error.message})
  }
};


exports.clearCart = async (req, res) => {
    try{
      const userId = req.user.id;

      await Cart.findOneAndUpdate(
        {userId}, {items:[]}
      )
      res.json({msg:"Cart cleared"})
    }catch(error){
      res.status(500).json({msg:error.message})
    }
};