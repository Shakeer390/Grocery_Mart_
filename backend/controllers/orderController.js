
const Cart = require("../models/Cart");

const Order = require("../models/Order");

const Product = require("../models/Product");

const User = require("../models/User");

exports.placeOrder = async (req, res) => {

  const userId = req.user.id;
  const cart = await Cart.findOne({ userId }).populate("items.productId");

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ msg: "Cart is empty" });
  }

  let totalAmount = 0;
  const orderItems = []
  
  for(const item of cart.items){
    const product = item.productId;

    if(product.stock < item.quantity){
      return res.status(400).json({msg:`${product.name} stock changed.Only ${product.stock} available`})
    }

    const itemTotal = product.price * item.quantity;
    totalAmount += itemTotal;

    product.stock -= item.quantity
    await product.save()

    orderItems.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      quantity: item.quantity
    })
  }

  const order = await Order.create({
    userId,
    items: orderItems,
    totalAmount,
    status: "pending"
  });

  cart.items = [];
  await cart.save();

  res.json({
    msg: "Order placed successfully",
    order
  });
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ msg: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};


exports.updateOrderStatus = async (req, res) => {

  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json({
    msg: "Order status updated",
    order
  });
};

exports.cancelOrder = async(req,res)=>{
  try{
    const order = await Order.findById(req.params.id)
    if(!order){
      return res.status(404).json({msg:"Order not found"})
    }

    if(order.status === "cancelled"){
      return res.status(400).json({msg:"Order already cancelled"})
    }
    if(order.status === "shipped" || order.status === "delivered") {
      return res.status(400).json({msg:"Cannot cancel shipped/delivered order"})
    }

    for(const item of order.items){
      const product = await Product.findById(item.productId);
      if(product){
        product.stock += item.quantity;
        await product.save();
      }
    }
    order.status = "cancelled";
    await order.save();

    res.json({msg:"Order cancelled successfully"});
  } catch(error){
    res.status(500).json({msg:error.message})
  }
}
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user orders" });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({createdAt: -1});
    const formattedOrders = orders.map(order => ({
      ...order.toObject(),
      orderTime:new Date(order.createdAt).toLocaleString("en-IN",{timeZone:"Asia/Kolkata"})
    }))
    res.json(formattedOrders);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};